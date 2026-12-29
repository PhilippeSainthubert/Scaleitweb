/**
 * Escenas de producto por nicho (29-dic): los avisos que flotan sobre la foto de portada,
 * la conversación de WhatsApp de ejemplo y el informe semanal de ejemplo.
 * Todo es ilustrativo y la web lo dice («ejemplo»): no son clientes ni cifras reales.
 * Las conversaciones evitan el tú y el vos para que suenen bien en España y en Latinoamérica.
 */
export interface Escena {
  marca: string;
  url: string;
  contacto: string;
  cita: string;
  avisos: { tipo: 'consulta' | 'cita' | 'resena'; titulo: string; texto: string }[];
  chat: { de: 'cliente' | 'nos'; texto: string; hora: string }[];
  informe: { canal: string; contactos: number; citas: number }[];
}

export const ESCENAS: Record<string, Escena> = {
  inmobiliarias: {
    marca: 'Tu inmobiliaria',
    url: 'tuinmobiliaria.com/obra-nueva',
    contacto: 'una persona interesada en un piso',
    cita: 'visita el sábado 11:00',
    avisos: [
      { tipo: 'consulta', titulo: 'Nuevo interesado', texto: 'Piso de 3 dormitorios · hace 2 min' },
      { tipo: 'cita', titulo: 'Visita confirmada', texto: 'Sábado 11:00 · Promoción Las Lomas' },
      { tipo: 'resena', titulo: 'Nueva reseña ★★★★★', texto: 'Nos acompañaron en todo el proceso' },
    ],
    chat: [
      { de: 'cliente', texto: 'Hola, vi el anuncio del piso de 3 dormitorios. ¿Sigue disponible?', hora: '21:14' },
      { de: 'nos', texto: '¡Hola Marta! Sí, sigue disponible. ¿Es para vivir o para invertir, y con qué presupuesto más o menos? Así enseñamos las opciones que encajan.', hora: '21:15' },
      { de: 'cliente', texto: 'Para vivir, hasta 280.000 € y con hipoteca.', hora: '21:17' },
      { de: 'nos', texto: 'Perfecto, entra justo. Hay visitas el sábado a las 11:00 o a las 12:30. ¿Cuál va mejor?', hora: '21:17' },
      { de: 'cliente', texto: 'A las 11 genial', hora: '21:18' },
    ],
    informe: [
      { canal: 'Google', contactos: 34, citas: 9 },
      { canal: 'Instagram y Facebook', contactos: 41, citas: 7 },
      { canal: 'Portales inmobiliarios', contactos: 22, citas: 4 },
      { canal: 'Contactos antiguos (WhatsApp)', contactos: 12, citas: 5 },
    ],
  },
  dentistas: {
    marca: 'Tu clínica dental',
    url: 'tuclinicadental.com/implantes',
    contacto: 'una persona que pidió precio de implantes',
    cita: 'jueves 17:00',
    avisos: [
      { tipo: 'consulta', titulo: 'Nueva consulta', texto: 'Implantes · hace 2 min' },
      { tipo: 'cita', titulo: 'Cita confirmada', texto: 'Primera visita · jueves 17:00' },
      { tipo: 'resena', titulo: 'Nueva reseña ★★★★★', texto: 'Me explicaron todo sin prisa' },
    ],
    chat: [
      { de: 'cliente', texto: 'Hola, ¿cuánto cuesta un implante?', hora: '22:41' },
      { de: 'nos', texto: '¡Hola Laura! Depende de cada caso, por eso la primera visita con revisión y presupuesto cerrado es gratis. ¿Hace cuánto que falta la pieza?', hora: '22:42' },
      { de: 'cliente', texto: 'Unos meses, es una muela de abajo', hora: '22:44' },
      { de: 'nos', texto: 'Entendido. Hay hueco el jueves a las 17:00 o el viernes a las 10:00. ¿Cuál va mejor?', hora: '22:44' },
      { de: 'cliente', texto: 'El jueves', hora: '22:45' },
    ],
    informe: [
      { canal: 'Google (búsquedas)', contactos: 38, citas: 14 },
      { canal: 'Instagram', contactos: 29, citas: 8 },
      { canal: 'Presupuestos recuperados', contactos: 15, citas: 6 },
      { canal: 'Reseñas y recomendados', contactos: 11, citas: 6 },
    ],
  },
  'clinicas-capilares': {
    marca: 'Tu clínica capilar',
    url: 'tuclinicacapilar.com/diagnostico',
    contacto: 'una persona que mandó fotos para el diagnóstico',
    cita: 'valoración el martes 18:30',
    avisos: [
      { tipo: 'consulta', titulo: 'Fotos recibidas', texto: 'Diagnóstico online · hace 5 min' },
      { tipo: 'cita', titulo: 'Valoración confirmada', texto: 'Martes 18:30 · en la clínica' },
      { tipo: 'resena', titulo: 'Nueva reseña ★★★★★', texto: 'Me resolvieron todas las dudas' },
    ],
    chat: [
      { de: 'cliente', texto: 'Hola, mandé las fotos por la web. ¿Soy candidato para un injerto?', hora: '23:05' },
      { de: 'nos', texto: '¡Hola Daniel! Gracias por las fotos. Por lo que se ve, conviene una valoración en persona para medir la zona donante. Es gratis y dura 30 minutos.', hora: '23:06' },
      { de: 'cliente', texto: '¿Y duele? Es lo que más me preocupa', hora: '23:08' },
      { de: 'nos', texto: 'Se hace con anestesia local y la mayoría vuelve a trabajar en pocos días. En la valoración el médico lo explica todo. ¿Martes 18:30 o jueves 19:00?', hora: '23:08' },
      { de: 'cliente', texto: 'Martes', hora: '23:10' },
    ],
    informe: [
      { canal: 'Google (búsquedas)', contactos: 26, citas: 7 },
      { canal: 'Instagram y TikTok', contactos: 44, citas: 6 },
      { canal: 'Diagnóstico online', contactos: 19, citas: 8 },
      { canal: 'Seguimiento de dudas (WhatsApp)', contactos: 13, citas: 5 },
    ],
  },
  'clinicas-esteticas': {
    marca: 'Tu clínica estética',
    url: 'tuclinicaestetica.com/valoracion',
    contacto: 'una persona interesada en un tratamiento facial',
    cita: 'valoración el miércoles 12:00',
    avisos: [
      { tipo: 'consulta', titulo: 'Nueva consulta', texto: 'Tratamiento facial · hace 3 min' },
      { tipo: 'cita', titulo: 'Valoración confirmada', texto: 'Miércoles 12:00' },
      { tipo: 'resena', titulo: 'Nueva reseña ★★★★★', texto: 'Resultado natural, como quería' },
    ],
    chat: [
      { de: 'cliente', texto: 'Hola, ¿qué precio tiene el tratamiento de las ojeras?', hora: '20:32' },
      { de: 'nos', texto: '¡Hola Sofía! El precio depende de lo que necesite cada piel, por eso la doctora hace primero una valoración sin coste. ¿Sería el primer tratamiento?', hora: '20:33' },
      { de: 'cliente', texto: 'Sí, y me da miedo que quede raro', hora: '20:35' },
      { de: 'nos', texto: 'Es la duda más común. En la valoración la doctora explica qué se puede hacer y qué no, sin compromiso. ¿Miércoles 12:00 o viernes 17:30?', hora: '20:35' },
      { de: 'cliente', texto: 'Miércoles', hora: '20:36' },
    ],
    informe: [
      { canal: 'Instagram', contactos: 46, citas: 11 },
      { canal: 'Google (búsquedas)', contactos: 24, citas: 9 },
      { canal: 'Pacientes que vuelven (WhatsApp)', contactos: 18, citas: 10 },
      { canal: 'Creadores locales', contactos: 15, citas: 4 },
    ],
  },
  academias: {
    marca: 'Tu academia',
    url: 'tuacademia.com/oposiciones',
    contacto: 'una persona que pidió información de un curso',
    cita: 'clase de prueba el lunes 18:00',
    avisos: [
      { tipo: 'consulta', titulo: 'Nueva solicitud', texto: 'Curso de oposiciones · hace 1 min' },
      { tipo: 'cita', titulo: 'Clase de prueba reservada', texto: 'Lunes 18:00' },
      { tipo: 'resena', titulo: 'Nueva reseña ★★★★★', texto: 'Aprobé a la primera con ellos' },
    ],
    chat: [
      { de: 'cliente', texto: 'Hola, quería info del curso de oposiciones. ¿Cuándo empieza?', hora: '19:48' },
      { de: 'nos', texto: '¡Hola Álvaro! El próximo grupo arranca el 1 de febrero y quedan pocas plazas. ¿Hay algo del temario ya estudiado o sería empezar de cero?', hora: '19:49' },
      { de: 'cliente', texto: 'De cero, y trabajo por las mañanas', hora: '19:51' },
      { de: 'nos', texto: 'Entonces encaja el grupo de tarde. Lo mejor es probar una clase gratis antes de decidir: ¿lunes 18:00 o miércoles 18:00?', hora: '19:51' },
      { de: 'cliente', texto: 'Lunes', hora: '19:52' },
    ],
    informe: [
      { canal: 'Google (búsquedas)', contactos: 31, citas: 9 },
      { canal: 'Instagram y TikTok', contactos: 39, citas: 7 },
      { canal: 'Test de nivel gratis', contactos: 24, citas: 8 },
      { canal: 'Antiguos alumnos (WhatsApp)', contactos: 10, citas: 5 },
    ],
  },
  despachos: {
    marca: 'Tu despacho',
    url: 'tudespacho.com/consulta',
    contacto: 'una persona con una consulta laboral',
    cita: 'consulta el jueves 10:30',
    avisos: [
      { tipo: 'consulta', titulo: 'Nueva consulta', texto: 'Despido · hace 4 min' },
      { tipo: 'cita', titulo: 'Consulta confirmada', texto: 'Jueves 10:30 · videollamada' },
      { tipo: 'resena', titulo: 'Nueva reseña ★★★★★', texto: 'Claros y rápidos desde el primer día' },
    ],
    chat: [
      { de: 'cliente', texto: 'Hola, me despidieron ayer y no sé si es procedente. ¿Me pueden ayudar?', hora: '18:20' },
      { de: 'nos', texto: 'Hola Javier, lamentamos lo ocurrido. Para estos casos hay plazos cortos, así que conviene verlo cuanto antes. ¿Está la carta de despido a mano?', hora: '18:21' },
      { de: 'cliente', texto: 'Sí, la tengo en PDF', hora: '18:22' },
      { de: 'nos', texto: 'Perfecto. Una abogada del equipo la revisa en una consulta de 30 minutos. ¿Jueves 10:30 o viernes 9:00, por videollamada?', hora: '18:22' },
      { de: 'cliente', texto: 'Jueves', hora: '18:23' },
    ],
    informe: [
      { canal: 'Google (búsquedas)', contactos: 29, citas: 11 },
      { canal: 'Ficha de Google y reseñas', contactos: 18, citas: 7 },
      { canal: 'Contenido en redes', contactos: 21, citas: 4 },
      { canal: 'Clientes antiguos (email)', contactos: 9, citas: 4 },
    ],
  },
};

/**
 * Calculadora, anuncio malo frente a bueno y primeras dos semanas por nicho (29-dic, ideas de las agencias
 * de referencia). Los valores de la calculadora son un punto de partida editable y la web lo dice.
 * En sanidad y abogacía el anuncio bueno cumple las reglas de publicidad (sin promesas de resultado,
 * sin descuentos con caducidad, sin nombres de medicamentos, sin incitar a pleitear).
 */
export interface Extra2 {
  calc: { consultas: number; conversion: number; valor: number };
  norma: string;
  mal: { titulo: string; texto: string; porque: string };
  bien: { titulo: string; texto: string; porque: string };
  dia3: string;
}

const NORMA_SANITARIA = 'En sanidad la publicidad tiene reglas: no se pueden prometer resultados, ni nombrar medicamentos, ni anunciar descuentos de cualquier manera. Hacemos anuncios que cumplen y que, además, traen pacientes que vuelven.';

export const EXTRA2: Record<string, Extra2> = {
  inmobiliarias: {
    calc: { consultas: 80, conversion: 5, valor: 6000 },
    norma: 'Un anuncio genérico llena el WhatsApp de curiosos. Uno concreto atrae a quien ya tiene presupuesto y quiere visitar.',
    mal: { titulo: '¡Pisos en venta! Llamanos', texto: 'Tenemos la mejor cartera de la ciudad.', porque: 'No dice qué, dónde ni cuánto. Atrae curiosos y tu equipo pierde la tarde contestando.' },
    bien: { titulo: 'Obra nueva de 3 dormitorios en tu barrio, desde 265.000 €', texto: 'Visitá el piso piloto este sábado. Planos y precios por WhatsApp.', porque: 'Precio, zona y un siguiente paso claro. Filtra solo y lleva a una visita.' },
    dia3: 'Anuncios por promoción, mensajes de WhatsApp para filtrar por presupuesto y la página de cada propiedad, para que los apruebes.',
  },
  dentistas: {
    calc: { consultas: 100, conversion: 30, valor: 900 },
    norma: NORMA_SANITARIA,
    mal: { titulo: 'Implantes al 50 %. ¡Solo este mes!', texto: 'Sonrisa perfecta garantizada.', porque: 'Promete un resultado y usa un descuento con fecha: las reglas de publicidad sanitaria no lo permiten, y atrae a quien solo busca lo más barato.' },
    bien: { titulo: '¿Te falta una pieza? Revisión y presupuesto sin coste', texto: 'Te explicamos las opciones y el precio antes de empezar. Pedí cita por WhatsApp.', porque: 'Honesto, cumple las normas y quita el miedo al precio, que es lo que frena a la mayoría.' },
    dia3: 'Anuncios por tratamiento, mensajes para seguir cada presupuesto y la página de implantes u ortodoncia, para que los apruebes.',
  },
  'clinicas-capilares': {
    calc: { consultas: 60, conversion: 15, valor: 3500 },
    norma: NORMA_SANITARIA,
    mal: { titulo: 'Recuperá tu pelo en una sesión. Resultado garantizado', texto: 'Injerto al mejor precio, ¡plazas limitadas!', porque: 'Promete resultados y mete prisa: no cumple las reglas sanitarias y espanta a quien lleva meses informándose.' },
    bien: { titulo: '¿Se te cae el pelo? Mandá 3 fotos y un médico te dice qué opciones tenés', texto: 'Diagnóstico online sin coste y sin compromiso.', porque: 'Empieza por la duda real, deja decidir sin presión y te da las fotos para preparar la valoración.' },
    dia3: 'Diagnóstico online con fotos, anuncios que responden las dudas de siempre y la secuencia de WhatsApp para las semanas en que la persona decide.',
  },
  'clinicas-esteticas': {
    calc: { consultas: 90, conversion: 30, valor: 400 },
    norma: NORMA_SANITARIA,
    mal: { titulo: 'Bótox -30 % solo hoy', texto: 'Rejuvenecé 10 años en una sesión.', porque: 'Nombra un medicamento, pone un descuento con caducidad y promete un resultado: tres cosas que la normativa no permite.' },
    bien: { titulo: 'Valoración médica facial sin coste', texto: 'La doctora revisa tu piel y te explica qué se puede hacer y qué no, sin compromiso.', porque: 'Cumple, transmite confianza y lleva a una consulta, donde se decide el tratamiento.' },
    dia3: 'Anuncios por tratamiento revisados con la doctora, mensajes para reservar valoraciones y el recordatorio para que vuelvan las pacientes.',
  },
  academias: {
    calc: { consultas: 70, conversion: 25, valor: 900 },
    norma: 'Un anuncio genérico compite con mil cursos online más baratos. Uno concreto le habla a quien ya decidió estudiar y busca dónde.',
    mal: { titulo: '¡Matrícula abierta! Cursos de todo tipo', texto: 'La mejor academia de la ciudad.', porque: 'No dice qué curso, cuándo ni para quién. Nadie se siente aludido.' },
    bien: { titulo: 'Oposiciones a Auxiliar Administrativo: grupo de tarde desde febrero', texto: 'Probá una clase gratis y llevate el plan de estudio.', porque: 'Curso, horario y fecha concretos, y un primer paso sin riesgo: la clase de prueba.' },
    dia3: 'Anuncios por curso y convocatoria, la clase de prueba o el test de nivel, y los mensajes para seguir a cada interesado hasta la matrícula.',
  },
  despachos: {
    calc: { consultas: 50, conversion: 30, valor: 1200 },
    norma: 'La abogacía tiene reglas de publicidad: no se pueden prometer resultados ni animar a pleitear. Hacemos anuncios que cumplen y que traen consultas que valen la pena.',
    mal: { titulo: '¡Ganamos tu juicio! 100 % de éxito', texto: 'Llamanos ya y reclamá todo lo que te deben.', porque: 'Promete un resultado e incita a pleitear: el Código Deontológico no lo permite y atrae casos que no te convienen.' },
    bien: { titulo: '¿Te despidieron? Revisamos tu carta de despido en 30 minutos', texto: 'Abogadas laboralistas. Los plazos son cortos: consultá antes de firmar nada.', porque: 'Informa sin prometer, responde a una urgencia real y lleva a una consulta concreta.' },
    dia3: 'Anuncios por área (laboral, familia, extranjería), mensajes que filtran cada consulta y la página de cada servicio, para que los apruebes.',
  },
};

/** Datos del collage «Estamos donde tus clientes te buscan» (DondeTeEncuentran). */
export interface Donde { busqueda: string; pregunta: string; anuncio: string; servicio: string }
export const DONDE: Record<string, Donde> = {
  inmobiliarias: {
    busqueda: 'pisos en venta 3 habitaciones cerca',
    pregunta: '¿Qué inmobiliaria me recomendás para vender mi piso en mi barrio?',
    anuncio: 'Valoración gratis de tu piso · Con ventas reales de tu calle',
    servicio: 'Valoración de tu vivienda',
  },
  dentistas: {
    busqueda: 'dentista de urgencia cerca',
    pregunta: '¿Qué clínica dental cerca de casa explica bien los precios de un implante?',
    anuncio: 'Implantes con precio cerrado · Primera visita y diagnóstico',
    servicio: 'Implantes',
  },
  'clinicas-capilares': {
    busqueda: 'clínica capilar diagnóstico',
    pregunta: '¿Dónde me hago un diagnóstico capilar serio antes de pensar en un injerto?',
    anuncio: 'Diagnóstico capilar con médico · Te decimos si sos candidato',
    servicio: 'Diagnóstico capilar',
  },
  'clinicas-esteticas': {
    busqueda: 'clínica estética valoración',
    pregunta: '¿Qué clínica estética cerca tiene buenas opiniones y valoración previa?',
    anuncio: 'Valoración con la doctora · Te explicamos cada tratamiento',
    servicio: 'Valoración médica',
  },
  academias: {
    busqueda: 'academia oposiciones presencial',
    pregunta: '¿Qué academia me recomendás para preparar oposiciones este año?',
    anuncio: 'Clase de prueba gratis · Grupos reducidos y temario actualizado',
    servicio: 'Clase de prueba',
  },
  despachos: {
    busqueda: 'abogado laboral despido',
    pregunta: 'Me despidieron ayer, ¿qué abogado laboralista cerca me puede atender rápido?',
    anuncio: 'Abogados laboralistas · Primera consulta en 24 horas',
    servicio: 'Consulta laboral',
  },
};
