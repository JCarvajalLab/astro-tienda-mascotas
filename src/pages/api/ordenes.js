import { randomBytes, randomInt } from 'node:crypto';
import { getSessionFromCookies } from '../../lib/auth.js';
import {
  calculateAndValidateOrder,
  OrderValidationError,
} from '../../lib/catalog-server.js';
import { getSql, isDbConfigured } from '../../lib/db.js';
import { formatRut, validateRut } from '../../utils/rut.js';

export const prerender = false;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST({ request, cookies }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Solicitud JSON inválida.' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  const customer =
    body?.customer && typeof body.customer === 'object' ? body.customer : {};
  const nombreCliente =
    typeof customer.nombre === 'string'
      ? customer.nombre.trim().slice(0, 120)
      : '';
  const emailCliente =
    typeof customer.email === 'string'
      ? customer.email.trim().toLowerCase().slice(0, 160)
      : '';
  const telefonoCliente =
    typeof customer.telefono === 'string'
      ? customer.telefono.trim().slice(0, 30)
      : '';
  const rawRut = typeof customer.rut === 'string' ? customer.rut.trim() : '';
  const rutCliente = formatRut(rawRut);
  const regionEntrega =
    typeof customer.region === 'string'
      ? customer.region.trim().slice(0, 60)
      : 'metropolitana';
  const comunaEntrega =
    typeof customer.comuna === 'string'
      ? customer.comuna.trim().slice(0, 80)
      : '';
  const direccionEntrega =
    typeof customer.direccion === 'string'
      ? customer.direccion.trim().slice(0, 200)
      : '';
  const deptoEntrega =
    typeof customer.depto === 'string'
      ? customer.depto.trim().slice(0, 60)
      : '';
  const notasEntrega =
    typeof customer.notas === 'string'
      ? customer.notas.trim().slice(0, 250)
      : '';

  if (nombreCliente.length < 2) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'El nombre del destinatario es obligatorio.',
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  if (!EMAIL_REGEX.test(emailCliente)) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'El correo del destinatario no es válido.',
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  if (!validateRut(rutCliente)) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'El RUT chileno ingresado no supera la validación Módulo 11.',
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  if (telefonoCliente.replace(/[^0-9]/g, '').length < 8) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'El teléfono de contacto no es válido.',
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  if (
    direccionEntrega.length < 5 ||
    comunaEntrega.length < 2 ||
    regionEntrega.length < 2
  ) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'La dirección, comuna y región de entrega son obligatorias.',
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  let calculated;
  try {
    calculated = await calculateAndValidateOrder({
      items: body?.items,
      couponCode: body?.couponCode,
      shippingMethod: body?.shippingMethod,
      paymentMethod: body?.paymentMethod,
    });
  } catch (err) {
    const status = err instanceof OrderValidationError ? err.status : 400;
    return new Response(
      JSON.stringify({
        ok: false,
        error:
          err?.message || 'No fue posible validar los productos del pedido.',
      }),
      {
        status,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  const sessionUser = getSessionFromCookies(cookies);
  const codigoOrden = `#MP-2026-${randomInt(1000, 10000)}`;
  const folioBoleta = `BOL-2026-${randomInt(100000, 1000000)}`;
  const codigoSeguimiento = `TRK-CL-${randomBytes(3).toString('hex').toUpperCase()}`;

  let persistedInNeon = false;

  if (isDbConfigured()) {
    try {
      const sql = getSql();
      const inserted = await sql`
        INSERT INTO ordenes (
          codigo_orden, folio_boleta, usuario_id,
          nombre_cliente, rut_cliente, email_cliente, telefono_cliente,
          region_entrega, comuna_entrega, direccion_entrega, depto_entrega, notas_entrega,
          metodo_envio, metodo_pago, cupon_codigo,
          subtotal, descuento_cupon, descuento_pago, costo_envio,
          monto_neto, monto_iva, total,
          estado_pago, estado_envio, codigo_seguimiento
        ) VALUES (
          ${codigoOrden}, ${folioBoleta}, ${sessionUser?.id ?? null},
          ${nombreCliente}, ${rutCliente}, ${emailCliente}, ${telefonoCliente},
          ${regionEntrega}, ${comunaEntrega}, ${direccionEntrega}, ${deptoEntrega || null}, ${notasEntrega || null},
          ${calculated.metodoEnvio}, ${calculated.metodoPago}, ${calculated.cuponAplicado},
          ${calculated.subtotal}, ${calculated.descuentoCupon}, ${calculated.descuentoPago}, ${calculated.costoEnvio},
          ${calculated.montoNeto}, ${calculated.montoIva}, ${calculated.total},
          ${'pagado'}, ${'confirmado'}, ${codigoSeguimiento}
        )
        RETURNING id
      `;

      const ordenId = inserted[0]?.id;
      if (ordenId) {
        const queries = [];
        for (const item of calculated.items) {
          queries.push(sql`
            INSERT INTO items_orden (
              orden_id, producto_id, nombre_producto, precio_unitario, cantidad, subtotal_item
            ) VALUES (
              ${ordenId}, ${item.productoId}, ${item.nombreProducto},
              ${item.precioUnitario}, ${item.cantidad}, ${item.subtotalItem}
            )
          `);
          queries.push(sql`
            UPDATE productos
            SET stock = stock - ${item.cantidad}, actualizado_en = NOW()
            WHERE id = ${item.productoId} AND stock >= ${item.cantidad}
          `);
        }
        await sql.transaction(queries);
        persistedInNeon = true;
      }
    } catch {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'Error al registrar la orden en Neon PostgreSQL.',
        }),
        {
          status: 500,
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
        }
      );
    }
  }

  return new Response(
    JSON.stringify({
      ok: true,
      order: {
        codigoOrden,
        folioBoleta,
        codigoSeguimiento,
        nombreCliente,
        rutCliente,
        emailCliente,
        comunaEntrega,
        metodoEnvio: calculated.metodoEnvio,
        metodoPago: calculated.metodoPago,
        cuponAplicado: calculated.cuponAplicado,
        subtotal: calculated.subtotal,
        descuentoCupon: calculated.descuentoCupon,
        descuentoPago: calculated.descuentoPago,
        costoEnvio: calculated.costoEnvio,
        montoNeto: calculated.montoNeto,
        montoIva: calculated.montoIva,
        total: calculated.total,
        estadoEnvio: 'confirmado',
        items: calculated.items,
        catalogSource: calculated.catalogSource,
        persistedInNeon,
      },
    }),
    {
      status: 201,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    }
  );
}
