---
title: "Skill para elegir palabras clave en Google Ads B2B con concordancias"
description: "Cómo elegir palabras clave en Google Ads para B2B: una skill que arma el mapa de keywords por campaña con concordancia, intención y prioridad de puja."
nombre: "Plan de keywords y concordancias para B2B"
tema: google-ads
pubDate: 2026-12-13
necesita:
  - "Listado de servicios con una línea de qué incluye cada uno"
  - "La landing de cada servicio"
  - "Export del Planificador de palabras clave"
  - "País, idioma y presupuesto mensual de Search"
  - "Qué cuenta como conversión buena"
  - "Opcional: consultas de Search Console y competidores"
entrega: "Un mapa de keywords por campaña, grupo y landing, con concordancia recomendada, volumen del export, intención, prioridad de puja, huecos de landing, descartes y negativas iniciales."
herramientas: ["Planificador de palabras clave", "Google Ads", "Search Console", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué concordancia conviene usar en Google Ads para B2B?"
    r: "Depende de cada keyword, no de la cuenta. La skill pone exacta en las búsquedas de contratación más valiosas, frase en los núcleos de servicio con variantes útiles y solo recomienda amplia si la cuenta ya registra conversiones fiables, hay negativas desde el inicio y la landing es específica."
  - p: "¿Descarto las keywords con poco volumen en el Planificador?"
    r: "No por eso. En B2B muchas búsquedas que acaban en venta tienen volumen bajo o salen como rango. La skill descarta por intención, y el volumen solo pesa a la hora de repartir el presupuesto."
  - p: "¿Qué pasa si no tengo una landing para cada servicio?"
    r: "El mapa se hace igual, pero esas keywords quedan marcadas como hueco de landing con lo que debería contener la página. Mandar una búsqueda de contratación a la home suele salir caro."
  - p: "¿Sirve para una cuenta que ya lleva tiempo funcionando?"
    r: "Sirve para añadir servicios o ampliar campañas. Si lo que necesitas es reordenar una cuenta con historial, la skill de reestructura de cuenta está pensada para eso."
---

Para elegir palabras clave en Google Ads en B2B, primero se descarta lo que nunca va a comprar y después se decide, keyword a keyword, intención, landing, concordancia y prioridad. Esta skill hace ese trabajo con tu listado de servicios, sus páginas de destino y un export del Planificador de palabras clave, y te devuelve el mapa de la cuenta listo para subir.

Compensa cuando vas a lanzar Search por primera vez, cuando añades un servicio nuevo o cuando tienes un export de cientos de keywords y no sabes cuáles meter ni cómo.

## Para qué sirve

El Planificador devuelve muchas ideas y casi todas parecen relevantes. El problema empieza ahí: se ordena por volumen, se meten las cien primeras en concordancia amplia en un solo grupo y todo apunta a la home. A las pocas semanas el presupuesto se ha ido en búsquedas de empleo, cursos, particulares y gente que quería saber qué es algo.

Hecho a mano suelen fallar tres cosas. Se descarta por volumen en lugar de por intención, y se pierden justo las búsquedas de nicho que traen clientes. Se elige concordancia para toda la cuenta en lugar de por keyword. Y nadie comprueba si existe una página que responda cada búsqueda, con lo que la relevancia y el coste se resienten. Con un prompt suelto pasa algo parecido, y además el asistente tiende a rellenar volúmenes o CPC que no están en ningún dato.

## Cómo trabaja

La skill sigue un orden pensado para que cada decisión se apoye en la anterior:

1. **Limpia el export**: normaliza variantes y mantiene las keywords de volumen bajo, porque en B2B el volumen no decide.
2. **Descarta lo que no compra**: empleo, formación, particulares, descargas gratuitas y servicios que no vendes, cada uno con su motivo. Marca y competidores van a un bloque aparte.
3. **Clasifica la intención**: contratación, solución, comparación o informacional, con una puntuación de 1 a 3 según lo cerca que esté de la compra.
4. **Asigna servicio, grupo y landing**: un grupo por tema que comparta anuncio, una landing que responda la búsqueda, ninguna keyword repetida entre grupos. Si no hay página, lo marca como hueco.
5. **Elige concordancia** por keyword, con condiciones claras para usar amplia.
6. **Pone prioridad de puja** (A, B, C o no pujar ahora) y comprueba con los rangos del export si el presupuesto alcanza para las prioritarias.
7. **Cruza con Search Console**, si lo tienes, para añadir consultas comerciales que el Planificador no muestra.
8. **Deja las negativas iniciales**, comprobando que no bloquean keywords del propio mapa.

El orden importa: si eliges concordancia antes de descartar y asignar landing, acabas abriendo la puerta en amplia a búsquedas que no tienen dónde aterrizar. Esas negativas iniciales son solo el punto de partida; la limpieza periódica una vez lanzada la campaña la cubre la [skill de limpieza de términos de búsqueda B2B](/skills/limpieza-terminos-busqueda-b2b).

## Un ejemplo

```text
Usa la skill de plan de keywords y concordancias para B2B.

Vendemos tres servicios a empresas industriales en España:
mantenimiento predictivo, auditoría energética y formación
en seguridad (esta última no la queremos anunciar).
Landings: te paso las URLs de las dos primeras.
Adjunto el export del Planificador con unas 400 keywords.
Presupuesto de Search: unos 3.000 euros al mes.
Conversión buena: solicitud de presupuesto. La cuenta es
nueva y todavía no tiene conversiones registradas.
```

Con un mensaje así, la skill devolvería un resumen con las campañas propuestas y cuántas keywords quedan en cada prioridad, la tabla completa del mapa, los descartes agrupados por motivo y las negativas iniciales. Como la cuenta no tiene conversiones registradas, explicaría por qué no recomienda concordancia amplia y qué tendría que cambiar para planteársela. Si alguna búsqueda con demanda no tiene página, aparecería en huecos de landing con lo que debería contener.

## Cuándo no usarla

Si tu cuenta ya lleva meses en marcha y el problema es que está mal organizada, no te hace falta un mapa desde cero: te conviene la [skill de reestructura de cuenta de Google Ads](/skills/reestructura-cuenta-google-ads), que parte del historial. Tampoco decide la estrategia de puja ni el CPA objetivo, ni escribe los anuncios.

Y si el presupuesto es muy corto, ningún mapa de keywords lo compensa: antes de elegir palabras conviene saber [cuánto presupuesto hace falta para que paid funcione en B2B](/blog/presupuesto-minimo-paid-b2b). Por último, si casi todo lo que sale del Planificador para un servicio es informacional, la skill te lo dirá: puede que ese servicio no tenga demanda en buscadores y que Search no sea el canal.
