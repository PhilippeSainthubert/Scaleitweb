/** Datos del panel del setter que tiene sesión. Nunca recibe el ref por parámetro: sale de la cookie firmada. */
import type { APIRoute } from 'astro';
import { leerSesion, datosDe, COOKIE } from '../../../lib/panel/panel';

export const prerender = false;
const json = (d: unknown, s = 200, h: Record<string, string> = {}) => new Response(JSON.stringify(d), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...h } });

export const GET: APIRoute = async ({ cookies }) => {
  const s = leerSesion(cookies.get(COOKIE)?.value);
  if (!s) return json({ ok: false }, 401);
  try { return json({ ok: true, email: s.email, datos: await datosDe(s.ref) }); }
  catch (e) { console.error('[panel/datos]', e); return json({ ok: false, error: 'No pudimos cargar tus datos.' }, 500); }
};

/** Salir: borra la cookie. */
export const DELETE: APIRoute = async () =>
  json({ ok: true }, 200, { 'Set-Cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` });
