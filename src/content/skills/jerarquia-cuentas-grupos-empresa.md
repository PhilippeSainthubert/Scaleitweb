---
title: "Skill para organizar empresas matriz y filiales en el CRM"
description: "Skill que agrupa filiales, sedes y marcas de tu CRM bajo su matriz, marca los casos dudosos y fija cómo contar ingresos y oportunidades sin duplicar."
nombre: "Jerarquía de cuentas y grupos de empresa"
tema: crm
pubDate: 2026-12-13
necesita:
  - "Export de empresas con ID, nombre, dominio y país"
  - "Qué CRM es y cómo guarda la relación de matriz"
  - "Para qué quieres la jerarquía: informes, reparto o ABM"
  - "CIF, ingresos y propietario por cuenta, si los tienes"
entrega: "Una tabla de jerarquía padre e hijo con la evidencia y la confianza de cada vínculo, la lista de casos dudosos y duplicados, y las reglas para consolidar ingresos y oportunidades por grupo sin contarlos dos veces."
herramientas: ["Export de empresas", "Dominios web", "HubSpot", "Salesforce"]
preguntas:
  - p: "¿Cuántos niveles debería tener la jerarquía de cuentas?"
    r: "Los que cambien alguna decisión comercial o algún informe, y casi nunca más de tres: grupo, empresa y sede. Cada nivel extra hay que mantenerlo, y una jerarquía profunda que nadie actualiza da peores informes que una sencilla al día."
  - p: "¿Dónde se registra una oportunidad, en la matriz o en la filial?"
    r: "En la entidad que firma o compra. La matriz solo suma lo de sus hijos. Si registras en la matriz por comodidad, el consolidado cuenta dos veces o la filial aparece sin actividad."
  - p: "¿Es lo mismo una filial que un duplicado?"
    r: "No. Un duplicado es la misma entidad dos veces y se fusiona; una filial es otra entidad del mismo grupo y se vincula. La skill los separa antes de proponer nada, porque fusionar una filial con su matriz borra su historial comercial."
  - p: "¿La skill carga la jerarquía en HubSpot o Salesforce?"
    r: "No. Prepara el fichero con el padre de cada registro y el orden de carga para que lo revises y lo importes tú. Cómo se llama el campo o la asociación de matriz en tu cuenta tienes que comprobarlo en tu CRM."
---

Esta skill organiza las empresas matriz y filiales de tu CRM: a partir de un export de empresas, agrupa filiales, sedes y marcas bajo la matriz correcta y propone la estructura padre e hijo con la evidencia de cada vínculo. También marca los casos que necesitan una persona y deja escritas las reglas para que los ingresos y las oportunidades de un grupo no se cuenten dos veces.

Compensa cuando vendes a grupos empresariales con varias sociedades o países, cuando dos comerciales se pisan la misma cuenta sin saberlo o cuando dirección pregunta cuánto facturas a un grupo y nadie sabe sumar.

## Para qué sirve

Sin jerarquía, un grupo con seis sociedades son seis empresas sueltas en el CRM. El informe de clientes cuenta seis, el de pipeline no ve que hay tres oportunidades abiertas con el mismo comprador y cada filial puede tener un comercial distinto que no sabe lo que hacen los demás. Es una de [las señales de que tu CRM está frenando las ventas](/blog/senales-crm-frena-ventas).

Hecho a mano, el trabajo se cae en tres sitios. Se agrupa por nombre parecido y se cuelgan del grupo franquicias y distribuidores que compran por su cuenta. Se confunde filial con duplicado y se fusionan registros que debían quedar separados. Y se monta la jerarquía sin decidir dónde vive cada oportunidad, así que el consolidado suma la de la matriz y la de la filial.

Un prompt suelto acelera el primer error: el asistente ve "Acme Iberia" y "Acme Logistics", las junta con total seguridad y no te dice en qué se basó.

## Cómo trabaja

Primero normaliza dominios y nombres en columnas nuevas, sin tocar el original. Si tu export tiene nombres y webs muy sucios, conviene pasar antes la skill de [normalizar nombres de empresa y dominios](/skills/normalizar-nombres-empresa-dominios).

Después separa los duplicados de los familiares. Mismo CIF en la misma ubicación, o mismo dominio, país y ciudad, es la misma entidad y va a una lista aparte, que se resuelve con la skill de [deduplicación de contactos y empresas](/skills/deduplicar-contactos-empresas-crm). Mismo CIF en otra ciudad o dirección es una sede: no se fusiona, se cuelga de su sociedad. Distintas sociedades del mismo grupo y sus sedes son las que entran en la jerarquía.

Con lo que queda, detecta grupos por señales ordenadas de más a menos fuertes: CIF o vínculo ya cargado, misma raíz de dominio en distintos países, mismo nombre en distinto país y webs de marca que declaran pertenecer a un grupo. Cada vínculo lleva escrita la señal que lo sostiene y una confianza alta, media o baja.

Luego elige el padre de cada grupo. Si la matriz no existe en el CRM, propone crearla en vez de usar como padre a la filial más grande. Franquicias, distribuidores, participadas y empresas compradas hace poco van siempre a revisión manual con lo que hay que comprobar.

Al final fija las reglas de recuento: cada oportunidad en la entidad que firma, la matriz solo suma, y una decisión explícita sobre si los informes cuentan grupos o entidades. Ese orden existe porque cada paso evita un error que el siguiente no podría deshacer.

## Un ejemplo

```text
Usa la skill de jerarquía de cuentas y grupos de empresa.

Adjunto el export de empresas de nuestro CRM: ID, nombre,
dominio, país, propietario y CIF cuando lo tenemos. Vendemos
software de flotas a empresas de logística en España, Portugal
y Francia. Queremos ver el pipeline y la facturación por grupo
y que cada grupo tenga un solo comercial responsable.
Todavía no tenemos ningún vínculo de matriz cargado.
```

Lo que devuelve es un resumen de lo detectado, la tabla de jerarquía con el padre propuesto, el nivel, la señal y la confianza de cada registro, los registros de matriz que hay que crear, los casos dudosos con qué comprobar en cada uno, los duplicados apartados, los grupos donde hay varios propietarios y las reglas de consolidación adaptadas a ese uso. Los números y nombres que salgan dependen por completo de tu export.

## Cuándo no usarla

Si tu export no trae dominio ni CIF, la skill solo puede agrupar por nombre y casi todo acabará en revisión manual: compensa más completar antes esos campos. Si vendes a pymes que casi nunca forman parte de un grupo, el trabajo no te va a devolver gran cosa. Y no sustituye una comprobación societaria cuando de la jerarquía dependen comisiones o facturación: en ese caso, los vínculos de confianza media o baja tiene que confirmarlos alguien con acceso a la información real del cliente.
