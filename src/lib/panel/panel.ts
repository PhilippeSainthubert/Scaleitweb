/**
 * Panel de setters: cada afiliado entra con su correo (código de 8 dígitos por
 * correo) y ve cuántos leads trajo y en qué estado están.
 *
 * Todo sin base de datos: el código y la sesión son firmas HMAC. Quién es setter
 * y cuál es su ref salen de GHL: contacto con la etiqueta «setter» y el campo
 * «Ref de setter». Los negocios se leen del pipeline «Scale It · Ventas» por el
 * campo «Setter», que rellena un script a partir del ?ref= de la reserva.
 *
 * Variables (Vercel): PANEL_SECRETO, GHL_TOKEN, GHL_LOCATION_ID, RESEND_API_KEY.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

const GHL = 'https://services.leadconnectorhq.com';
const PIPELINE = 'QSvG3dFyNaL2EgLuTwWM'; // Scale It · Ventas
const CAMPO_SETTER_NEGOCIO = 'YNeY5v8DlgfQ1g0o1s6o';
const CAMPO_REF_CONTACTO = '4AnpnLzbl73dDfdMt6Ph';
const CAMPO_REFERIDO_POR = 'dcLFZGpv1yoJDgv3QO95'; // contacto: ref del setter que lo invitó
/** Referidos (22-dic, Philippe): quien invita se lleva el 10 % de lo que cobra su referido; el referido cobra su 30 % entero. */
export const PARTE_REFERIDO = 0.1;
export const ENLACE_INVITAR = 'https://www.growth-scaleit.com/afiliados?invita=';
const VENTANA_MS = 10 * 60 * 1000;
export const COOKIE = 'scaleit_panel';
export const DIAS_SESION = 7;
/** Comisión: 30 % de lo que paga el cliente en sus 3 primeros meses (ticket de 1.000 → 900). */
export const PORCENTAJE_COMISION = 0.3;
export const MESES_COMISION = 3;
/** Si el negocio de GHL no tiene valor cargado, se cuenta la cuota mínima. */
export const TICKET_POR_DEFECTO = 1500;
const comisionDe = (o: any) => Math.round((Number(o?.monetaryValue) > 0 ? Number(o.monetaryValue) : TICKET_POR_DEFECTO) * MESES_COMISION * PORCENTAJE_COMISION);

const env = (k: string) => process.env[k] || (import.meta as any).env?.[k] || '';
function secreto() {
  const s = env('PANEL_SECRETO');
  if (!s || s.length < 24) throw new Error('Falta PANEL_SECRETO');
  return s;
}
const hmac = (txt: string) => createHmac('sha256', secreto()).update(txt).digest();
const b64 = (b: Buffer) => b.toString('base64url');

export const normalizarEmail = (e: unknown) => String(e ?? '').trim().toLowerCase().slice(0, 120);
export const emailValido = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

/** Código de 8 dígitos que cambia cada 10 minutos; vale el de la ventana actual y la anterior. */
function codigoDe(email: string, ventana: number) {
  const n = hmac(`codigo|${email}|${ventana}`).readUInt32BE(0) % 100_000_000;
  return String(n).padStart(8, '0');
}
export const generarCodigo = (email: string) => codigoDe(email, Math.floor(Date.now() / VENTANA_MS));
export function codigoValido(email: string, codigo: string) {
  const v = Math.floor(Date.now() / VENTANA_MS);
  const limpio = String(codigo ?? '').replace(/\D/g, '');
  return [v, v - 1].some((w) => {
    const a = Buffer.from(codigoDe(email, w)), b = Buffer.from(limpio.padStart(8, '0'));
    return a.length === b.length && timingSafeEqual(a, b);
  });
}

/** Sesión: correo y ref firmados dentro de la cookie. */
export function crearSesion(email: string, ref: string) {
  const cuerpo = b64(Buffer.from(JSON.stringify({ e: email, r: ref, x: Date.now() + DIAS_SESION * 864e5 })));
  return `${cuerpo}.${b64(hmac(`sesion|${cuerpo}`))}`;
}
export function leerSesion(cookie: string | undefined): { email: string; ref: string } | null {
  if (!cookie) return null;
  const [cuerpo, firma] = cookie.split('.');
  if (!cuerpo || !firma) return null;
  const esperada = hmac(`sesion|${cuerpo}`), dada = Buffer.from(firma, 'base64url');
  if (esperada.length !== dada.length || !timingSafeEqual(esperada, dada)) return null;
  try {
    const d = JSON.parse(Buffer.from(cuerpo, 'base64url').toString());
    return d.x > Date.now() ? { email: d.e, ref: d.r } : null;
  } catch { return null; }
}

/** Link personal de acceso (se manda por WhatsApp): /api/panel/acceso?t=<ref>.<firma>. No caduca; se invalida cambiando PANEL_SECRETO. */
export const tokenAcceso = (ref: string) => `${ref}.${b64(hmac(`acceso|${ref}`)).slice(0, 24)}`;
export function refDeToken(t: string): string | null {
  const i = String(t ?? '').lastIndexOf('.');
  if (i < 1) return null;
  const ref = t.slice(0, i).toLowerCase();
  const a = Buffer.from(tokenAcceso(ref)), b = Buffer.from(`${ref}.${t.slice(i + 1)}`);
  return a.length === b.length && timingSafeEqual(a, b) ? ref : null;
}

const cab = (v = '2021-07-28') => ({ Authorization: `Bearer ${env('GHL_TOKEN')}`, Version: v, Accept: 'application/json' });

/** ¿Este correo es de un setter? Devuelve su ref, o null. */
export async function refDeSetter(email: string): Promise<string | null> {
  const url = `${GHL}/contacts/?locationId=${env('GHL_LOCATION_ID')}&query=${encodeURIComponent(email)}&limit=5`;
  const r = await (await fetch(url, { headers: cab() })).json();
  const c = (r.contacts || []).find((x: any) => String(x.email || '').toLowerCase() === email && (x.tags || []).map((t: string) => t.toLowerCase()).includes('setter'));
  if (!c) return null;
  const ref = (c.customFields || []).find((f: any) => f.id === CAMPO_REF_CONTACTO)?.value
    ?? (await (await fetch(`${GHL}/contacts/${c.id}`, { headers: cab() })).json()).contact?.customFields?.find((f: any) => f.id === CAMPO_REF_CONTACTO)?.value;
  return ref ? String(ref).trim().toLowerCase() : null;
}

export async function enviarCodigo(email: string, codigo: string) {
  const clave = env('RESEND_API_KEY');
  if (!clave) {
    if ((import.meta as any).env?.DEV) { console.log(`[panel] código para ${email}: ${codigo}`); return; }
    throw new Error('Falta RESEND_API_KEY');
  }
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${clave}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Scale It <panel@growth-scaleit.com>',
      to: [email],
      subject: `Tu código para entrar al panel: ${codigo}`,
      text: `Tu código para entrar al panel de Scale It es ${codigo}.\n\nVale 10 minutos. Si no lo pediste, ignora este correo.\n\nScale It · growth-scaleit.com`,
    }),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 200)}`);
}

export interface Lead { empresa: string; fecha: string; etapa: string; estado: 'abierto' | 'ganado' | 'perdido' }
export interface Fila { nombre: string; reuniones: number; clientes: number; comision: number; moneda: string; tu: boolean; ejemplo: boolean }
export interface Datos { ref: string; nombre: string; enlace: string; moneda: string; total: number; porEtapa: Record<string, number>; ganados: number; comisionPrevista: number; leads: Lead[]; ranking: Fila[];
  enlaceInvitar: string; referidos: { nombre: string; clientes: number; comision: number; tuParte: number }[]; comisionReferidos: number }

export const ENLACE_AGENDA = 'https://www.growth-scaleit.com/llamada-con-el-equipo-scale-it?ref=';

/**
 * Setters que Philippe lleva a mano, fuera de GHL (datos que pasó él el 22-dic-2026).
 * Comisión: 30 % del ticket mensual durante los 3 primeros meses. Actualizar aquí cuando cambien.
 */
const EQUIPO_A_MANO: Omit<Fila, 'tu' | 'ejemplo'>[] = [
  { nombre: 'Joaquín', reuniones: 20, clientes: 2, comision: 2700, moneda: 'US$' },
  { nombre: 'Sean', reuniones: 15, clientes: 1, comision: 1800, moneda: 'US$' },
  { nombre: 'Patricio', reuniones: 5, clientes: 1, comision: 1350, moneda: 'US$' },
  { nombre: 'María', reuniones: 3, clientes: 0, comision: 0, moneda: 'US$' },
];

/** Euros a quien tiene teléfono de España; dólares al resto (LATAM). */
const monedaDe = (tel: unknown) => (String(tel ?? '').startsWith('+34') ? '€' : 'US$');
/** «Nombre I.»: sale del ref (carolina-lezcano → Carolina L.), que es como se lo conoce; si no, del contacto. */
const corto = (c: any, ref: string) => {
  const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1).toLowerCase();
  const partes = ref.split('-').filter(Boolean);
  if (partes.length >= 2) return `${cap(partes[0])} ${partes[1].charAt(0).toUpperCase()}.`;
  const n = String(c.firstName || '').trim().split(/\s+/)[0] || 'Setter';
  const a = String(c.lastName || '').trim();
  return a ? `${cap(n)} ${a.charAt(0).toUpperCase()}.` : cap(n);
};

/** Setters (etiqueta «setter» con «Ref de setter»). Las agencias no entran en la tabla del equipo. */
async function setters(): Promise<{ ref: string; nombre: string; moneda: string; agencia: boolean; referidoPor: string }[]> {
  const r = await (await fetch(`${GHL}/contacts/search`, {
    method: 'POST', headers: { ...cab(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ locationId: env('GHL_LOCATION_ID'), pageLimit: 100, filters: [{ field: 'tags', operator: 'contains', value: ['setter'] }] }),
  })).json();
  return (r.contacts || [])
    .filter((c: any) => (c.tags || []).map((t: string) => t.toLowerCase()).includes('setter'))
    .map((c: any) => {
      const ref = String((c.customFields || []).find((f: any) => f.id === CAMPO_REF_CONTACTO)?.value ?? '').trim().toLowerCase();
      const referidoPor = String((c.customFields || []).find((f: any) => f.id === CAMPO_REFERIDO_POR)?.value ?? '').trim().toLowerCase();
      return { ref, nombre: corto(c, ref), moneda: monedaDe(c.phone), agencia: (c.tags || []).map((t: string) => t.toLowerCase()).includes('agencia'), referidoPor };
    })
    .filter((s: any) => s.ref);
}

/** Negocios del pipeline de ventas que trajo este setter, más la tabla del equipo. Sin correos ni teléfonos de los clientes. */
export async function datosDe(ref: string): Promise<Datos> {
  const etapas = await (await fetch(`${GHL}/opportunities/pipelines?locationId=${env('GHL_LOCATION_ID')}`, { headers: cab() })).json();
  const nombres: Record<string, string> = {};
  const orden: string[] = [];
  for (const s of (etapas.pipelines || []).find((p: any) => p.id === PIPELINE)?.stages || []) { nombres[s.id] = s.name; orden.push(s.name); }
  const todos: any[] = [];
  for (let p = 1; p <= 20; p++) {
    const r = await (await fetch(`${GHL}/opportunities/search?location_id=${env('GHL_LOCATION_ID')}&pipeline_id=${PIPELINE}&limit=100&page=${p}`, { headers: cab() })).json();
    todos.push(...(r.opportunities || []));
    if (!r.opportunities?.length || todos.length >= (r.meta?.total ?? 0)) break;
  }
  const refDe = (o: any) => String((o.customFields || []).find((f: any) => f.id === CAMPO_SETTER_NEGOCIO)?.fieldValueString ?? '').trim().toLowerCase();
  const esGanado = (o: any) => o.status === 'won' || nombres[o.pipelineStageId] === 'Ganado';
  const suyos = todos.filter((o) => refDe(o) === ref);
  const leads: Lead[] = suyos.map((o) => {
    const etapa = nombres[o.pipelineStageId] || 'Sin etapa';
    const estado = o.status === 'won' || etapa === 'Ganado' ? 'ganado' : o.status === 'lost' || etapa === 'Perdido' ? 'perdido' : 'abierto';
    return { empresa: o.contact?.companyName || o.name || 'Sin nombre', fecha: String(o.createdAt || '').slice(0, 10), etapa, estado };
  }).sort((a, b) => b.fecha.localeCompare(a.fecha));
  const porEtapa: Record<string, number> = Object.fromEntries(orden.map((n) => [n, 0]));
  for (const l of leads) porEtapa[l.etapa] = (porEtapa[l.etapa] || 0) + 1;
  const ganados = leads.filter((l) => l.estado === 'ganado').length;

  const equipo = await setters();
  const yo = equipo.find((x) => x.ref === ref);
  const ranking: Fila[] = equipo.filter((x) => !x.agencia || x.ref === ref).map((x) => {
    const de = todos.filter((o) => refDe(o) === x.ref);
    const ganadosDe = de.filter(esGanado);
    const clientes = ganadosDe.length;
    return { nombre: x.nombre, reuniones: de.length, clientes, comision: ganadosDe.reduce((t, o) => t + comisionDe(o), 0), moneda: x.moneda, tu: x.ref === ref, ejemplo: false };
  });
  const comisionPorRef = (r: string) => todos.filter((o) => refDe(o) === r && esGanado(o)).reduce((t, o) => t + comisionDe(o), 0);
  const referidos = equipo.filter((x) => x.referidoPor === ref && x.ref !== ref).map((x) => {
    const comision = comisionPorRef(x.ref);
    return { nombre: x.nombre, clientes: todos.filter((o) => refDe(o) === x.ref && esGanado(o)).length, comision, tuParte: Math.round(comision * PARTE_REFERIDO) };
  });
  const comisionReferidos = referidos.reduce((t, x) => t + x.tuParte, 0);
  ranking.push(...EQUIPO_A_MANO.map((e) => ({ ...e, tu: false, ejemplo: false })));
  ranking.sort((a, b) => b.clientes - a.clientes || b.reuniones - a.reuniones || Number(b.tu) - Number(a.tu));

  return {
    ref, nombre: yo?.nombre || ref, enlace: ENLACE_AGENDA + encodeURIComponent(ref), moneda: yo?.moneda || 'US$',
    total: leads.length, porEtapa, ganados, comisionPrevista: suyos.filter(esGanado).reduce((t, o) => t + comisionDe(o), 0), leads, ranking,
    enlaceInvitar: ENLACE_INVITAR + encodeURIComponent(ref), referidos, comisionReferidos,
  };
}

/** Límite en memoria por instancia: frena ráfagas, no es una barrera completa. */
const toques = new Map<string, number[]>();
export function limitar(clave: string, max: number, ventanaMs: number) {
  const ahora = Date.now();
  const l = (toques.get(clave) || []).filter((t) => ahora - t < ventanaMs);
  if (l.length >= max) { toques.set(clave, l); return false; }
  l.push(ahora); toques.set(clave, l);
  return true;
}
