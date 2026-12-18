/** Paso 1: pide el código. Responde siempre igual, sea o no setter el correo, para no revelar quién lo es. */
import type { APIRoute } from 'astro';
import { normalizarEmail, emailValido, refDeSetter, generarCodigo, enviarCodigo, limitar } from '../../../lib/panel/panel';

export const prerender = false;
const json = (d: unknown, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  try {
    const { email: bruto } = await request.json().catch(() => ({}));
    const email = normalizarEmail(bruto);
    if (!emailValido(email)) return json({ ok: false, error: 'Escribe un correo válido.' }, 400);
    if (!limitar(`c:${clientAddress}`, 8, 10 * 60_000) || !limitar(`c:${email}`, 3, 10 * 60_000)) return json({ ok: false, error: 'Demasiados intentos. Espera unos minutos.' }, 429);
    if (await refDeSetter(email)) await enviarCodigo(email, generarCodigo(email));
    return json({ ok: true });
  } catch (e) {
    console.error('[panel/codigo]', e);
    return json({ ok: false, error: 'No pudimos enviar el código. Inténtalo en unos minutos.' }, 500);
  }
};
