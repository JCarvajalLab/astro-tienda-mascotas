import { clearSessionCookie } from '../../../lib/auth.js';

export const prerender = false;

export async function POST({ cookies }) {
  clearSessionCookie(cookies);

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}
