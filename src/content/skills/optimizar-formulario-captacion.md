---
title: "Reducir el abandono de un formulario: la skill campo a campo"
description: "Cómo reducir el abandono de un formulario web de captación: una skill que revisa campo a campo y reescribe etiquetas, errores, botón y lógica condicional."
nombre: "Optimización de formulario de captación"
tema: cro
pubDate: 2026-12-02
necesita:
  - "El formulario: HTML pegado, captura o lista de campos en orden"
  - "Para qué sirve cada campo y quién lo mira"
  - "Qué pasa después del envío: quién contacta y en cuánto"
  - "Visitas y envíos al mes, aunque sea aproximado"
  - "Datos de abandono o error por campo, si los tienes"
entrega: "El formulario rediseñado campo a campo, con el veredicto de cada uno, el orden nuevo, las etiquetas, los textos de error, el botón y el microcopy, la lógica condicional, qué se pregunta después del envío y el impacto en el CRM."
herramientas: ["HTML o captura del formulario", "Datos de abandono por campo", "CRM", "GA4"]
preguntas:
  - p: "¿Cuántos campos debe tener un formulario de captación?"
    r: "No hay un número bueno para todos. La skill decide campo a campo con una sola pregunta: quién mira ese dato y qué decide con él antes de la primera conversación. Si nadie lo usa, el campo sobra o se pide después del envío."
  - p: "¿Sirve si no tengo datos de abandono por campo?"
    r: "Sí. Sin datos decide por criterio, marca que la prioridad es una hipótesis y cierra con el plan de medición que falta: inicios, errores por campo y último campo tocado antes de abandonar."
  - p: "¿Quitar campos no me traerá leads de peor calidad?"
    r: "Puede pasar, y por eso lo primero que fija la skill es para qué existe el formulario. Si al equipo comercial le falta volumen, el formulario deja pasar; si está saturado, filtra. La comparación final es por oportunidades, no por leads."
  - p: "¿Me dice qué exige la normativa de protección de datos?"
    r: "No. Revisa que las casillas estén separadas, sin marcar por defecto y con enlace a la política de privacidad, pero no redacta textos legales ni afirma qué obliga la ley. Eso lo valida quien lleve el tema en tu empresa."
---

Esta skill coge un formulario de captación, pegado como HTML, descrito en una lista o enviado en capturas, y lo devuelve rediseñado campo a campo: qué quitar, qué fusionar, qué mostrar solo cuando hace falta y qué preguntar después del envío. Con los textos escritos, no con consejos.

Compensa cuando mucha gente llega al formulario y poca lo termina, cuando el equipo comercial se queja de la calidad de lo que entra, o cuando el formulario lleva años creciendo porque cada departamento añadió su campo y nadie ha quitado ninguno.

## Para qué sirve

El abandono de un formulario casi nunca se explica por el diseño. Se explica por campos que nadie mira. Alguien pidió el número de empleados en 2023 para un informe que ya no se hace, el CRM dejó obligatorio un desplegable de sector con treinta opciones, y marketing añadió "¿cómo nos has conocido?" porque la atribución no funciona. El visitante paga el coste de todo eso, y el que más encaja con lo que vendes es, además, el que menos tiempo tiene.

Hecho a mano, la conversación acaba en empate: cada uno defiende su campo y nadie tiene un criterio para decidir. Con un prompt suelto sale la respuesta de siempre, pide menos campos, sin tocar las etiquetas reales, sin mirar si al quitar el país se rompe la asignación comercial y sin reescribir el error que hace que la gente con un teléfono con prefijo no pueda enviar.

Lo que cambia aquí es que cada campo necesita un dueño y una decisión asociada. Y que el resultado incluye el texto: etiqueta, ayuda, error y botón. Si lo que quieres revisar es la página entera y no solo el formulario, el trabajo previo es la [auditoría de landing B2B](/skills/auditoria-landing-b2b).

## Cómo trabaja

Primero fija para qué existe el formulario, porque la dirección del recorte depende de eso: dejar pasar si falta volumen, filtrar si sobra. Después inventaría todos los campos en su orden actual, incluyendo lo que no es un campo pero frena: casillas, captcha, textos legales.

Luego pone precio a cada uno. No cuesta lo mismo escribir un nombre que buscar una cifra de facturación o elegir en una lista de treinta opciones. Con ese precio encima de la mesa, da un veredicto por campo: se queda, se deduce del email o del dominio, se fusiona con otro, se condiciona a una rama, o se mueve a la página de gracias, al email o a la llamada.

Después reordena de barato a caro y decide si conviene partir en dos pasos, que ayuda con formularios largos y estorba con los cortos. Y entonces escribe: etiquetas en el idioma del que rellena, una línea que justifique el campo intrusivo, errores junto al campo que digan cómo arreglarlo, y un botón que diga lo que pasa al pulsarlo.

Cierra por donde casi nadie mira: qué campos dejan de llegar al CRM, qué reglas de asignación o puntuación se rompen y de dónde sale ese dato a partir de ahora. Ese orden importa, porque un formulario más corto que deja ciego al equipo comercial no es una mejora.

## Un ejemplo

```text
Usa la skill de optimización de formulario de captación.

Te pego el HTML de nuestro formulario de "solicitar demo". Son
11 campos: nombre, apellidos, email, teléfono, empresa, web,
cargo, número de empleados, sector, presupuesto anual y
"cuéntanos tu caso". Todos obligatorios menos el último.

Vendemos software de gestión documental a asesorías de 10 a 100
personas. Decide el socio o el responsable de operaciones.

Al enviar, el lead entra en el CRM y un comercial llama en 48h.
El sector se usa para asignar comercial. El presupuesto no sé
quién lo mira.

Unas 900 visitas al mes a la página y 14 envíos. Al equipo
comercial le falta volumen, no le sobra.
```

Lo que devuelve es el veredicto en cuatro líneas, la tabla campo a campo con el motivo y el riesgo de cada decisión, el formulario final en su orden nuevo con las etiquetas escritas, los mensajes de error uno a uno, el botón y la línea de debajo, qué se pregunta después del envío, el aviso de qué pasa con la asignación por sector si ese campo desaparece, y el plan de medición que falta.

## Cuándo no usarla

No arregla un problema de tráfico ni de oferta. Si quien llega no es tu comprador, el formulario perfecto no lo convierte, y el trabajo está antes, en la segmentación.

Tampoco sustituye a medir. Si no sabes cuánta gente empieza el formulario y en qué campo se cae, el orden de los cambios es una hipótesis razonada: conviene montar primero un [plan de medición en GA4](/skills/plan-medicion-ga4-b2b).

No sirve para formularios nativos de las plataformas de anuncios, donde los campos y los textos vienen limitados por la herramienta: para eso, mira cómo [optimizar los Lead Gen Forms de LinkedIn](/blog/optimizar-lead-gen-forms-linkedin).

Y no da porcentajes. Dice qué fricción quita cada cambio, no cuánto va a subir la conversión.
