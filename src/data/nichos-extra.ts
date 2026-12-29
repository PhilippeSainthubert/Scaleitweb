/**
 * Contenido investigado por nicho (29-dic, Philippe: «entender los dolores de cada nicho, por qué no venden
 * y cómo lo trabajaríamos», «ejemplos de tipos de campañas», «al menos 3 influencers de cada nicho»).
 * Cada dato lleva su fuente. Los creadores son ejemplos públicos verificados: no trabajan con Scale It.
 */
import type { TipoMockup } from '../components/pymes/Mockup.astro';
import academiasDespachos from './investigacion/academias-despachos.json';
import capilaresEsteticas from './investigacion/capilares-esteticas.json';
import inmoDentistas from './investigacion/inmobiliarias-dentistas.json';

export interface DolorNicho { dolor: string; porque: string; como: string; dato?: string | null; fuente?: string | null }
export interface CampanaNicho { tipo: TipoMockup; nombre: string; canal: string; para: string; como: string; ejemplo: string; mide: string }
export interface CreadorNicho { nombre: string; usuario: string; plataforma: string; url: string; pais: string; seguidores?: string | null; contenido: string; por_que: string; campana: string }
export interface ExtraNicho { dolores: DolorNicho[]; campanas: CampanaNicho[]; creadores: CreadorNicho[] }

export const EXTRA: Record<string, ExtraNicho> = {
  ...(academiasDespachos as unknown as Record<string, ExtraNicho>),
  ...(capilaresEsteticas as unknown as Record<string, ExtraNicho>),
  ...(inmoDentistas as unknown as Record<string, ExtraNicho>),
};
