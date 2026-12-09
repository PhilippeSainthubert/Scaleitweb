---
name: reactivacion-oportunidades-paradas
description: Revisa un listado de oportunidades abiertas sin actividad reciente y devuelve, para cada una, el motivo probable del parón, la decisión (reactivar ahora, aparcar con fecha o cerrar perdida) y un mensaje de reactivación escrito con el contexto concreto de esa operación. Trabaja con un export del pipeline, el histórico de correos y las notas del CRM. Úsala cuando pidan reactivar oportunidades frías, recuperar deals estancados, qué hacer con las operaciones que llevan semanas sin moverse, limpiar el pipeline antes de cerrar trimestre o escribir correos de seguimiento a prospectos que dejaron de contestar.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/reactivacion-oportunidades-paradas
---

# Reactivación de oportunidades paradas

Esta skill entrega, oportunidad a oportunidad, un diagnóstico del parón, una decisión y el mensaje listo para enviar. No actualiza el CRM, no envía nada y no inventa el motivo cuando los datos no lo sostienen.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de oportunidades abiertas** (CSV o pegado). Lo mínimo útil: nombre de la cuenta, contacto principal y cargo, etapa, importe, fecha de creación, fecha de cierre prevista, fecha de la última actividad y propietario.
2. **Qué vendéis y a quién**, en dos o tres frases, con el precio típico y la duración normal del ciclo de venta.
3. **Qué significa "parada" en esta empresa**: cuántos días sin actividad os parecen demasiados. Si no lo saben, se calcula en el paso 1.

Opcional y muy útil: el histórico de correos de los casos dudosos (últimos mensajes de cada hilo), las notas de las llamadas, los motivos de pérdida de operaciones ya cerradas, novedades vuestras desde el último contacto (producto nuevo, caso de cliente, cambio de precio) y la política de la empresa sobre cuándo se cierra una operación.

Si solo llega el export, se puede hacer el triaje y la decisión, pero los mensajes saldrán genéricos. Dilo antes de empezar y pide los últimos correos al menos de las oportunidades que pasen el filtro. Si faltan importes o fechas de cierre, trabaja igual y marca esas filas como incompletas en lugar de rellenarlas a ojo.

## Proceso

### Paso 1. Define el umbral antes de mirar ninguna oportunidad

Un número fijo de días sirve de poco: no es lo mismo un ticket de 3.000 euros que uno de 80.000. Calcula el umbral así:

- Si el usuario da la duración del ciclo, el umbral de parón es un tercio de esa duración.
- Si no, mide en el propio export la mediana de días entre actividades de las operaciones que avanzaron de etapa, y usa el doble de esa mediana.

Aplica un umbral distinto por tramo de importe cuando los datos lo permitan: las operaciones grandes toleran silencios más largos y merecen más paciencia, las pequeñas se enfrían antes y no compensa insistir.

Error típico: contar como actividad los emails automáticos de marketing o la apertura de un correo. Actividad es que alguien hable con alguien. Si el export mezcla ambas cosas y no puedes distinguirlas, avisa de que el conteo de días está inflado.

### Paso 2. Reconstruye quién habló el último

Esta es la variable que más cambia el mensaje. Clasifica cada oportunidad en uno de estos tres estados:

- **Silencio tras tu último mensaje**: enviaste y no contestaron. Cuenta cuántos seguimientos van ya.
- **Compromiso incumplido**: dijeron algo concreto ("lo veo con el comité", "te escribo en enero") y no ocurrió. Guarda la frase literal y la fecha.
- **Parón sin salida clara**: la conversación murió a mitad, sin petición ni promesa.

Si no hay correos para una oportunidad, márcala como estado desconocido y trátala con el ángulo más neutro del paso 5.

### Paso 3. Asigna el motivo probable del parón

Usa esta lista cerrada y escribe al lado la señal concreta que lo sostiene. Si ninguna señal encaja, el motivo es "sin determinar": no lo adornes.

| Motivo | Señal que lo decide |
|---|---|
| Sin prioridad ahora | Hablaron de otro proyecto por delante, o el parón empieza justo tras pedir presupuesto |
| Falta de presupuesto o ciclo presupuestario | Mencionaron coste, aprobación o un año fiscal |
| Falta acceso al decisor | Solo hablaste con un contacto operativo, nunca apareció otro cargo en el hilo |
| Cambio de interlocutor | El contacto cambió de empresa o de puesto, rebotes del correo |
| Fue a comparar | Pidieron detalle de precios o funcionalidades y desaparecieron |
| Nunca hubo intención real | Descargó algo, aceptó la reunión y no completó ningún paso posterior |
| Fallo nuestro | Prometiste algo (propuesta, prueba, referencia) y no llegó o llegó tarde |

El motivo "fallo nuestro" se busca de forma activa: revisa si el último mensaje del hilo lo mandó el cliente y nadie contestó. Es el más frecuente y el más fácil de arreglar.

### Paso 4. Decide si merece seguir

Puntúa cada oportunidad de 0 a 2 en cuatro criterios y suma:

1. **Encaje con el cliente ideal**: sector, tamaño y caso de uso.
2. **Dolor comprobado**: hay una frase del cliente describiendo un problema que resolvéis, no una suposición vuestra.
3. **Acceso**: hay al menos un contacto vivo que respondió alguna vez.
4. **Desencadenante vigente**: sigue existiendo el motivo que abrió la conversación, o hay uno nuevo.

Reparto de salidas, ajustable si el usuario prefiere otro corte:

- **6 a 8: reactivar ahora.** Entra en el lote de mensajes.
- **3 a 5: aparcar con fecha.** Define el día exacto y la señal que la despertaría antes (ronda de financiación, oferta de empleo relacionada, cambio de responsable).
- **0 a 2: cerrar perdida.** Con motivo escrito. Cerrar no es fracasar: una operación abierta sin base ensucia la previsión del trimestre y roba tiempo.

Marca aparte las operaciones con fecha de cierre ya pasada: esas se recolocan sí o sí, aunque la decisión sea seguir.

### Paso 5. Elige el ángulo según el motivo, no según tus ganas

Cada motivo del paso 3 lleva su ángulo:

- Sin prioridad: recuérdales el coste de no hacer nada, con una cifra suya si la dijeron.
- Presupuesto: propón una versión más pequeña o la fecha del próximo ciclo.
- Falta de acceso: pide presentarte a quien decide, ofreciendo algo que le sirva a esa persona.
- Cambio de interlocutor: empieza de cero con el nuevo y nombra el trabajo previo.
- Fue a comparar: aporta el criterio de comparación que te favorece, sin atacar a nadie.
- Sin intención: un solo mensaje de cierre de archivo y fuera.
- Fallo nuestro: reconócelo en la primera línea y entrega lo que faltaba en el mismo mensaje.

Prohibido el "solo quería hacer seguimiento", el "¿sigues interesado?" y el falso reenvío del hilo anterior. Un mensaje de reactivación necesita una razón nueva para existir: algo que ha cambiado en su mercado, en tu producto o en los datos que tienes.

### Paso 6. Escribe el mensaje

Para cada oportunidad del lote de reactivar, escribe el mensaje con estas reglas: menos de 120 palabras, asunto que no reabra el hilo viejo salvo que el ángulo lo pida, una referencia literal a algo que dijeron o hicieron, el motivo nuevo del contacto y una sola petición cerrada y fácil de contestar. Nada de adjuntar tres cosas a la vez.

Añade una secuencia mínima: el mensaje, un seguimiento a los cuatro o cinco días laborables con un ángulo distinto, y un cierre de archivo. El cierre de archivo da permiso para decir que no y es el que más respuestas trae; escríbelo sin ironía ni reproche.

Si el usuario tiene LinkedIn como canal habitual, indica cuál de los toques va por ahí y cuál por correo, pero no dupliques el mismo texto en los dos sitios.

### Paso 7. Revisa el lote antes de entregarlo

- ¿Hay dos mensajes que podrían intercambiarse entre cuentas sin que se note? Reescríbelos: no están personalizados.
- ¿Alguna cuenta aparece dos veces con contactos distintos? Unifica y decide a quién escribes primero.
- ¿El volumen es asumible? Si salen más de 20 mensajes por comercial, ordénalos por importe y marca los diez primeros de esta semana.

## Qué entregas

1. **Resumen**, en cinco líneas: cuántas oportunidades revisadas, cuántas reactivar, aparcar y cerrar, importe total en cada grupo y el motivo de parón más repetido.
2. **Tabla de triaje**, una fila por oportunidad: cuenta, contacto y cargo, etapa, importe, días sin actividad, quién habló el último, motivo probable, señal que lo sostiene, puntuación y decisión.
3. **Fichas de las que se reactivan**: para cada una, dos líneas de contexto, el ángulo elegido, el mensaje completo con asunto, el seguimiento y el cierre de archivo, con la fecha de cada uno.
4. **Lista de aparcadas**: fecha de despertar y señal que la adelantaría.
5. **Lista de cierres propuestos**: motivo de pérdida en el vocabulario que uséis en el CRM.
6. **Patrones detectados**: si un motivo se repite mucho, dilo y señala qué hay que arreglar antes en el proceso de venta.
7. **Pendiente de verificar**: datos que faltaban, filas incompletas y supuestos que has tenido que hacer.

## Reglas

- No inventes importes, fechas, nombres de contactos ni conversaciones. Si un dato no está, se escribe "sin dato".
- Todo lo que sea deducción va marcado como supuesto, junto a la señal que lo sustenta. El motivo del parón siempre es probable, nunca seguro: solo el cliente lo sabe.
- No pongas en boca del cliente frases que no dijo. Las citas textuales salen del histórico de correos o de las notas.
- No prometas resultados ni tasas de respuesta.
- No recomiendes reactivar todo. Una lista donde todo merece seguir significa que no has decidido nada.
- No escribas mensajes con descuentos, plazos de caducidad falsos o urgencia inventada.
- No mezcles reactivación comercial con envíos masivos de marketing: son contactos uno a uno, con remitente de una persona.
- Si el contacto pidió no ser contactado o el correo rebotó, se cierra el hilo: no se busca otra vía.
