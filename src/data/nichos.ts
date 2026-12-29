/**
 * Landings por nicho (29-dic, Philippe: «una landing por nicho», «mucho más clara y fácil de entender
 * para pymes», «creamos el contenido, armamos la web, subimos anuncios, analizamos las ventas»).
 *
 * Todas salen de la misma plantilla (components/pymes/LandingNicho.astro). Los ejemplos son tareas
 * concretas que hacemos, no resultados: no hay cifras ni casos inventados.
 * Ojo con clínicas capilares: nada de ningún cliente de otra empresa (ni nombres ni datos).
 */
export interface Tarea {
  titulo: string;
  texto: string;
  ejemplo: string;
}

export interface Nicho {
  slug: string;
  nombre: string;
  corto: string;
  titulo: string;
  entradilla: string;
  foto: string;
  alt: string;
  foto2: string;
  alt2: string;
  dolores: string[];
  tareas: Tarea[];
  seoTitulo: string;
  seoDescripcion: string;
}

export const NICHOS: Nicho[] = [
  {
    slug: 'inmobiliarias',
    nombre: 'Inmobiliarias y promotoras',
    corto: 'Inmobiliarias',
    titulo: 'Más compradores para tus propiedades y promociones',
    entradilla:
      'Te traemos interesados que de verdad quieren comprar, les contestamos al momento y los seguimos hasta la visita. Vos te ocupás de enseñar y cerrar.',
    foto: '/nichos/inmobiliarias.jpg',
    alt: 'Llaves puestas en la puerta de una vivienda nueva',
    foto2: '/nichos/inmobiliarias-2.jpg',
    alt2: 'Fachada de un edificio de viviendas',
    dolores: [
      'Pagás portales y anuncios, y muchos contactos se enfrían porque nadie les contesta a tiempo.',
      'Llegan consultas de gente que solo está mirando o no tiene presupuesto.',
      'Tu equipo pierde horas filtrando en vez de enseñar pisos.',
      'No sabés qué portal o qué anuncio te trae las ventas.',
    ],
    tareas: [
      { titulo: 'Creamos el contenido', texto: 'Fotos, vídeos y textos de cada propiedad o promoción, listos para redes y portales.', ejemplo: 'Un vídeo corto recorriendo el piso piloto para Instagram.' },
      { titulo: 'Armamos la web', texto: 'Una página por promoción, con planos, precios y un botón para pedir visita.', ejemplo: 'La página de una promoción con formulario de visita y WhatsApp.' },
      { titulo: 'Subimos los anuncios', texto: 'Campañas en Instagram, Facebook y Google para tu zona y el comprador que buscás.', ejemplo: 'Anuncios para familias que buscan tres dormitorios cerca de tu promoción.' },
      { titulo: 'Contestamos y seguimos a cada contacto', texto: 'Cada consulta recibe respuesta en minutos por WhatsApp o email, y la seguimos hasta que agenda la visita.', ejemplo: 'Un mensaje a los pocos minutos con fotos y horarios para visitar.' },
      { titulo: 'Analizamos las ventas', texto: 'Cuántas consultas llegan, de dónde, cuántas visitan y cuántas compran.', ejemplo: 'Ver qué portal trae compradores y cuál solo trae curiosos.' },
    ],
    seoTitulo: 'Marketing para inmobiliarias y promotoras | Scale It',
    seoDescripcion: 'Te ayudamos a conseguir más compradores: contenido, web, anuncios, respuesta rápida a cada contacto y análisis de ventas para inmobiliarias y promotoras.',
  },
  {
    slug: 'dentistas',
    nombre: 'Clínicas dentales',
    corto: 'Dentistas',
    titulo: 'Más pacientes para tu clínica dental',
    entradilla:
      'Hacemos que te encuentren quienes buscan dentista, contestamos cada consulta al momento y la seguimos hasta que reserva. Vos te ocupás de atender.',
    foto: '/nichos/dentistas.jpg',
    alt: 'Dentista atendiendo a un paciente en la consulta',
    foto2: '/nichos/dentistas-2.jpg',
    alt2: 'Sillón de una consulta dental',
    dolores: [
      'Tenés huecos en la agenda que no se llenan.',
      'Piden presupuesto de ortodoncia o implantes y no vuelven.',
      'Recepción no da abasto entre llamadas y WhatsApp.',
      'No sabés qué te trae a los pacientes nuevos.',
    ],
    tareas: [
      { titulo: 'Creamos el contenido', texto: 'Vídeos y publicaciones que explican tus tratamientos en palabras simples.', ejemplo: 'Un vídeo de un minuto sobre cómo es una ortodoncia invisible.' },
      { titulo: 'Armamos la web', texto: 'Una página por tratamiento, con precio orientativo y cita online.', ejemplo: 'La página de implantes con preguntas frecuentes y reserva.' },
      { titulo: 'Subimos los anuncios', texto: 'Google para quien busca dentista cerca e Instagram para tratamientos estéticos.', ejemplo: 'Anuncios para quien busca un dentista de urgencia en tu barrio.' },
      { titulo: 'Contestamos y seguimos a cada contacto', texto: 'Respuesta rápida por WhatsApp y seguimiento de cada presupuesto hasta que reserva.', ejemplo: 'Un recordatorio amable a quien pidió presupuesto y no agendó.' },
      { titulo: 'Analizamos las ventas', texto: 'Qué tratamientos piden, de dónde vienen los pacientes y cuánto te cuesta cada uno.', ejemplo: 'Ver qué tratamiento deja más por cada euro de publicidad.' },
    ],
    seoTitulo: 'Marketing para clínicas dentales | Scale It',
    seoDescripcion: 'Te ayudamos a conseguir más pacientes para tu clínica dental: contenido, web, anuncios, respuesta rápida por WhatsApp y seguimiento de cada presupuesto.',
  },
  {
    slug: 'clinicas-capilares',
    nombre: 'Clínicas capilares',
    corto: 'Clínicas capilares',
    titulo: 'Más pacientes para tu clínica capilar',
    entradilla:
      'Acompañamos a quien está pensando en tratarse la caída del pelo desde la primera duda hasta la cita, con mensajes claros y en el momento justo.',
    foto: '/nichos/clinicas-capilares.jpg',
    alt: 'Hombre joven tocándose el pelo frente a una ventana',
    foto2: '/nichos/clinicas-capilares-2.jpg',
    alt2: 'Perfil de un hombre con el pelo peinado hacia atrás',
    dolores: [
      'La gente investiga durante meses antes de decidirse y se te escapa en el camino.',
      'Llegan consultas de otras ciudades o países y no sabés cómo seguirlas.',
      'Competís con clínicas que anuncian precios bajísimos.',
      'No sabés cuántas consultas terminan en tratamiento.',
    ],
    tareas: [
      { titulo: 'Creamos el contenido', texto: 'Vídeos y artículos que responden las dudas de siempre: si duele, cuánto tarda, cuánto cuesta.', ejemplo: 'Un vídeo explicando el día de la intervención paso a paso.' },
      { titulo: 'Armamos la web', texto: 'Páginas por tratamiento con diagnóstico online y reserva de valoración.', ejemplo: 'La página de injerto capilar con un formulario para enviar fotos.' },
      { titulo: 'Subimos los anuncios', texto: 'Campañas en Instagram, Facebook y Google para quien busca soluciones a la caída del pelo.', ejemplo: 'Anuncios para hombres de 30 a 50 años de tu zona.' },
      { titulo: 'Contestamos y seguimos a cada contacto', texto: 'Mensajes por WhatsApp que acompañan desde el diagnóstico hasta la cita, sin presionar.', ejemplo: 'Una secuencia que resuelve dudas durante las semanas en que la persona decide.' },
      { titulo: 'Analizamos las ventas', texto: 'Cuántas valoraciones se convierten en tratamiento y cuánto cuesta conseguir cada paciente.', ejemplo: 'Ver qué anuncio trae pacientes que se operan y cuál solo trae curiosos.' },
    ],
    seoTitulo: 'Marketing para clínicas capilares | Scale It',
    seoDescripcion: 'Te ayudamos a conseguir más pacientes para tu clínica capilar: contenido, web, anuncios y seguimiento por WhatsApp desde la primera duda hasta la cita.',
  },
  {
    slug: 'clinicas-esteticas',
    nombre: 'Clínicas de medicina estética',
    corto: 'Clínicas estéticas',
    titulo: 'Más pacientes para tu clínica estética',
    entradilla:
      'Llenamos tu agenda con pacientes que vuelven, no solo con quien busca la oferta del mes. Contenido, anuncios y seguimiento de cada consulta.',
    foto: '/nichos/clinicas-esteticas.jpg',
    alt: 'Mujer de perfil con los ojos cerrados y la mano en el pelo',
    foto2: '/nichos/clinicas-esteticas-2.jpg',
    alt2: 'Sala de tratamiento de una clínica estética con camilla, lámpara de aumento y plantas',
    dolores: [
      'Dependés de promociones para llenar la agenda.',
      'Muchos preguntan el precio por WhatsApp y nunca reservan.',
      'Tenés varias sedes y no sabés cuál funciona mejor.',
      'Las redes te consumen tiempo y no ves resultados.',
    ],
    tareas: [
      { titulo: 'Creamos el contenido', texto: 'Reels y publicaciones que explican cada tratamiento y generan confianza.', ejemplo: 'Un reel con las tres preguntas que más te hacen sobre el ácido hialurónico.' },
      { titulo: 'Armamos la web', texto: 'Una página por tratamiento y por sede, con reserva online.', ejemplo: 'La página de un tratamiento facial con precio desde y reserva.' },
      { titulo: 'Subimos los anuncios', texto: 'Instagram, Facebook y Google por sede y por tratamiento.', ejemplo: 'Anuncios para mujeres de 35 a 55 años a menos de 10 km de cada sede.' },
      { titulo: 'Contestamos y seguimos a cada contacto', texto: 'Respuesta inmediata a quien pregunta precio y seguimiento hasta que reserva.', ejemplo: 'Un mensaje con el precio, fotos y los huecos libres de esta semana.' },
      { titulo: 'Analizamos las ventas', texto: 'Qué sede, qué tratamiento y qué anuncio deja más dinero.', ejemplo: 'Ver qué pacientes vuelven y de dónde vinieron la primera vez.' },
    ],
    seoTitulo: 'Marketing para clínicas de medicina estética | Scale It',
    seoDescripcion: 'Te ayudamos a conseguir más pacientes para tu clínica estética: contenido, web, anuncios por sede y seguimiento de cada consulta por WhatsApp.',
  },
  {
    slug: 'academias',
    nombre: 'Academias y centros de formación',
    corto: 'Academias',
    titulo: 'Más alumnos para tus cursos',
    entradilla:
      'Llenamos tus convocatorias con alumnos que terminan inscribiéndose: te encuentran, les contestamos al momento y los acompañamos hasta la matrícula.',
    foto: '/nichos/academias.jpg',
    alt: 'Profesora explicando en la pizarra a un grupo de alumnos en una academia',
    foto2: '/nichos/academias-2.jpg',
    alt2: 'Alumna tomando apuntes en un cuaderno junto a su portátil',
    dolores: [
      'Las matrículas se concentran en pocas semanas y el resto del año cuesta.',
      'Muchos piden información y no se inscriben.',
      'Competís con cursos online más baratos.',
      'No sabés qué canal te trae alumnos.',
    ],
    tareas: [
      { titulo: 'Creamos el contenido', texto: 'Vídeos, testimonios y publicaciones que muestran cómo es estudiar con vos.', ejemplo: 'Un vídeo de un alumno contando qué consiguió después del curso.' },
      { titulo: 'Armamos la web', texto: 'Una página por curso con temario, fechas, precio e inscripción.', ejemplo: 'La página de la próxima convocatoria con el temario para descargar.' },
      { titulo: 'Subimos los anuncios', texto: 'Google para quien busca un curso en tu ciudad, e Instagram y Facebook para darte a conocer.', ejemplo: 'Anuncios para quien busca preparar una oposición cerca de tu academia.' },
      { titulo: 'Contestamos y seguimos a cada contacto', texto: 'Respuesta rápida a cada consulta y seguimiento por WhatsApp o teléfono hasta la matrícula.', ejemplo: 'Un mensaje a quien descargó el temario, con la fecha de inicio y las plazas libres.' },
      { titulo: 'Analizamos las ventas', texto: 'Cuántas consultas terminan en matrícula y cuánto cuesta cada alumno por canal.', ejemplo: 'Ver qué curso se llena solo y cuál necesita más empuje.' },
    ],
    seoTitulo: 'Marketing para academias y centros de formación | Scale It',
    seoDescripcion: 'Te ayudamos a conseguir más alumnos: contenido, web por curso, anuncios y seguimiento de cada consulta hasta la matrícula.',
  },
  {
    slug: 'despachos',
    nombre: 'Despachos de abogados y asesorías',
    corto: 'Despachos',
    titulo: 'Más clientes para tu despacho',
    entradilla:
      'Hacemos que te encuentre quien necesita tu servicio, filtramos las consultas y te pasamos las que valen la pena. Vos te ocupás de los casos.',
    foto: '/nichos/despachos.jpg',
    alt: 'Abogada conversando con una pareja de clientes en su despacho',
    foto2: '/nichos/despachos-2.jpg',
    alt2: 'Escritorio de una asesoría con portátil, carpetas y una taza de café',
    dolores: [
      'Dependés del boca a boca y de que te recomienden.',
      'Te llegan consultas que no son de tu especialidad.',
      'Contestar consultas gratis te quita horas.',
      'Tu web no aparece cuando alguien busca un abogado o un asesor en tu ciudad.',
    ],
    tareas: [
      { titulo: 'Creamos el contenido', texto: 'Artículos y vídeos que responden las dudas que más te hacen tus clientes.', ejemplo: 'Un artículo sobre qué hacer en los primeros días después de un despido.' },
      { titulo: 'Armamos la web', texto: 'Una página por servicio, clara y con un botón para pedir la primera consulta.', ejemplo: 'La página de herencias con las preguntas más frecuentes y el contacto.' },
      { titulo: 'Subimos los anuncios', texto: 'Google para quien busca tu servicio en tu ciudad, en el momento en que lo necesita.', ejemplo: 'Anuncios para quien busca un abogado de familia en tu provincia.' },
      { titulo: 'Contestamos y seguimos a cada contacto', texto: 'Un formulario y un mensaje que filtran el caso antes de la llamada, para que hables solo con quien encaja.', ejemplo: 'Tres preguntas por WhatsApp para saber si el caso es tuyo.' },
      { titulo: 'Analizamos las ventas', texto: 'Qué servicios piden, de dónde vienen y cuáles terminan en encargo.', ejemplo: 'Ver qué servicio trae los clientes que más facturan.' },
    ],
    seoTitulo: 'Marketing para despachos de abogados y asesorías | Scale It',
    seoDescripcion: 'Te ayudamos a conseguir más clientes para tu despacho: contenido, web por servicio, anuncios en Google y filtro de consultas antes de la llamada.',
  },
];

/** Lo que hacemos, en general, para la portada: un ejemplo de un nicho distinto en cada punto. */
export const TAREAS_GENERALES: Tarea[] = [
  { titulo: 'Creamos el contenido', texto: 'Publicaciones, vídeos y artículos que explican lo que hacés y generan confianza.', ejemplo: 'Para una clínica dental: un vídeo de un minuto sobre cómo es una ortodoncia invisible.' },
  { titulo: 'Armamos la web', texto: 'Páginas claras, una por servicio, con un botón para pedir cita, visita o presupuesto.', ejemplo: 'Para una promotora: la página de cada promoción con planos, precios y formulario de visita.' },
  { titulo: 'Subimos los anuncios', texto: 'Campañas en Google, Instagram y Facebook para la gente que de verdad te puede comprar.', ejemplo: 'Para una academia: anuncios para quien busca un curso en tu ciudad.' },
  { titulo: 'Contestamos y seguimos a cada contacto', texto: 'Respuesta en minutos por WhatsApp o email, y seguimiento hasta que reserva o compra.', ejemplo: 'Para una clínica estética: un mensaje con precio y huecos libres a quien pregunta.' },
  { titulo: 'Analizamos las ventas', texto: 'Cuántos contactos llegan, de dónde vienen y cuántos terminan comprando.', ejemplo: 'Para un despacho: ver qué servicio trae los clientes que más facturan.' },
];

export const CANALES = ['WhatsApp', 'Google', 'Instagram', 'Facebook', 'LinkedIn', 'Email', 'ChatGPT'];

export const PASOS = [
  { titulo: 'Una llamada de 30 minutos', texto: 'Nos contás tu negocio, a quién le vendés y qué te frena hoy. Te decimos qué haríamos primero.' },
  { titulo: 'En dos semanas está funcionando', texto: 'Armamos lo que haga falta (contenido, web, anuncios, respuestas) y lo ponemos en marcha.' },
  { titulo: 'Cada semana, resultados y mejoras', texto: 'Te contamos cuántos contactos llegaron y cuántos compraron, y ajustamos lo que no funciona.' },
];
