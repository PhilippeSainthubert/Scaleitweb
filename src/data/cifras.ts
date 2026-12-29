/**
 * Las tres cifras que abren «Por qué no vendés más» en cada landing. Salen de los datos con fuente de
 * src/data/investigacion/*.json: «d» es el índice del dolor del que salen (y del que se toma la fuente).
 */
export interface Cifra { n: string; t: string; d: number }
export const CIFRAS: Record<string, Cifra[]> = {
  inmobiliarias: [
    { n: '2 días', t: 'esperó la mitad de los interesados para recibir respuesta (Lima, 2025)', d: 0 },
    { n: '2 de 10', t: 'recibieron algún seguimiento después del primer contacto', d: 0 },
    { n: '33 %', t: 'abandonó la compra por no entender cómo financiarla', d: 4 },
  ],
  dentistas: [
    { n: '12-19 %', t: 'de las citas en clínicas privadas no se atienden', d: 1 },
    { n: '51 %', t: 'de la población fue al dentista en el último año', d: 2 },
    { n: '84 %', t: 'de los pacientes revisa reseñas antes de elegir especialista', d: 4 },
  ],
  'clinicas-capilares': [
    { n: '76 %', t: 'de los españoles tuvo caída de pelo alguna vez', d: 2 },
    { n: '30 %', t: 'de ellos llegó a consultar a un profesional', d: 2 },
    { n: '34 %', t: 'siguió su tratamiento todo el tiempo recomendado', d: 1 },
  ],
  'clinicas-esteticas': [
    { n: '44 %', t: 'no sabe que estos tratamientos los tiene que hacer un médico', d: 0 },
    { n: '12-19 %', t: 'de las citas en clínicas privadas no se atienden', d: 2 },
    { n: '84 %', t: 'de los pacientes revisa reseñas antes de elegir especialista', d: 3 },
  ],
  academias: [
    { n: '−13 %', t: 'cayeron las búsquedas de formación en Google', d: 0 },
    { n: '67 %', t: 'de los centros no usa WhatsApp para contestar', d: 1 },
    { n: '24 %', t: 'tiene un seguimiento planificado de los interesados', d: 1 },
  ],
  despachos: [
    { n: '62 %', t: 'pide recomendación a amigos o familia para elegir abogado', d: 0 },
    { n: '67 %', t: 'de los despachos no contestó los correos (prueba en EE. UU., 2024)', d: 1 },
    { n: '48 %', t: 'no atendió ni devolvió las llamadas', d: 1 },
  ],
};
