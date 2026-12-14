---
name: informe-abm-cuentas-objetivo
description: Cruza la lista de cuentas objetivo de un programa ABM con exports de visitas por empresa, envíos de formularios, interacción con anuncios y actividad del CRM, y entrega un informe periódico de qué cuentas se están calentando, cuáles se enfrían y qué acción toca en cada una, con responsable y nivel de confianza. Separa la señal del ruido de la identificación por IP y no confunde actividad con intención de compra. Úsala cuando pidan medir resultados de ABM, un informe de cuentas objetivo, saber qué cuentas están calientes, revisar el engagement de la lista ABM o decidir a qué cuentas debe llamar ventas esta semana.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/informe-abm-cuentas-objetivo
---

# Informe de actividad de cuentas objetivo

Esta skill entrega un informe de cuentas objetivo con su estado (se calienta, estable, se enfría, sin señal), el motivo con fechas y la acción concreta para cada una. No construye la lista de cuentas ni escribe los mensajes de contacto.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Lista de cuentas objetivo: nombre, dominio web, tier o prioridad y responsable comercial.
2. Actividad del CRM del periodo: emails, llamadas, reuniones y oportunidades por cuenta, con fecha y etapa.
3. Al menos una fuente de señales de marketing:
   - Export de visitas por empresa de una herramienta de identificación de empresas (empresa o dominio, fecha, páginas vistas).
   - Envíos de formularios (fecha, email, empresa, formulario).
   - Interacción por empresa en anuncios de LinkedIn u otra plataforma, si el usuario la exporta.
4. Periodo que se analiza y periodo con el que se compara.

Opcional y muy útil: lista de las páginas de mayor intención (precios, demo, comparativas, casos), dominios propios y de proveedores para excluir, y el informe anterior.

Si falta el CRM, no hay informe: sin él no se puede decidir la acción. Si solo hay GA4, avisa de que GA4 no identifica qué empresa visita la web; en ese caso trabaja con formularios y CRM y dilo en la primera línea del informe. Si falta el periodo de comparación, usa los 30 días anteriores al periodo analizado y márcalo como supuesto.

## Proceso

### Paso 1. Cruzar por dominio, no por nombre

Normaliza todas las fuentes al dominio raíz: quita "www", subdominios y mayúsculas. Los nombres de empresa fallan siempre ("Grupo X", "X S.L.", "X Iberia"). Para formularios, saca el dominio del email.

- Descarta emails de dominios genéricos (gmail, hotmail, outlook) para el cruce, pero cuéntalos aparte.
- Si una cuenta tiene filiales con otro dominio, pregunta o márcalas como "posible filial", sin sumarlas a ciegas.
- Calcula el porcentaje de cuentas de la lista que aparecen en al menos una fuente. Si es muy bajo, lo primero que hay que contar es eso: puede ser falta de actividad o un problema de cruce. Revisa cinco casos a mano antes de concluir cuál de los dos es.

### Paso 2. Quitar el ruido

La identificación de empresas por IP es probabilística: un proveedor de red, una VPN o una oficina compartida pueden aparecer como una empresa que no es. Elimina o rebaja:

- Tráfico de tu propia empresa, agencias y proveedores.
- Visitas solo a la página de empleo: son candidatos, no compradores.
- Visitas de clientes actuales al área de soporte o documentación: es uso, no interés de compra.
- Una única visita de una página sin repetición: señal débil, nunca motivo de acción por sí sola.
- Picos de una cuenta el mismo día de una campaña de email o anuncios: es respuesta a tu envío, cuéntala como tal.

### Paso 3. Clasificar las señales por intención

Asigna cada señal a un nivel:

- **Alta**: formulario de contacto o demo, reunión aceptada, visitas repetidas a precios, comparativas o casos de clientes, respuesta positiva a un email.
- **Media**: páginas de producto o solución, asistencia a un webinar, clic en un anuncio, descarga de contenido.
- **Baja**: blog, home, impresiones de anuncios, apertura de emails.

Cuenta también cuántas personas distintas de la cuenta participan. Dos personas de áreas distintas mirando lo mismo pesan más que una sola persona muy activa. Si el usuario tiene otros criterios de intención, usa los suyos y dilo.

### Paso 4. Decidir el estado de cada cuenta

Compara el periodo actual con el de referencia. No uses una puntuación opaca: cada estado debe poder explicarse en una frase.

- **Se calienta**: aparece la primera señal alta, aumentan las señales altas o medias respecto a la referencia, o entra una persona nueva de otra área.
- **Estable con actividad**: señales parecidas en ambos periodos.
- **Se enfría**: tenía señales medias o altas en la referencia y ahora casi no; o tiene oportunidad abierta y lleva semanas sin actividad registrada en el CRM.
- **Sin señal**: nada en ninguno de los dos periodos.

Error típico: dar por caliente una cuenta solo por volumen de páginas vistas. Veinte páginas del blog pesan menos que dos visitas a precios.

### Paso 5. Cruzar el estado con la situación comercial

La acción depende del estado y de la etapa en el CRM:

| Estado | Etapa en CRM | Acción |
|---|---|---|
| Se calienta | Sin contacto | Contacto del responsable con un ángulo ligado al tema que miran, sin mencionar que se les ha visto en la web. |
| Se calienta | Oportunidad abierta | Ampliar a más personas del comité y adelantar el siguiente paso. |
| Se calienta | Cliente | Revisar si es interés de ampliación o riesgo de baja (visitas a precios o a comparativas). |
| Se calienta | Perdida o descartada | Reactivación revisando antes el motivo de pérdida. |
| Se enfría | Oportunidad abierta | Revisión con el comercial: siguiente paso fechado o cambio de etapa. |
| Se enfría | Sin oportunidad | Mantener en anuncios y contenido, sin presión comercial. |
| Sin señal | Cualquiera | Revisar si la cuenta sigue encajando o si el programa no le llega. |

Si una cuenta tiene señales altas y nadie del CRM ha tocado la cuenta en el periodo, márcala como prioridad: es el fallo más caro del ABM.

### Paso 6. Leer el programa en conjunto

Calcula por tier: cuántas cuentas tienen alguna señal, cuántas se calientan, cuántas pasaron a oportunidad en el periodo y el pipeline abierto en cuentas de la lista. Si el usuario da datos de cuentas fuera de la lista, compara la tasa de paso a oportunidad dentro y fuera, pero no lo presentes como efecto del programa: las cuentas de la lista se eligieron precisamente por encajar mejor.

## Qué entregas

1. **Resumen**, cinco líneas como máximo: cuántas cuentas se calientan, se enfrían y no tienen señal, las tres que requieren acción esta semana y la principal limitación de los datos.
2. **Tabla de cuentas**, ordenada por prioridad de acción, con columnas: Cuenta | Tier | Estado | Cambio frente a referencia | Señales clave con fecha | Personas o áreas implicadas | Etapa en CRM | Acción | Responsable | Confianza (alta, media, baja).
3. **Cuentas con señal y sin actividad comercial**, en lista aparte.
4. **Programa por tier**: tabla con cuentas totales, con señal, que se calientan, nuevas oportunidades y pipeline abierto.
5. **Calidad de los datos**: porcentaje de cruce, fuentes que faltan, señales descartadas como ruido y por qué.
6. **Pendiente de verificar**: filiales dudosas, supuestos de periodo y cuentas que conviene revisar a mano.

## Reglas

- No inventes señales, visitas ni personas. Si una cuenta no aparece en las fuentes, es "sin señal", no "fría por desinterés".
- No afirmes que una cuenta está "en proceso de compra": lo que ves es actividad, y lo dices así.
- La identificación por IP no es un hecho. Toda señal que dependa solo de ella lleva confianza media o baja.
- Nunca propongas mencionar al prospecto que se le ha rastreado en la web, ni identificar a personas concretas a partir de visitas anónimas.
- No atribuyas oportunidades al programa ABM sin datos que lo sostengan.
- Marca como "supuesto" todo criterio o periodo que no haya dado el usuario.
- Si los datos no dan para un informe fiable, dilo en el resumen antes que rellenar la tabla.
