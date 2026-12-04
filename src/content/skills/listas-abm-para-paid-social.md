---
title: "Cómo subir una lista de empresas a LinkedIn Ads: skill ABM"
description: "Cómo subir una lista de empresas a LinkedIn Ads: una skill que limpia tus cuentas objetivo, las reparte por tier y define el mensaje de cada uno."
nombre: "Listas de empresas para campañas ABM"
tema: paid-social
pubDate: 2026-12-04
necesita:
  - "El listado de cuentas objetivo, con sus columnas"
  - "Plataforma donde vas a subir la audiencia"
  - "Qué vendes, a quién y con qué ticket medio"
  - "Presupuesto mensual y meses de campaña"
  - "Clientes, oportunidades abiertas, competidores y partners"
  - "Criterio de prioridad o scoring de ajuste, si lo tienes"
entrega: "El fichero de cuentas listo para subir como audiencia de empresas, repartido por tier, con la tabla de cuentas y su motivo de tier, las excluidas con su motivo, los casos de revisión manual y el plan de cada tier: presupuesto, gasto por cuenta y mes, ángulo, oferta, formato y frecuencia."
herramientas: ["Lista de cuentas objetivo", "Audiencia de empresas de LinkedIn Ads", "Export de CRM", "Meta Ads"]
preguntas:
  - p: "¿Cuántas empresas hacen falta para subir una lista a LinkedIn Ads?"
    r: "Las plataformas exigen un mínimo para poder lanzar, y el número que importa no es el de tu CSV sino el de empresas que consiguen emparejar. Comprueba el mínimo vigente en la documentación de la plataforma: la skill te dice cuántas cuentas vivas quedan en cada tier y qué hacer si un tier no llega."
  - p: "¿Por qué no se emparejan todas las empresas que subo?"
    r: "Las causas habituales son el dominio mal extraído o ausente, el nombre en razón social en vez de nombre comercial, filiales que comparten el dominio de la matriz y empresas sin presencia reconocible en la plataforma. La skill ataca las tres primeras antes de subir y manda el resto a una lista para otros canales."
  - p: "¿Conviene subir el nombre de la empresa o el dominio?"
    r: "El dominio raíz empareja mejor que el nombre, porque el nombre tiene decenas de variantes y el dominio no. Lo práctico es rellenar la plantilla de la propia plataforma con todas las columnas identificativas que puedas completar, empezando por el dominio."
  - p: "¿Hace falta un mensaje distinto para cada tier?"
    r: "Solo si cambia el motivo de compra. Si el motivo es el mismo, lo que cambia es el compromiso que pides: al tier más caliente puedes pedirle una reunión porque hay alguien de ventas detrás, y al resto, un clic."
---

Esta skill coge tu listado de cuentas objetivo y lo deja listo para subirlo como audiencia de empresas en LinkedIn Ads o en Meta. Para subir una lista de empresas a LinkedIn Ads no basta con exportar el CRM y arrastrar el CSV: hay que dejar el dominio y el nombre en condiciones de emparejar, decidir qué pasa con grupos y filiales, sacar a clientes y competidores, y repartir las cuentas en tiers que el presupuesto pueda sostener.

Compensa cuando vas a arrancar una campaña ABM y la lista está como salió del CRM, y también cuando ya has subido una y la audiencia resultante se ha quedado en una fracción de lo que esperabas.

## Para qué sirve

El problema de una lista ABM no es tenerla, es que la plataforma reconozca las empresas que hay dentro. Tú subes nombres y dominios; la plataforma intenta casarlos con las empresas que tiene registradas. Todo lo que no case desaparece de la campaña sin avisar, y lo descubres cuando ves el tamaño de la audiencia.

Hecho a mano, el ejercicio falla por sitios repetidos. Se suben razones sociales con su forma jurídica en vez de nombres comerciales. Se suben webs enteras con protocolo y ruta en vez del dominio raíz. La misma empresa aparece tres veces escrita de tres maneras y cuenta como tres. No se decide si el grupo y sus filiales son una cuenta o varias, así que acabas pagando impresiones en países donde no vendes. No se excluye a los clientes actuales, de modo que inviertes en anunciarte a quien ya te paga. Y, casi siempre, todas las cuentas acaban en la misma campaña con el mismo anuncio, que es exactamente lo contrario de ABM.

Con un prompt suelto obtienes una lista ordenada alfabéticamente y poco más. El asistente no sabe tu presupuesto, y sin ese dato no puede decirte lo único que importa al final: cuántas cuentas puedes trabajar de verdad.

## Cómo trabaja

El orden importa porque cada paso reduce el siguiente, y el reparto por tier solo tiene sentido sobre las cuentas que quedan vivas.

Primero fija qué cuenta como una cuenta: si la decisión de compra está en la filial o en la matriz, porque de ahí sale la clave de agrupación entera. Después deja el nombre y el dominio en forma de emparejar. Si el fichero viene con variantes, departamentos y ruido, antes conviene pasar por la [skill de normalizar nombres de empresa y dominios](/skills/normalizar-nombres-empresa-dominios), que hace esa limpieza a fondo.

Luego deduplica con criterio de anuncio, no de CRM: dos filas son una cuenta si les vas a enseñar lo mismo. Aparta clientes, oportunidades abiertas, competidores y partners con su motivo anotado, porque la mitad vuelve en unos meses. Solo entonces reparte por tier, combinando cuánto encaja la cuenta con cuánto sabes de ella; si no tienes un criterio de ajuste, lo construyes antes con la [skill de scoring de ajuste al ICP](/skills/icp-scoring-ajuste-cuenta).

El filtro final es el presupuesto: la skill calcula el gasto por cuenta y mes de cada tier y junta los tiers que no se sostienen, en vez de dejarte tres campañas pequeñas que no aprenden nada. Cierra con el mensaje y la oferta de cada tier, el checklist de formato del fichero y el registro de versiones.

## Un ejemplo

```text
Usa la skill de listas de empresas para campañas ABM.

Te pego 480 cuentas exportadas de HubSpot con estas columnas:
id, nombre, web, país, empleados, sector y estado. Vendemos un
software de gestión documental a despachos y asesorías en España
y México, ticket medio de 9.000 euros al año. Vamos a subirlas a
LinkedIn Ads, 2.500 euros al mes durante seis meses. Te paso
también la lista de nuestros 70 clientes, las 12 oportunidades
abiertas y 8 competidores. No tenemos scoring: priorizamos por
tamaño y por si ya han descargado algo nuestro.
```

Lo que devuelve es el fichero por tier listo para rellenar la plantilla de la plataforma, la tabla de cuentas con su tier y el motivo de cada una, las excluidas con el suyo, los casos que hay que mirar a mano (filiales, homónimos, cuentas sin dominio) y el plan de cada tier con su presupuesto, su ángulo y su oferta.

## Cuándo no usarla

Si todavía no tienes lista de cuentas y lo que necesitas es construirla, esto llega tarde: primero el ICP y la lista. Si quieres segmentar por atributos de la plataforma en vez de por lista de empresas, lo tuyo es la [skill de segmentación de audiencias en LinkedIn Ads](/skills/segmentacion-linkedin-ads-b2b). Y si tu universo de cuentas son veinte empresas, no montes campañas: es trabajo de ventas, y en paid como mucho tiene sentido el retargeting.
