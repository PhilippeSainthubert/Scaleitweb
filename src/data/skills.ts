/**
 * Biblioteca de skills: temas, dónde se instala cada asistente y las seis
 * skills que nacieron dentro de un artículo del blog.
 *
 * Las skills nuevas viven en src/content/skills/<slug>.md (la página) y en
 * public/skills/<slug>/SKILL.md + public/skills/<slug>.zip (lo que se descarga).
 * La página lee el SKILL.md publicado, así que lo que se ve y lo que se
 * descarga es siempre el mismo texto.
 */
import type { ClaveAgente } from './agentes';

export const TEMAS = {
  seo: {
    nombre: 'SEO',
    descripcion: 'Keyword research, auditorías, enlazado interno, canibalización y Search Console para webs B2B.',
    agente: 'arana',
    servicio: '/servicios/seo',
  },
  geo: {
    nombre: 'Visibilidad en IA',
    descripcion: 'Aparecer y ser citado en ChatGPT, Perplexity, Gemini y AI Overviews.',
    agente: 'buho',
    servicio: '/servicios/seo',
  },
  contenido: {
    nombre: 'Contenido y copy',
    descripcion: 'Artículos, casos de éxito, newsletters, guiones y reescritura para marcas B2B.',
    agente: 'abeja',
    servicio: '/servicios/seo',
  },
  'google-ads': {
    nombre: 'Google Ads',
    descripcion: 'Estructura de cuenta, términos de búsqueda, anuncios, nivel de calidad e informes de Google Ads en B2B.',
    agente: 'tiburon',
    servicio: '/servicios/paid',
  },
  'paid-social': {
    nombre: 'Paid social',
    descripcion: 'LinkedIn Ads, Meta Ads y otras redes de pago: segmentación, creatividades, formularios y análisis.',
    agente: 'tiburon',
    servicio: '/servicios/paid',
  },
  outbound: {
    nombre: 'Outbound',
    descripcion: 'ICP, listas, emails en frío, secuencias, respuestas y métricas de prospección B2B.',
    agente: 'lobo',
    servicio: '/servicios/outbound',
  },
  linkedin: {
    nombre: 'LinkedIn',
    descripcion: 'Perfil, posts, comentarios, mensajes y social selling en LinkedIn.',
    agente: 'halcon',
    servicio: '/servicios/outbound',
  },
  email: {
    nombre: 'Email marketing',
    descripcion: 'Nurturing, onboarding, newsletters, segmentación y automatizaciones de email B2B.',
    agente: 'abeja',
    servicio: '/servicios/revops-crm',
  },
  crm: {
    nombre: 'CRM y RevOps',
    descripcion: 'Limpieza de datos, pipeline, lead scoring, enrutamiento y previsión de ventas.',
    agente: 'elefante',
    servicio: '/servicios/revops-crm',
  },
  analitica: {
    nombre: 'Analítica',
    descripcion: 'GA4, plan de medición, UTMs, atribución, dashboards e informes de marketing.',
    agente: 'hormiga',
    servicio: '/servicios/revops-crm',
  },
  ventas: {
    nombre: 'Ventas B2B',
    descripcion: 'Preparar reuniones, discovery, propuestas, seguimiento y objeciones.',
    agente: 'halcon',
    servicio: '/servicios/outbound',
  },
  cro: {
    nombre: 'Conversión y landings',
    descripcion: 'Landing pages, formularios, propuesta de valor, páginas de precios y test A/B.',
    agente: 'abeja',
    servicio: '/servicios/seo',
  },
  estrategia: {
    nombre: 'Estrategia',
    descripcion: 'Posicionamiento, ICP, mensajes, competencia, investigación de clientes y planes de marketing.',
    agente: 'pulpo',
    servicio: '/servicios/agentes-de-ia',
  },
  influencers: {
    nombre: 'Influencers y UGC',
    descripcion: 'Buscar y elegir creadores, briefs, guiones y medición de campañas con influencers.',
    agente: 'pavoreal',
    servicio: '/servicios/influencers',
  },
  agentes: {
    nombre: 'Agentes de IA',
    descripcion: 'Diseñar, documentar, evaluar y operar agentes de IA y automatizaciones de marketing.',
    agente: 'escarabajo',
    servicio: '/servicios/agentes-de-ia',
  },
} as const satisfies Record<string, { nombre: string; descripcion: string; agente: ClaveAgente; servicio: string }>;

export type Tema = keyof typeof TEMAS;
export const CLAVES_TEMA = Object.keys(TEMAS) as [Tema, ...Tema[]];

/** Dónde se instala una skill en cada asistente, con su guía del blog. */
export const ASISTENTES = [
  { nombre: 'Claude (app web)', donde: 'Ajustes, Capacidades, Skills: subir el .zip', guia: '/blog/skills-en-claude' },
  { nombre: 'Claude Code', donde: '~/.claude/skills/<skill>/SKILL.md', guia: '/blog/skills-en-claude' },
  { nombre: 'ChatGPT', donde: 'Skills en la app, o pegar el SKILL.md en las instrucciones de un GPT o proyecto', guia: '/blog/skills-en-chatgpt' },
  { nombre: 'Gemini CLI', donde: '~/.gemini/skills/<skill>/SKILL.md', guia: '/blog/skills-en-gemini' },
  { nombre: 'Codex', donde: '~/.agents/skills/<skill>/SKILL.md', guia: '/blog/skills-en-codex' },
  { nombre: 'Cursor', donde: '~/.cursor/skills/<skill>/SKILL.md', guia: '/blog/skills-en-cursor' },
  { nombre: 'GitHub Copilot', donde: '~/.copilot/skills/<skill>/SKILL.md', guia: '/blog/skills-en-github-copilot' },
] as const;

/** Las seis skills que se publicaron dentro de un artículo: su página es el artículo. */
export const SKILLS_DEL_BLOG = [
  { slug: 'brief-seo-b2b', nombre: 'Brief SEO B2B', tema: 'seo', href: '/blog/skill-seo-para-ia', tarea: 'Convierte una keyword en un brief SEO listo para redactar y para que lo citen los buscadores con IA.' },
  { slug: 'auditoria-paid-b2b', nombre: 'Auditoría de paid media B2B', tema: 'google-ads', href: '/blog/skill-paid-media-para-ia', tarea: 'Audita campañas de Google Ads, Meta Ads o LinkedIn Ads cruzando el gasto con lo que pasa después en el CRM.' },
  { slug: 'diagnostico-crm', nombre: 'Diagnóstico de CRM', tema: 'crm', href: '/blog/skill-crm-revops-para-ia', tarea: 'Diagnostica la salud de un CRM B2B a partir de exports de oportunidades y contactos.' },
  { slug: 'secuencia-outbound', nombre: 'Secuencia de outbound', tema: 'outbound', href: '/blog/skill-outbound-para-ia', tarea: 'Diseña una secuencia de outbound por email y LinkedIn para una cuenta concreta a partir de una señal.' },
  { slug: 'seleccion-creadores', nombre: 'Selección de creadores', tema: 'influencers', href: '/blog/skill-influencers-para-ia', tarea: 'Evalúa si un creador encaja con una marca B2B antes de pagarle y prepara el brief de la colaboración.' },
  { slug: 'spec-agente-ia', nombre: 'Especificación de un agente de IA', tema: 'agentes', href: '/blog/skill-disenar-agentes-de-ia', tarea: 'Decide si un proceso conviene resolverlo con un agente de IA y, si procede, escribe su especificación.' },
] as const;
