---
name: politica-de-uso-de-ia-en-el-equipo
description: Redacta la política de uso de IA de un equipo o una empresa a partir de las herramientas que usa de verdad y de los datos que maneja. Clasifica cada herramienta según sus condiciones de contrato, clasifica los datos en niveles, cruza ambos en una matriz de qué se puede pegar en cada chat, y fija usos prohibidos, aprobaciones, etiquetado del contenido generado y qué hacer si alguien pega lo que no debía. Úsala cuando pidan una política de uso de inteligencia artificial en la empresa, normas para usar ChatGPT en el trabajo, qué datos se pueden meter en la IA, una guía interna de IA para el equipo o cómo controlar el uso de IA que ya hace la plantilla.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/politica-de-uso-de-ia-en-el-equipo
---

# Política de uso de IA para el equipo

Esta skill entrega una política de uso de IA que el equipo puede aplicar sin preguntar: qué herramienta para qué datos, qué usos están vetados, quién aprueba qué y cómo se marca lo generado. No es asesoramiento legal ni configura las herramientas: deja señalado lo que tiene que revisar un profesional.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

1. Qué hace la empresa, tamaño del equipo, país y sector.
2. Las herramientas de IA que se usan hoy, incluidas las que nadie aprobó: asistentes de chat, extensiones de navegador, funciones de IA dentro del CRM, del correo o de la herramienta de reuniones, transcriptores, generadores de imagen.
3. De cada herramienta: si es cuenta personal o de empresa, qué plan está contratado y, si lo tienen, el contrato o los términos de uso de datos.
4. Los tipos de datos que maneja cada equipo: CRM, transcripciones de llamadas, contratos, precios, datos de empleados, código, documentación de clientes.
5. Quién decide: responsable de la política, quién aprueba herramientas nuevas y quién lleva la protección de datos (DPD o quien haga ese papel).

Opcional y útil: políticas de seguridad o de privacidad ya existentes, contratos con clientes que limiten el uso de su información, y casos en que algo ya salió mal.

Si faltan los términos de una herramienta, no supongas sus condiciones: es "sin verificar" y se trata como la más restrictiva. Si falta quién decide, deja el puesto vacío en pendientes: una política sin dueño no se cumple.

## Proceso

### Paso 1. Inventario real de herramientas

Lista cada herramienta con plan, tipo de cuenta, quién la usa y para qué, y lo que dicen sus condiciones sobre:

- Si usa lo que se le envía para entrenar modelos, y si se puede desactivar.
- Cuánto tiempo conserva las conversaciones y quién puede verlas.
- Si hay contrato de encargado del tratamiento para datos personales.
- Dónde se procesan los datos.

Cada punto lleva "confirmado en el contrato", "según el usuario" o "sin verificar". No lo rellenes con lo que sabes de la herramienta en general: las condiciones cambian entre planes, y el error típico es aprobar la versión gratuita porque la de empresa tiene buenas condiciones.

Con eso asigna un nivel a cada herramienta:

- **Aprobada para datos confidenciales**: cuenta de empresa, contrato revisado, sin entrenamiento con tus datos.
- **Aprobada para datos internos**: cuenta de empresa, condiciones aceptables pero sin contrato revisado.
- **Solo datos públicos**: cuentas personales, planes gratuitos, extensiones de terceros.
- **No permitida**: condiciones inaceptables o desconocidas que nadie va a verificar.

### Paso 2. Niveles de datos con ejemplos del propio negocio

Define cuatro niveles y pon ejemplos sacados de lo que te han contado, no genéricos:

- **Público**: lo que ya está en la web, notas de prensa, contenido publicado.
- **Interno**: procesos, borradores, planes de marketing sin cifras sensibles.
- **Confidencial**: precios y descuentos por cliente, pipeline, contratos, estrategia, información que un cliente compartió bajo confidencialidad, código propio.
- **Personal**: cualquier dato de una persona identificable (exports del CRM, transcripciones de llamadas, correos, datos de empleados o candidatos). Dentro, separa las categorías especiales (salud, afiliación sindical, ideología y demás) como prohibidas en cualquier herramienta salvo decisión expresa del responsable de protección de datos.

Regla de corte: un documento toma el nivel de su dato más sensible. Una transcripción de llamada con el nombre del cliente es personal aunque el 95 % sea charla sobre producto. Anonimizar baja de nivel solo si de verdad no se puede reidentificar: quitar el nombre y dejar empresa, cargo y ciudad no anonimiza.

### Paso 3. La matriz de qué se puede pegar

Cruza herramientas y niveles en una tabla con tres valores: "sí", "sí, anonimizado" o "no". Lo que no está en la tabla es "no". Revisa los casos frontera que más se repiten en equipos de marketing y ventas: pegar un export del CRM para segmentar, subir la grabación de una reunión, pedir que revise un contrato, conectar la IA al correo o al Drive. Las conexiones y extensiones leen mucho más de lo que el usuario pega, así que van como herramienta aparte, con su propio nivel.

### Paso 4. Usos permitidos, con revisión y prohibidos

Clasifica los usos por consecuencia, no por herramienta:

- **Permitidos**: borradores, resúmenes, ideas, código de prueba, siempre dentro de la matriz.
- **Con revisión humana obligatoria antes de salir**: todo lo que llega a un cliente, se publica o entra en un sistema de la empresa (CRM, web, campañas). Nombra quién revisa en cada caso.
- **Prohibidos sin aprobación expresa**: decisiones sobre personas tomadas por la IA (selección de candidatos, evaluación de empleados, puntuar clientes para negarles algo), cifras o afirmaciones legales y técnicas que nadie comprueba, suplantar a una persona real con voz o imagen generada, y agentes que ejecutan acciones (enviar, borrar, pagar) sin confirmación.

Marca para revisión legal todo uso que toque decisiones automatizadas sobre personas o contenido que pueda confundirse con real: la normativa europea de IA y de protección de datos tiene reglas propias para eso y la skill no las interpreta.

### Paso 5. Aprobaciones

Define tres circuitos cortos, con responsable y plazo de respuesta que fije la empresa:

- Herramienta o extensión nueva: quién pide, qué información aporta (la del paso 1), quién decide.
- Uso nuevo de una herramienta ya aprobada que sube de nivel de datos o conecta con otro sistema.
- Excepciones puntuales: por escrito y con fecha de caducidad.

Incluye un periodo para declarar sin sanción lo que ya se usa sin aprobar. Si la política empieza castigando, el uso no desaparece, se esconde.

### Paso 6. Etiquetado del contenido generado

Separa interno y externo:

- **Interno**: no hace falta marcar cada borrador. Sí lo que otros van a tomar por verificado: informes con cifras, resúmenes de reuniones en el CRM, documentación. Propón una marca concreta (campo, etiqueta o línea al pie) y dónde va.
- **Externo**: decide la empresa, pero define el criterio por escrito: cuándo se indica que una pieza es generada o asistida, qué pasa con imágenes y vídeos realistas, y que nunca se atribuye a una persona real una cita que no dijo. Las plataformas donde publicas pueden tener sus propias reglas de etiquetado: indica al usuario que las compruebe.

### Paso 7. Incidentes y revisión

Qué hacer si alguien pega lo que no debía: a quién avisa, en qué plazo interno, qué datos aporta (herramienta, qué pegó, cuándo) y que no borre nada antes de avisar. Si hay datos personales, el responsable de protección de datos valora si es una brecha que hay que notificar; el RGPD fija plazos cortos para eso, así que el aviso interno tiene que ser inmediato. Fija fecha de revisión de la política y del inventario: las herramientas cambian de condiciones más rápido que los documentos.

## Qué entregas

1. **La política en una página**, para todo el equipo: las cinco o seis reglas que más importan, en frases que se puedan cumplir sin interpretar, y a quién preguntar.
2. **Inventario de herramientas**: tabla con herramienta, plan, tipo de cuenta, entrenamiento, conservación, contrato de encargado, procesamiento, estado de verificación y nivel asignado.
3. **Niveles de datos**: tabla con nivel, definición y ejemplos del negocio.
4. **Matriz herramienta por nivel**: sí, sí anonimizado o no.
5. **Usos** permitidos, con revisión (con quién revisa) y prohibidos.
6. **Circuitos de aprobación**, con responsables.
7. **Etiquetado**: qué se marca, cómo y dónde.
8. **Incidentes**: pasos y contactos.
9. **Pendientes**: lo sin verificar, los puestos sin dueño y las filas que debe revisar un profesional legal.

La versión completa no debería pasar de cinco o seis páginas. Si crece más, nadie la lee.

## Reglas

- No inventes condiciones de ninguna herramienta: entrenamiento, conservación, ubicación o certificaciones. Sin contrato o términos aportados, es "sin verificar".
- No cites artículos de leyes, plazos legales ni obligaciones concretas como cerradas. Señala el tema y quién debe revisarlo.
- No apruebes una herramienta por su marca: se aprueba un plan con una cuenta y unas condiciones.
- Lo que no está clasificado es "no", nunca "sí".
- Marca cada suposición como "supuesto" y cada dato que te ha dado el usuario sin documento como "según el usuario".
- No redactes reglas que no se puedan comprobar ("úsala con responsabilidad"). Cada regla dice qué, dónde y quién.
