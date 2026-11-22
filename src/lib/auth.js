/**
 * Módulo de autenticación en servidor para Astro SSR:
 * - Hashing seguro de contraseñas con crypto.scryptSync + salt aleatorio y timingSafeEqual
 * - Firma/verificación de tokens de sesión con HMAC-SHA256
 * - Gestión de cookies HTTP-only SameSite=Lax
 */
import {
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from 'node:crypto';

const SESSION_COOKIE_NAME = 'mp_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 días

/**
 * Obtiene el secreto de firma de sesiones desde el servidor.
 * En desarrollo local sin .env genera una clave efímera en memoria por proceso.
 * @returns {string}
 */
function getSessionSecret() {
  const fromImportMeta =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.SESSION_SECRET
      : '';
  const fromProcess =
    typeof process !== 'undefined' && process.env
      ? process.env.SESSION_SECRET
      : '';
  const configured = String(fromImportMeta || fromProcess || '').trim();
  if (configured) return configured;

  if (!globalThis.__mpDevSessionSecret) {
    globalThis.__mpDevSessionSecret = randomBytes(32).toString('hex');
  }
  return globalThis.__mpDevSessionSecret;
}

/**
 * Genera un hash seguro de contraseña usando scrypt con salt aleatorio de 16 bytes.
 * @param {string} password
 * @returns {string}
 */
export function hashPassword(password) {
  const saltHex = randomBytes(16).toString('hex');
  const hashHex = scryptSync(String(password), saltHex, 64).toString('hex');
  return `scrypt$${saltHex}$${hashHex}`;
}

/**
 * Verifica una contraseña en texto plano contra un hash almacenado en BD.
 * @param {string} password
 * @param {string} storedHash
 * @returns {boolean}
 */
export function verifyPassword(password, storedHash) {
  if (!password || typeof storedHash !== 'string') return false;
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;

  const [, saltHex, hashHex] = parts;
  if (!saltHex || !hashHex) return false;

  try {
    const expectedBuf = Buffer.from(hashHex, 'hex');
    const derivedBuf = scryptSync(
      String(password),
      saltHex,
      expectedBuf.length
    );
    if (expectedBuf.length !== derivedBuf.length) return false;
    return timingSafeEqual(expectedBuf, derivedBuf);
  } catch {
    return false;
  }
}

/**
 * Genera un token de sesión firmado con HMAC-SHA256.
 * @param {object} userPayload
 * @returns {string}
 */
export function createSessionToken(userPayload) {
  const payload = {
    id: userPayload.id ?? null,
    nombre: String(userPayload.nombre || 'Cliente'),
    email: String(userPayload.email || ''),
    rut: userPayload.rut ? String(userPayload.rut) : '',
    telefono: userPayload.telefono ? String(userPayload.telefono) : '',
    rol: String(userPayload.rol || 'cliente'),
    exp: Date.now() + SESSION_TTL_SECONDS * 1000,
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url'
  );
  const sigB64 = createHmac('sha256', getSessionSecret())
    .update(payloadB64)
    .digest('base64url');

  return `${payloadB64}.${sigB64}`;
}

/**
 * Verifica la firma y expiración de un token de sesión.
 * @param {string} token
 * @returns {object | null}
 */
export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  try {
    const expectedSigB64 = createHmac('sha256', getSessionSecret())
      .update(payloadB64)
      .digest('base64url');

    const providedBuf = Buffer.from(sigB64, 'utf8');
    const expectedBuf = Buffer.from(expectedSigB64, 'utf8');
    if (providedBuf.length !== expectedBuf.length) return null;
    if (!timingSafeEqual(providedBuf, expectedBuf)) return null;

    const decoded = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    );
    if (!decoded || typeof decoded !== 'object') return null;
    if (!Number.isFinite(decoded.exp) || decoded.exp <= Date.now()) return null;

    return {
      id: decoded.id ?? null,
      nombre: decoded.nombre,
      email: decoded.email,
      rut: decoded.rut || '',
      telefono: decoded.telefono || '',
      rol: decoded.rol || 'cliente',
    };
  } catch {
    return null;
  }
}

/**
 * Establece la cookie de sesión HTTP-only SameSite=Lax.
 * @param {import('astro').AstroCookies} cookies
 * @param {object} userPayload
 */
export function setSessionCookie(cookies, userPayload) {
  const token = createSessionToken(userPayload);
  const isProd =
    typeof import.meta !== 'undefined' && import.meta.env
      ? Boolean(import.meta.env.PROD)
      : false;

  cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    path: '/',
    sameSite: 'lax',
    secure: isProd,
    maxAge: SESSION_TTL_SECONDS,
  });
}

/**
 * Elimina la cookie de sesión del navegador.
 * @param {import('astro').AstroCookies} cookies
 */
export function clearSessionCookie(cookies) {
  cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
}

/**
 * Lee y verifica el usuario autenticado desde las cookies de la petición.
 * @param {import('astro').AstroCookies} cookies
 * @returns {object | null}
 */
export function getSessionFromCookies(cookies) {
  const token = cookies.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
