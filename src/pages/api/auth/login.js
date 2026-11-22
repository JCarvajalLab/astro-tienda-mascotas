import { setSessionCookie, verifyPassword } from '../../../lib/auth.js';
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

  if (body?.isDemo === true) {
    let demoUser = {
      id: null,
      nombre: 'Constanza Silva Morales',
      email: 'constanza.demo@marketpet.cl',
      rut: '18.765.432-7',
      telefono: '+56 9 8765 4321',
      region: 'metropolitana',
      comuna: 'Providencia',
      direccion: 'Av. Providencia 1234',
      depto: 'Depto 502',
      notas: 'Dejar en conserjería con don Carlos',
      rol: 'cliente',
    };
    let persistedInNeon = false;

    if (isDbConfigured()) {
      try {
        const sql = getSql();
        const rows = await sql`
          SELECT id, nombre, email, rut, telefono, rol
          FROM usuarios
          WHERE email = ${demoUser.email}
          LIMIT 1
        `;
        if (rows[0]) {
          demoUser = {
            ...demoUser,
            id: rows[0].id,
            nombre: rows[0].nombre || demoUser.nombre,
            rut: rows[0].rut || demoUser.rut,
            telefono: rows[0].telefono || demoUser.telefono,
            rol: rows[0].rol || 'cliente',
          };
          persistedInNeon = true;
        }
      } catch {
        // Fallback en desarrollo si la tabla aún no fue sembrada con db:init
      }
    }

    setSessionCookie(cookies, demoUser);
    return new Response(
      JSON.stringify({ ok: true, persistedInNeon, user: demoUser }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  const email =
    typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'Ingresa un correo electrónico válido.',
      }),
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
        error: 'La contraseña debe tener al menos 6 caracteres.',
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  const fallbackName = email.split('@')[0] || 'Cliente';
  const capitalized =
    fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1);
  let user = {
    id: null,
    nombre: capitalized,
    email,
    rut: '',
    telefono: '',
    rol: 'cliente',
  };
  let persistedInNeon = false;

  if (isDbConfigured()) {
    try {
      const sql = getSql();
      const rows = await sql`
        SELECT id, nombre, email, password_hash, rut, telefono, rol
        FROM usuarios
        WHERE email = ${email}
        LIMIT 1
      `;

      const row = rows[0];
      if (!row || !verifyPassword(password, row.password_hash)) {
        return new Response(
          JSON.stringify({
            ok: false,
            error: 'Correo electrónico o contraseña incorrectos.',
          }),
          {
            status: 401,
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
          }
        );
      }

      user = {
        id: row.id,
        nombre: row.nombre,
        email: row.email,
        rut: row.rut || '',
        telefono: row.telefono || '',
        rol: row.rol || 'cliente',
      };
      persistedInNeon = true;
    } catch {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'Error al verificar credenciales en el servidor.',
        }),
        {
          status: 500,
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
        }
      );
    }
  }

  setSessionCookie(cookies, user);
  return new Response(JSON.stringify({ ok: true, persistedInNeon, user }), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
