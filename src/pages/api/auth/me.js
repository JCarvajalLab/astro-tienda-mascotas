import { getSessionFromCookies } from '../../../lib/auth.js';

export const prerender = false;

export async function GET({ cookies }) {
  const user = getSessionFromCookies(cookies);

  return new Response(
    JSON.stringify({
      ok: true,
      authenticated: Boolean(user),
      user,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    }
  );
}
