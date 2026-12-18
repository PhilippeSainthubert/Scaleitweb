/** Paso 2: valida el código y abre la sesión (cookie firmada, 7 días). */
import type { APIRoute } from 'astro';
import { normalizarEmail, emailValido, codigoValido, refDeSetter, crearSesion, limitar, COOKIE, DIAS_SESION } from '../../../lib/panel/panel';

export const prerender = false;
const json = (d: unknown, s = 200, h: Record<string, string> = {}) => new Response(JSON.stringify(d), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...h } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  try {
    const { email: bruto, codigo } = await request.json().catch(() => ({}));
    const email = normalizarEmail(bruto);
    if (!emailValido(email)) return json({ ok: false, error: 'Correo no válido.' }, 400);
    if (!limitar(`e:${clientAddress}`, 12, 10 * 60_000) || !limitar(`e:${email}`, 6, 10 * 60_000)) return json({ ok: false, error: 'Demasiados intentos. Espera unos minutos.' }, 429);
    if (!codigoValido(email, String(codigo ?? ''))) return json({ ok: false, error: 'El código no es correcto o ya venció.' }, 401);
    const ref = await refDeSetter(email);
    if (!ref) return json({ ok: false, error: 'El código no es correcto o ya venció.' }, 401);
    const cookie = `${COOKIE}=${crearSesion(email, ref)}; Path=/; Max-Age=${DIAS_SESION * 86400}; HttpOnly; Secure; SameSite=Lax`;
    return json({ ok: true }, 200, { 'Set-Cookie': cookie });
  } catch (e) {
    console.error('[panel/entrar]', e);
    return json({ ok: false, error: 'No pudimos entrar. Inténtalo en unos minutos.' }, 500);
  }
};
