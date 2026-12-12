---
title: "¿Es legal enviar emails en frío en España? Skill de revisión RGPD"
description: "Skill que revisa tu outbound en frío frente al RGPD y la LSSI: fuentes, base legal, aviso, baja y registro, con las correcciones de copy y de proceso."
nombre: "Revisar outbound en frío frente al RGPD"
tema: outbound
pubDate: 2026-12-12
necesita:
  - "La secuencia completa, con firma y pie"
  - "De dónde salen los contactos, fuente por fuente"
  - "Países de destino y tipo de dirección"
  - "Si algún destinatario es o fue cliente"
  - "Tu política de privacidad"
entrega: "Un veredicto de riesgo por canal y país, los fallos ordenados por gravedad y las correcciones de copy y de proceso, con el pie de aviso y baja listo para pegar y las preguntas que tiene que cerrar tu asesor."
herramientas: ["Secuencia de emails", "Política de privacidad", "Registro de fuentes de datos"]
preguntas:
  - p: "¿Es legal enviar emails en frío a empresas en España?"
    r: "Depende de la fuente y de la relación previa. Además del RGPD, la LSSI restringe el email comercial no solicitado salvo consentimiento previo o relación contractual anterior, y su texto no separa particulares de empresas. La skill evalúa tu caso concreto y marca lo que debe confirmar un asesor."
  - p: "¿El interés legítimo me permite enviar la secuencia?"
    r: "El interés legítimo del RGPD puede justificar que trates los datos, pero el envío de comunicaciones comerciales por email en España se rige por la LSSI. Son dos capas distintas y la skill las revisa por separado."
  - p: "¿Qué tiene que llevar el primer email en frío para cumplir?"
    r: "Como mínimo, quién eres, para qué usas sus datos y con qué base, de dónde los sacaste, cómo oponerse y cómo darse de baja, en pocas líneas y con enlace a una sección concreta de la política de privacidad. La skill te devuelve ese pie redactado para tu caso."
  - p: "¿La skill sustituye a un abogado?"
    r: "No. Hace la revisión previa, ordena los riesgos y prepara las preguntas, pero nunca declara que una campaña sea legal. Las interpretaciones dudosas y las normas de otros países quedan para tu asesor."
---

Enviar emails en frío en España no está prohibido en todos los casos, pero tampoco basta con alegar el interés legítimo del RGPD: la LSSI restringe el email comercial no solicitado salvo que haya consentimiento previo o una relación contractual anterior. Esta skill revisa tu campaña de outbound contra las dos capas, la del tratamiento de datos y la del envío, y te dice qué partes se pueden enviar, cuáles necesitan correcciones y cuáles no deberían salir tal como están.

Compensa usarla antes de lanzar una secuencia nueva, al cambiar de proveedor de datos o al abrir un país de la UE, y cuando alguien de dirección pregunta "¿esto lo podemos hacer?" y nadie sabe contestar con algo más que "todo el mundo lo hace".

## Para qué sirve

El fallo más habitual en la prospección en frío no es el texto del email, es mezclar normas. Se monta una evaluación de interés legítimo, se da por resuelto el RGPD y se olvida que en España el envío en sí lo regula otra ley. O al revés: se asume que escribir a direcciones corporativas deja fuera cualquier norma, cuando una dirección del tipo nombre@empresa identifica a una persona.

El segundo fallo es de proceso. El primer email no dice de dónde salieron los datos, la política de privacidad solo habla de quien rellena el formulario de la web, las bajas se apuntan en la herramienta de envío y el mismo contacto vuelve a entrar dos meses después desde otra base. Nada de eso se ve revisando el copy.

Con un prompt suelto, el asistente suele contestar con una lista genérica de buenas prácticas o, peor, con un "sí, es legal si usas interés legítimo". La skill obliga a revisar fuente por fuente, separa lo que se puede afirmar de lo que depende de una interpretación y nunca da la campaña por buena.

## Cómo trabaja

Primero separa los dos marcos: el RGPD y la LOPDGDD para tratar los datos, y la LSSI para enviar comunicaciones comerciales por medios electrónicos. Para otros países de la UE no aplica la norma española por analogía: lo marca para un asesor local.

Después clasifica cada fuente de contactos: consentimiento demostrable, cliente actual o antiguo, base de un tercero con o sin garantías por escrito, scraping o fuentes públicas. Con eso asigna un estado a cada canal y país: bloqueado, enviable con correcciones o revisar con asesor. Va en este orden porque si la fuente no se sostiene, pulir el copy es perder el tiempo.

Solo entonces revisa lo que lleva cada mensaje: el aviso de tratamiento que exige el artículo 14 del RGPD cuando los datos no te los dio el interesado, la mención al derecho de oposición, la baja en cada envío y lo que pasa con esa baja después. Termina con el registro de fuentes, los plazos de borrado y el copy, frase por frase.

## Un ejemplo

```text
Usa la skill de revisión de outbound frente al RGPD.

Vendemos software de gestión de flotas a empresas de
transporte. Vamos a lanzar una secuencia de 4 emails a
directores de operaciones en España y Portugal. Los
contactos salen de una base comprada a un proveedor y de
un scraping de webs de empresas del sector. Algunos son
antiguos clientes. Adjunto la secuencia, la política de
privacidad y lo que nos dijo el proveedor sobre el origen.
```

El caso es inventado. La skill devuelve un veredicto corto por canal y país, una tabla con cada fuente y su riesgo, los fallos ordenados en bloqueantes, a corregir antes de enviar y mejoras, una tabla de correcciones con el texto actual y el corregido, el pie de aviso y baja redactado, los cambios de proceso con responsable sugerido y la lista de preguntas para el asesor. En un caso así lo esperable es que Portugal quede pendiente de asesor local y que los antiguos clientes tengan un tratamiento distinto del resto.

Si la revisión deja la secuencia en pie, la [skill de revisar un email en frío por riesgo de spam](/skills/revisar-email-riesgo-spam) es el siguiente paso antes de enviar, y para la parte técnica conviene repasar [por qué los emails fríos acaban en spam](/blog/entregabilidad-email-frio).

## Cuándo no usarla

No es asesoramiento jurídico ni lo sustituye. Si tu empresa ya tiene un delegado de protección de datos o un abogado que revisa la prospección, úsala para preparar esa revisión, no para saltártela.

Tampoco sirve para newsletters o campañas a una base que ya dio su consentimiento: ahí el problema es otro y encaja mejor la [skill de centro de preferencias y flujo de baja](/skills/preferencias-y-bajas-email). Y si lo que quieres es que tus emails se contesten más, esta revisión no te va a ayudar con eso: solo te dice qué riesgos corres al enviarlos.
