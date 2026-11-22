import { hashPassword, setSessionCookie } from '../../../lib/auth.js';
import { getSql, isDbConfigured } from '../../../lib/db.js';

export const prerender = false;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST({ request, cookies }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Cuerpo JSON inválido.' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  const nombre = typeof body?.nombre === 'string' ? body.nombre.trim() : '';
  const email =
    typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const telefono =
    typeof body?.telefono === 'string' ? body.telefono.trim() : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  if (nombre.length < 3 || nombre.length > 120) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'Ingresa tu nombre completo (entre 3 y 120 caracteres).',
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Ingresa un correo válido.' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  const cleanPhone = telefono.replace(/[^0-9]/g, '');
  if (cleanPhone.length < 8 || cleanPhone.length > 15) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Ingresa un teléfono válido.' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  if (password.length < 6 || password.length > 72) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'La contraseña debe tener entre 6 y 72 caracteres.',
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  const passwordHash = hashPassword(password);
  let user = {
    id: null,
    nombre,
    email,
    rut: '',
    telefono,
    rol: 'cliente',
  };
  let persistedInNeon = false;

  if (isDbConfigured()) {
    try {
      const sql = getSql();
      const rows = await sql`
        INSERT INTO usuarios (nombre, email, password_hash, telefono)
        VALUES (${nombre}, ${email}, ${passwordHash}, ${telefono})
        RETURNING id, nombre, email, rut, telefono, rol
      `;
      if (rows[0]) {
        user = {
          id: rows[0].id,
          nombre: rows[0].nombre,
          email: rows[0].email,
          rut: rows[0].rut || '',
          telefono: rows[0].telefono || '',
          rol: rows[0].rol || 'cliente',
        };
        persistedInNeon = true;
      }
    } catch (err) {
      if (err?.code === '23505') {
        return new Response(
          JSON.stringify({
            ok: false,
            error:
              'Ya existe una cuenta registrada con este correo electrónico.',
          }),
          {
            status: 409,
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
          }
        );
      }
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'No pudimos registrar la cuenta en la base de datos.',
        }),
        {
          status: 500,
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
        }
      );
    }
  }

  setSessionCookie(cookies, user);

  return new Response(
    JSON.stringify({
      ok: true,
      persistedInNeon,
      user,
    }),
    {
      status: 201,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    }
  );
}
