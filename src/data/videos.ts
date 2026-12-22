// Vídeos de YouTube (@growthscaleit) por artículo del blog. Los datos viven en
// videos.json, que actualiza solo el proceso de vídeos al publicar uno nuevo.
import datos from './videos.json';

export const CANAL_YOUTUBE = 'https://www.youtube.com/@growthscaleit';

export interface Video {
  id: string;
  titulo: string;
  descripcion: string;
  subido: string; // ISO 8601
  duracion: number; // segundos
  capitulos: { t: number; titulo: string }[];
}

export const videos = datos as Record<string, Video>;

const iso = (s: number) => `PT${Math.floor(s / 60)}M${Math.round(s % 60)}S`;

// VideoObject con los capítulos como Clip: Google los enseña como momentos clave.
export function schemaVideo(v: Video, urlArticulo: string) {
  const watch = `https://www.youtube.com/watch?v=${v.id}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${urlArticulo}#video`,
    name: v.titulo,
    description: v.descripcion,
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`],
    uploadDate: v.subido,
    duration: iso(v.duracion),
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    url: watch,
    inLanguage: 'es',
    isFamilyFriendly: true,
    publisher: { '@id': 'https://www.growth-scaleit.com/#organization' },
    mainEntityOfPage: urlArticulo,
    hasPart: v.capitulos.map((c, i) => ({
      '@type': 'Clip',
      name: c.titulo,
      startOffset: c.t,
      endOffset: v.capitulos[i + 1]?.t ?? Math.round(v.duracion),
      url: `${watch}&t=${c.t}s`,
    })),
  };
}
