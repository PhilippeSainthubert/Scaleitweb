import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { CLAVES_TEMA } from './data/skills';

// Colección de blog. El esquema es el contrato: si a un post le falta un campo
// obligatorio, el build falla en vez de publicar una página a medias.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(70, 'El title debe caber en la SERP: 70 caracteres.'),
    description: z.string().min(70).max(165, 'La meta description se corta pasados 165 caracteres.'),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.enum(['Philippe Saint-Hubert', 'Patrick Saint-Hubert']),
    cluster: z.enum(['agentes-de-ia', 'outbound', 'seo', 'revops', 'paid', 'influencers']),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Biblioteca de skills: una página por skill. El SKILL.md que se descarga vive
// en public/skills/<slug>/SKILL.md y la página lo muestra tal cual.
const skills = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/skills' }),
  schema: z.object({
    title: z.string().max(70, 'El title debe caber en la SERP: 70 caracteres.'),
    description: z.string().min(70).max(165, 'La meta description se corta pasados 165 caracteres.'),
    nombre: z.string().max(60),
    tema: z.enum(CLAVES_TEMA),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    necesita: z.array(z.string()).min(1).max(8),
    entrega: z.string().min(20).max(400),
    herramientas: z.array(z.string()).default([]),
    preguntas: z.array(z.object({ p: z.string(), r: z.string() })).max(6).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, skills };
