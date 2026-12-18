// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

// Fecha real de cada artículo (updatedDate o pubDate). Antes todas las URLs llevaban
// la hora del despliegue: Google deja de fiarse de un lastmod que cambia siempre
// y entonces no prioriza los artículos nuevos ni los actualizados.
const dirBlog = new URL('./src/content/blog/', import.meta.url);
const fechasBlog = Object.fromEntries(
  readdirSync(dirBlog).filter((f) => f.endsWith('.md')).map((f) => {
    const t = readFileSync(new URL(f, dirBlog), 'utf8');
    const campo = (k) => (t.match(new RegExp(`^${k}:\\s*"?(\\d{4}-\\d{2}-\\d{2})`, 'm')) || [])[1];
    return [f.replace(/\.md$/, ''), campo('updatedDate') || campo('pubDate')];
  }).filter(([, fecha]) => fecha),
);
const ultimaDelBlog = Object.values(fechasBlog).sort().at(-1);
const dirSkills = new URL('./src/content/skills/', import.meta.url);
const fechasSkills = Object.fromEntries(
  (existsSync(dirSkills) ? readdirSync(dirSkills) : []).filter((f) => f.endsWith('.md')).map((f) => {
    const t = readFileSync(new URL(f, dirSkills), 'utf8');
    const campo = (k) => (t.match(new RegExp(`^${k}:\\s*"?(\\d{4}-\\d{2}-\\d{2})`, 'm')) || [])[1];
    return [f.replace(/\.md$/, ''), campo('updatedDate') || campo('pubDate')];
  }).filter(([, fecha]) => fecha),
);
const ultimaSkill = Object.values(fechasSkills).sort().at(-1);

// https://astro.build/config
export default defineConfig({
  // Sin `site` no hay canonical ni sitemap posible. Era el agujero
  // que impedía cualquier trabajo serio de SEO.
  site: 'https://www.growth-scaleit.com',

  // La pagina de testimonios inventados desaparece; su URL sigue viva.
  // Las dos formas: la regla que genera Astro es de coincidencia exacta, así
  // que sin la variante con barra final /testimonios/ devolvía 404.
  // /sitemap.xml es donde lo busca casi cualquier herramienta; el nuestro se
  // llama sitemap-index.xml (lo genera @astrojs/sitemap). Sin esto, 404.
  redirects: { '/testimonios': '/casos-de-exito', '/sitemap.xml': '/sitemap-index.xml' },

  // Una sola forma canónica de cada URL, sin barra final. Sin esto el sitemap
  // pedía indexar /precios/ mientras el canonical de esa misma página apuntaba
  // a /precios: dos señales contradictorias sobre la misma URL. De paso, Vercel
  // pasa a redirigir con 301 cualquier URL con barra final, lo que arregla
  // /testimonios/ y todas las demás de una vez.
  trailingSlash: 'never',

  integrations: [
    sitemap({
      // /gracias es la unica que no debe indexarse.
      filter: (page) => !page.includes('/gracias') && !page.includes('/partners/') && !/\/panel\/?$/.test(page), // los briefs de partners no se indexan
      changefreq: 'weekly',
      serialize(item) {
        // Sin barra final, para que coincida exactamente con el canonical.
        if (item.url !== 'https://www.growth-scaleit.com/') {
          item.url = item.url.replace(/\/$/, '');
        }
        // lastmod solo donde sabemos la fecha de verdad.
        const slug = (item.url.match(/\/blog\/([^/]+)$/) || [])[1];
        const skill = (item.url.match(/\/skills\/([^/]+)$/) || [])[1];
        if (slug && fechasBlog[slug]) item.lastmod = fechasBlog[slug];
        else if (skill && fechasSkills[skill]) item.lastmod = fechasSkills[skill];
        else if (item.url.endsWith('/blog') && ultimaDelBlog) item.lastmod = ultimaDelBlog;
        else if (/\/skills(\/tema\/[^/]+)?$/.test(item.url) && ultimaSkill) item.lastmod = ultimaSkill;
        else delete item.lastmod;
        if (item.url.endsWith('.com/')) item.priority = 1.0;
        else if (/\/(precios|agentes-de-ia|servicios)/.test(item.url)) item.priority = 0.9;
        else if (/\/(aviso-legal|privacidad|cookies|terminos)/.test(item.url)) item.priority = 0.2;
        else item.priority = 0.7;
        return item;
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: vercel({
    webAnalytics: { enabled: false }, // se inyecta desde el Layout
    // La auditoría SEO e IA espera a ChatGPT, Perplexity y Claude con búsqueda
    // web; cada llamada se queda por debajo, pero con margen.
    maxDuration: 60,
  }),
});
