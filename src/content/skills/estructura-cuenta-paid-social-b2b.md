---
title: "Cómo estructurar una cuenta de LinkedIn Ads B2B: skill para IA"
description: "Skill que diseña la estructura de tu cuenta de LinkedIn Ads o Meta Ads B2B: campañas que el presupuesto puede alimentar, audiencias por nivel y nombres."
nombre: "Estructura de cuenta de paid social"
tema: paid-social
pubDate: 2026-12-10
necesita:
  - "Plataformas: LinkedIn Ads, Meta Ads o las dos"
  - "Presupuesto mensual por plataforma"
  - "Objetivo y conversión que cuenta para ventas"
  - "ICP: sector, tamaño, funciones, países"
  - "Ofertas disponibles para anunciar"
  - "Coste por lead histórico, si lo hay"
entrega: "El árbol de la cuenta con cada campaña, su audiencia, presupuesto y ola de lanzamiento, la matriz de exclusiones y una nomenclatura con valores cerrados que responde a tus preguntas de análisis."
herramientas: ["LinkedIn Campaign Manager", "Meta Ads Manager", "Presupuesto y objetivos"]
preguntas:
  - p: "¿Cuántas campañas debería tener una cuenta de LinkedIn Ads B2B?"
    r: "Las que tu presupuesto pueda alimentar. La skill divide el presupuesto entre tu coste por resultado y no abre una campaña que vaya a quedarse por debajo de unos 10 resultados al mes, porque con menos no se puede decidir nada en un trimestre."
  - p: "¿Es mejor separar las campañas por cargo o por sector?"
    r: "Por lo que cambie el mensaje. Si un director y un responsable tienen el mismo problema y verán el mismo anuncio, separarlos solo divide el presupuesto. La skill suele separar por función, por fase o por tier de cuentas, y deja el resto como diferencia en el nombre del anuncio."
  - p: "¿Sirve la misma estructura para LinkedIn y para Meta?"
    r: "La lógica sí, los niveles no. En LinkedIn la audiencia vive en la campaña y en Meta en el conjunto de anuncios, y en Meta para B2B suele rendir mejor trabajar con menos audiencias y más amplias o basadas en tus propios datos. La skill propone cada árbol por separado con la misma nomenclatura."
---

Esta skill diseña la estructura de una cuenta de LinkedIn Ads o Meta Ads para una empresa B2B a partir de tu presupuesto, tus objetivos y tu ICP. Para estructurar una cuenta de LinkedIn Ads, el orden es decidir primero qué preguntas quieres poder responder, después cuántas campañas puede alimentar el presupuesto, y solo al final las audiencias y los nombres.

Compensa cuando vas a abrir una cuenta desde cero, cuando entras en una segunda plataforma o cuando la cuenta actual tiene tantas campañas pequeñas que ninguna da datos para decidir.

## Para qué sirve

La mayoría de las cuentas de paid social B2B no fallan por el anuncio, fallan por la forma. Se abre una campaña por país, otra por cargo y otra por oferta, con presupuestos que no llegan a producir un lead por semana. Ninguna aprende, ninguna se puede comparar con otra, y a los tres meses nadie sabe si el problema era la audiencia, el mensaje o la oferta.

El segundo fallo es el de los nombres. Cada persona nombra como quiere, aparecen "Campaña demo nueva" y "Demo_ES_v2 copia", y cualquier informe hay que montarlo a mano. Cuando quieres saber qué fase rinde más por euro, la respuesta está escondida en nombres que no se pueden filtrar.

Con un prompt suelto suele salir una estructura de manual: tres fases, cinco audiencias por fase, todo bien ordenado y sin mirar si el presupuesto da para quince campañas. La skill hace la cuenta antes de dibujar.

## Cómo trabaja

Empieza por las preguntas de análisis: de tres a cinco cosas que querrás saber dentro de un trimestre, como qué oferta trae oportunidades o si el retargeting compensa. Cada pregunta se convierte en un eje que la estructura o los nombres deben separar. Lo que no responde a ninguna no merece campaña propia.

Después divide el presupuesto entre el coste por resultado, histórico o supuesto, y calcula cuántos resultados le tocan a cada campaña. Si alguna se queda corta, la junta con su vecina o la deja para una segunda ola.

Con eso fija los niveles. En LinkedIn, el grupo de campañas lleva la fase, la campaña una audiencia y un formato, y el anuncio un ángulo. En Meta, la campaña lleva el objetivo y el conjunto de anuncios la audiencia. Una audiencia por nivel, pocos niveles activos a la vez y entre dos y cuatro anuncios por campaña.

Luego escribe la matriz de exclusiones, para que el frío no puje por quien ya está en retargeting ni por tus clientes. Y por último la nomenclatura, con campos fijos y valores cerrados, y comprueba que cada pregunta del principio se responde filtrando por un campo del nombre. Si quieres profundizar en los filtros de cada audiencia, la [skill de segmentación en LinkedIn Ads](/skills/segmentacion-linkedin-ads-b2b) hace ese trabajo en detalle.

El orden importa porque cada paso limita al siguiente: las preguntas deciden qué se separa, el presupuesto decide cuánto se puede separar, y los nombres solo funcionan si la estructura ya es estable.

## Un ejemplo

```text
Usa la skill de estructura de cuenta de paid social.

Vamos a abrir LinkedIn Ads y probar Meta Ads. Presupuesto:
4.000 al mes en LinkedIn y 1.000 en Meta. Vendemos software
de gestión de flotas a empresas de logística y distribución
de 50 a 500 empleados en España. Compran operaciones y
dirección financiera. Conversión que cuenta: demo. Tenemos
una guía descargable y un webinar mensual. No tenemos coste
por lead histórico. Hay lista de 300 cuentas objetivo y
lista de clientes para excluir.
```

Lo que devuelve es un resumen con el número de campañas activas y los resultados esperados marcados como supuesto, la tabla de preguntas de análisis, el árbol de la cuenta por plataforma con audiencia, formato, oferta, presupuesto y ola, la matriz de exclusiones, la nomenclatura con sus valores permitidos y tres nombres de ejemplo, lo que se juntó y por qué, y la lista de lo que queda pendiente de verificar, como los tamaños de audiencia y los mínimos de cada plataforma.

## Cuándo no usarla

Si la cuenta ya está rodando y el problema es que rinde mal, la estructura no es lo primero que hay que tocar. Empieza por [qué revisar y en qué orden en LinkedIn Ads](/blog/optimizar-campanas-linkedin-ads) o por un diagnóstico de las campañas actuales.

Si todavía no sabes cuánto invertir ni cómo repartirlo entre plataformas, esa decisión va antes: la [skill de reparto de presupuesto en paid social](/skills/plan-presupuesto-paid-social-b2b) la toma con tus mínimos y tu CPL objetivo.

Y si las conversiones no están bien medidas, o la conversión que cuenta en la plataforma no es la que importa a ventas, una buena estructura solo ordena datos malos. Arregla la medición antes de abrir campañas.
