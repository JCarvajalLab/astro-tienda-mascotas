/**
 * Conexión segura a PostgreSQL (Neon Serverless) desde código de servidor Astro SSR.
 * DATABASE_URL se lee exclusivamente desde variables de entorno privadas (nunca PUBLIC_).
 */
import { neon } from '@neondatabase/serverless';

/**
 * Obtiene la cadena de conexión desde Astro/Vite o Node CLI.
 * @returns {string}
 */
export function getDatabaseUrl() {
  const fromImportMeta =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.DATABASE_URL
      : '';
  const fromProcess =
    typeof process !== 'undefined' && process.env
      ? process.env.DATABASE_URL
      : '';
  return String(fromImportMeta || fromProcess || '').trim();
}

/**
 * Indica si Neon PostgreSQL está configurado en el entorno actual.
 * @returns {boolean}
 */
export function isDbConfigured() {
  return getDatabaseUrl().length > 0;
}

/**
 * Retorna el cliente SQL parametrizado de Neon.
 * Lanza error explícito si DATABASE_URL no está configurada.
 */
export function getSql() {
  const url = getDatabaseUrl();
  if (!url) {
    throw new Error(
      'DATABASE_URL no está configurada en las variables de entorno del servidor.'
    );
  }
  return neon(url);
}
