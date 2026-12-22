/** Entrada con el link personal que se manda por WhatsApp: valida la firma, abre la sesión y lleva al panel. */
import type { APIRoute } from 'astro';
import { refDeToken, crearSesion, limitar, COOKIE, DIAS_SESION } from '../../../lib/panel/panel';

export const prerender = false;

export const GET: APIRoute = async ({ url, clientAddress }) => {
  const volver = (q = '') => new Response(null, { status: 302, headers: { Location: `/panel${q}`, 'Cache-Control': 'no-store' } });
  try {
    if (!limitar(`a:${clientAddress}`, 20, 10 * 60_000)) return volver('?error=intentos');
    const ref = refDeToken(url.searchParams.get('t') || '');
    if (!ref) return volver('?error=link');
    const cookie = `${COOKIE}=${crearSesion('', ref)}; Path=/; Max-Age=${DIAS_SESION * 86400}; HttpOnly; Secure; SameSite=Lax`;
    return new Response(null, { status: 302, headers: { Location: '/panel', 'Set-Cookie': cookie, 'Cache-Control': 'no-store' } });
  } catch (e) {
    console.error('[panel/acceso]', e);
    return volver('?error=servidor');
  }
};
