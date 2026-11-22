import { getServerCatalogMap } from '../../lib/catalog-server.js';

export const prerender = false;

export async function GET() {
  try {
    const { source, map } = await getServerCatalogMap();
    const productos = Array.from(map.values());

    return new Response(
      JSON.stringify({
        ok: true,
        source,
        total: productos.length,
        productos,
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        ok: false,
        error:
          err?.message || 'Error al obtener el catálogo desde el servidor.',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }
}
