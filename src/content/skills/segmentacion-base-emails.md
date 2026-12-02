---
title: "Segmentar la base de datos de email marketing: la skill"
description: "Cómo segmentar tu base de datos de email marketing con IA: una skill que convierte el export del CRM en segmentos con su regla de filtro y su mensaje."
nombre: "Segmentación de la base de contactos"
tema: email
pubDate: 2026-12-02
necesita:
  - "El export de contactos con su cabecera de columnas"
  - "Qué vendéis, a quién y cuánto dura la venta"
  - "Qué se envía hoy y a cuánta gente"
  - "El objetivo de los próximos tres meses"
  - "La herramienta de email que usáis"
entrega: "Un mapa de segmentos con la regla de filtro de cada uno escrita campo a campo, su tamaño estimado, el mensaje que le corresponde y qué hacer con los contactos que quedan fuera."
herramientas: ["CSV de CRM", "HubSpot", "ActiveCampaign"]
preguntas:
  - p: "¿Cuántos segmentos debería tener una base de email marketing?"
    r: "Entre cinco y ocho activos suele ser suficiente. Lo que decide no es el número, sino que a cada segmento le escribas algo distinto: si a dos les mandarías el mismo email, es un solo segmento."
  - p: "¿Puedo segmentar si mi CRM tiene la mitad de los campos vacíos?"
    r: "Sí, pero con menos ejes. La skill mira cuánto está relleno cada campo y descarta como eje principal todo lo que no llegue al 70%, para que no acabes mandando campañas a un tercio de la base sin darte cuenta."
  - p: "¿Por qué no se usan las aperturas para segmentar?"
    r: "Porque la protección de privacidad del correo marca aperturas que no han ocurrido y oculta otras que sí. Un segmento de inactivos construido con aperturas mete dentro a gente que te lee. La skill usa clics, visitas, respuestas y compras."
  - p: "¿Sirve para una lista de contactos comprada?"
    r: "No. La skill trabaja con contactos que tienen un consentimiento que puedes demostrar. Una lista comprada es contacto en frío y tiene otras reglas de volumen, redacción y entregabilidad."
---

Esta skill convierte un export de contactos en un mapa de segmentos que se pueden montar el mismo día: cada uno con su regla de filtro escrita campo a campo, su tamaño, el mensaje que le toca y la frecuencia de envío. Funciona con un CSV del CRM, con HubSpot, con ActiveCampaign o con cualquier herramienta que cree listas por condiciones.

Compensa cuando toda la base recibe el mismo envío, cuando las bajas suben campaña tras campaña, o cuando hay cuarenta listas creadas a lo largo de los años y nadie recuerda qué significa ninguna.

## Para qué sirve

El problema no es que falte segmentación, es que la que hay no cambia nada. Lo habitual es encontrarse listas con nombres como "Webinar octubre" o "Leads buenos", sin regla escrita, con la mitad de los contactos repetidos entre ellas y sin nadie que sepa a quién se le manda qué.

Hecho a mano, el ejercicio suele empezar por donde no toca: alguien abre la herramienta, crea un filtro por sector y descubre a medio camino que el campo sector está relleno en uno de cada tres contactos. El segmento sale pequeño, la campaña rinde mal y la conclusión que se saca es que "nuestra base está muerta", cuando lo que pasaba era que el filtro dejaba fuera a casi todo el mundo.

Con un prompt suelto aparece la otra versión del mismo fallo: una lista preciosa de doce segmentos teóricos, ordenados por etapa del embudo, que no se pueden construir porque dependen de datos que no existen en el export. La diferencia está en mirar los campos antes de prometer segmentos.

## Cómo trabaja

Primero hace inventario de los campos: cuánto está relleno cada uno, cuántos valores distintos tiene y si están normalizados. De ahí sale qué campo puede ser eje de segmentación, cuál solo sirve como filtro secundario y cuál hay que limpiar antes de tocarlo.

Después separa dos cosas que casi siempre se mezclan: a quién se puede escribir (consentimiento, rebotes, bajas, direcciones de rol) y qué se le dice. Los estados se definen primero y son excluyentes, y todos los segmentos de mensaje se construyen dentro del grupo enviable. Si no se separa, nunca sabes si un segmento rinde mal por el mensaje o por un problema de entregabilidad.

Con eso ya cruza los tres ejes (quién es, qué ha hecho y de dónde viene), aplica la regla de corte (un segmento existe solo si cambia el mensaje, tiene tamaño, se puede escribir con los campos que hay y alguien lo va a usar) y escribe cada filtro como condición ejecutable. Al final revisa solapamientos, cuenta los contactos que no caen en ningún segmento y asigna mensaje y frecuencia a cada uno.

## Un ejemplo

```text
Usa la skill de segmentación de la base de contactos.

Te paso el export de HubSpot: 8.400 contactos, con las columnas
email, nombre, empresa, cargo, sector, empleados, país, origen,
fecha de creación, último clic y estado del ciclo de vida.

Vendemos software de gestión de almacén a empresas logísticas e
industriales de 50 a 500 empleados. Decide el director de
operaciones. De primer contacto a firma pasan de 3 a 6 meses.

Hoy mandamos una newsletter mensual a toda la base y poco más.
Objetivo del trimestre: sacar reuniones de la base que ya
tenemos, sin gastar en captación.
```

Lo que devuelve es la tabla de campos con el veredicto de cada uno, el recuento de enviables, en cuarentena y excluidos, la tabla de segmentos con su regla completa y su tamaño, el mensaje de cada segmento, qué pasa con los contactos que quedan fuera y qué datos habría que empezar a recoger.

## Cuándo no usarla

No limpia la base. Si hay duplicados, direcciones de rol y nombres de empresa sin normalizar, eso va antes: ahí encaja [limpiar y deduplicar la lista](/skills/limpiar-deduplicar-lista), porque si no los tamaños de cada segmento salen inflados.

No decide quién es tu cliente ideal. Segmenta lo que hay, no te dice a qué mercado deberías ir: eso se resuelve [definiendo el ICP](/skills/definir-icp-b2b) con los clientes que ya tienes.

No es lead scoring. Agrupa contactos para decidir qué mensaje les toca, no los puntúa ni ordena la cola de llamadas del comercial, que es otro trabajo distinto y con [su propio método](/blog/lead-scoring-sin-sobreingenieria).

Y no promete resultados. Entrega los segmentos, sus reglas y qué medir en cada uno, no cuántas reuniones van a salir de ahí.
