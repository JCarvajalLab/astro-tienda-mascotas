/**
 * Lógica de catálogo y recálculo estricto de órdenes en el servidor.
 * Fuente de verdad de precios, stock, cupones, envío e IVA 19% (Chile).
 */
import { getCollection } from 'astro:content';
import { getSql, isDbConfigured } from './db.js';

const FREE_SHIPPING_THRESHOLD = 25000;
const EXPRESS_SHIPPING_COST = 5990;
const STANDARD_SHIPPING_COST = 3990;

const VALID_COUPONS = {
  MASCOTA10: 10,
  MARKET10: 10,
  SUPERPET15: 15,
};

const VALID_SHIPPING_METHODS = new Set(['standard', 'express', 'pickup']);
const VALID_PAYMENT_METHODS = new Set(['webpay', 'transfer', 'mercadopago']);

/**
 * Error controlado con código HTTP para respuestas de API.
 */
export class OrderValidationError extends Error {
  /**
   * @param {string} message
   * @param {number} status
   */
  constructor(message, status = 400) {
    super(message);
    this.name = 'OrderValidationError';
    this.status = status;
  }
}

/**
 * Obtiene el mapa oficial de productos desde Neon PostgreSQL si está disponible y poblado,
 * o desde Content Collections (astro:content) como respaldo en servidor.
 * @returns {Promise<{ source: string, map: Map<string, object> }>}
 */
export async function getServerCatalogMap() {
  if (isDbConfigured()) {
    try {
      const sql = getSql();
      const rows =
        await sql`SELECT id, sku, nombre, precio, stock, categoria, especie FROM productos WHERE activo = TRUE`;
      if (Array.isArray(rows) && rows.length > 0) {
        const map = new Map();
        for (const r of rows) {
          map.set(r.id, {
            id: r.id,
            sku: r.sku,
            nombre: r.nombre,
            precio: Number(r.precio),
            stock: Number(r.stock),
            categoria: r.categoria,
            especie: r.especie,
          });
        }
        return { source: 'neon-postgresql', map };
      }
    } catch {
      // Si la tabla aún no fue creada o falla la lectura puntual en dev, cae al catálogo oficial JSON del servidor
    }
  }

  const entries = await getCollection('productos');
  const map = new Map();
  for (const entry of entries) {
    const p = entry.data;
    map.set(p.id, {
      id: p.id,
      sku: p.sku,
      nombre: p.name,
      precio: p.price,
      stock: p.stock,
      categoria: p.category,
      especie: p.petType,
    });
  }
  return { source: 'content-collection-fallback', map };
}

/**
 * Valida existencias en servidor y recalcula subtotal, descuentos, envío, neto, IVA 19% y total.
 * Ignora cualquier precio o monto calculado enviado desde el cliente.
 * @param {object} params
 */
export async function calculateAndValidateOrder({
  items,
  couponCode,
  shippingMethod = 'standard',
  paymentMethod = 'webpay',
}) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new OrderValidationError(
      'El carrito no puede estar vacío al procesar la orden.',
      400
    );
  }

  const shipping = String(shippingMethod || 'standard').trim();
  if (!VALID_SHIPPING_METHODS.has(shipping)) {
    throw new OrderValidationError('Método de despacho no válido.', 400);
  }

  const payment = String(paymentMethod || 'webpay').trim();
  if (!VALID_PAYMENT_METHODS.has(payment)) {
    throw new OrderValidationError('Medio de pago no válido.', 400);
  }

  // Agrupar cantidades por producto_id para validar stock acumulado correctamente
  const consolidated = new Map();
  for (const rawItem of items) {
    const id =
      rawItem && typeof rawItem.id === 'string' ? rawItem.id.trim() : '';
    const rawQty = Number(rawItem?.quantity);
    if (!id || !Number.isInteger(rawQty) || rawQty < 1 || rawQty > 99) {
      throw new OrderValidationError(
        'Uno de los artículos tiene un identificador o cantidad inválida.',
        400
      );
    }
    const nextQty = (consolidated.get(id) || 0) + rawQty;
    if (nextQty > 99) {
      throw new OrderValidationError(
        'La cantidad máxima permitida por producto es 99 unidades.',
        400
      );
    }
    consolidated.set(id, nextQty);
  }

  const { source, map } = await getServerCatalogMap();
  const validatedItems = [];

  for (const [id, quantity] of consolidated.entries()) {
    const product = map.get(id);
    if (!product) {
      throw new OrderValidationError(
        `El producto "${id}" no existe o no está disponible.`,
        400
      );
    }
    if (product.stock < quantity) {
      throw new OrderValidationError(
        `Stock insuficiente para "${product.nombre}" (disponible: ${product.stock}).`,
        400
      );
    }

    const subtotalItem = product.precio * quantity;
    validatedItems.push({
      productoId: product.id,
      sku: product.sku,
      nombreProducto: product.nombre,
      precioUnitario: product.precio,
      cantidad: quantity,
      subtotalItem,
    });
  }

  const subtotal = validatedItems.reduce((acc, it) => acc + it.subtotalItem, 0);

  const normalizedCoupon =
    typeof couponCode === 'string' ? couponCode.trim().toUpperCase() : '';
  const couponPercent = VALID_COUPONS[normalizedCoupon] || 0;
  const cuponAplicado = couponPercent > 0 ? normalizedCoupon : null;
  const descuentoCupon =
    couponPercent > 0 ? Math.round(subtotal * (couponPercent / 100)) : 0;

  const descuentoPago =
    payment === 'transfer' ? Math.round((subtotal - descuentoCupon) * 0.05) : 0;

  let costoEnvio = 0;
  if (shipping === 'express') {
    costoEnvio = EXPRESS_SHIPPING_COST;
  } else if (shipping === 'standard') {
    costoEnvio =
      subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
  }

  const total = Math.max(
    0,
    subtotal - descuentoCupon - descuentoPago + costoEnvio
  );
  const montoNeto = Math.round(total / 1.19);
  const montoIva = total - montoNeto;

  return {
    catalogSource: source,
    items: validatedItems,
    cuponAplicado,
    metodoEnvio: shipping,
    metodoPago: payment,
    subtotal,
    descuentoCupon,
    descuentoPago,
    costoEnvio,
    montoNeto,
    montoIva,
    total,
  };
}
