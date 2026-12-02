---
name: caida-trafico-organico
description: Diagnostica por qué ha bajado el tráfico orgánico de un sitio comparando dos periodos de Google Search Console y GA4. Descarta primero que sea un problema de medición, descompone la caída en impresiones, posición y CTR, lee la forma de la curva para fijar la fecha de inicio, y segmenta por URL, sección, marca, país y dispositivo para saber si el problema es local o de todo el sitio. Devuelve hipótesis ordenadas por clics explicados, cada una con su evidencia a favor y en contra y con la comprobación concreta que la confirma o la descarta. Úsala cuando pidan saber por qué ha bajado el tráfico orgánico, por qué han caído las visitas de Google, analizar una caída de clics en Search Console, investigar si una caída es por una actualización del algoritmo o diagnosticar una bajada de posiciones.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/caida-trafico-organico
---

# Diagnóstico de caída de tráfico orgánico

Esta skill entrega el diagnóstico de una caída de tráfico orgánico: separa si es un problema de medición, de demanda, de ranking, de clics, técnico o de una sección concreta, y devuelve hipótesis ordenadas con la comprobación de cada una. No ejecuta cambios, no toca la web y no promete recuperación.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de Search Console por consulta y página**, de dos periodos de la misma duración: el de la caída y el tramo anterior. Columnas: clics, impresiones, CTR y posición media.
2. **Export de Search Console por fecha**, con clics e impresiones diarios del histórico que tengas. Es el que da la forma de la curva.
3. **Export de GA4** de sesiones de búsqueda orgánica por página de destino, de los mismos dos periodos.
4. **Dominio, país, idioma** y qué vende la empresa y a quién, en una frase.
5. **Qué ha pasado en la web**: publicaciones, rediseños, migraciones, cambio de CMS o de plantilla, cambios en el banner de consentimiento o en el etiquetado. Las fechas aproximadas valen.

Opcional y muy útil: el mismo periodo del año anterior, los exports por país y por dispositivo, el informe de cobertura o indexación, la lista de URLs comerciales y acceso a la web para comprobar cosas.

Si solo te dan GA4, dilo en la primera línea: con GA4 se ve que baja, no por qué. Sin impresiones ni posiciones no se puede separar demanda de ranking. Trabaja con lo que haya, marca lo que no se puede concluir y pide lo que falta.

## Proceso

### Paso 1. Fija qué caída estás mirando

Escribe la caída en una frase con número y fecha antes de buscar causas: qué métrica, cuánto, desde cuándo y comparada con qué.

- Comprueba hasta qué día hay datos consolidados en cada fuente. Los días más recientes suelen estar incompletos, y una caída que solo afecta a los últimos días puede ser eso y nada más.
- Los dos periodos tienen que tener la misma longitud y un reparto parecido de días laborables. En B2B, dos festivos de diferencia ya mueven la cifra.
- Si comparas contra el periodo inmediatamente anterior y el negocio tiene estacionalidad, añade la comparación interanual. Sin ella, agosto siempre parece una catástrofe.

Error típico: dar por buena la caída que alguien vio en un panel sin saber qué filtro tenía ese panel.

### Paso 2. Descarta medición antes que SEO

Cruza Search Console con GA4 en los mismos días:

- **Search Console mantiene clics y GA4 pierde sesiones**: no es SEO, es medición. Revisa etiquetas que dejaron de dispararse, cambios en el consentimiento, filtros de la propiedad, un stream nuevo, redirecciones que pierden parámetros o tráfico que se está contando como directo o referral.
- **Las dos pierden en proporciones parecidas**: la caída es real, sigue adelante.
- **Search Console pierde y GA4 no**: comprueba si GA4 está metiendo en orgánico cosas que no lo son.

Las dos herramientas nunca cuadran al dedillo, porque no miden lo mismo. Lo que importa aquí no es el nivel, es la dirección: si una baja y la otra no, el problema está entre medias.

### Paso 3. Descompón en impresiones, posición y CTR

Los clics salen de cuántas veces apareces y de cuántas veces te clican. Compara los dos periodos y clasifica:

- **Impresiones abajo y posición media estable**: demanda o cobertura. O te buscan menos, o apareces para menos consultas.
- **Impresiones estables y posición media peor**: ranking.
- **Impresiones y posición estables y CTR abajo**: la página de resultados ha cambiado o tu snippet ya no se clica.
- **Todo abajo a la vez**: lo más probable es técnico o de todo el sitio. Salta al paso 5 antes que al 4.

Para separar demanda de cobertura, cuenta cuántas consultas distintas generan impresiones en cada periodo. Si las impresiones bajan pero el número de consultas se mantiene, es demanda. Si desaparecen consultas enteras, es cobertura y hay páginas que han dejado de aparecer.

Cuidado con la posición media: es una media sobre impresiones, así que puede "mejorar" solo porque has perdido las impresiones de las consultas en las que ibas peor.

### Paso 4. Lee la forma de la curva

Con el export diario:

- **Acantilado en uno o dos días**: algo cambió ese día. Despliegue, migración, actualización del buscador o acción manual. Busca qué pasó en la web en esa fecha, es la pista más fuerte que vas a tener.
- **Escalón que baja y se queda plano**: cambio estructural. Plantilla nueva, cambio de URLs, un bloque de páginas que desapareció.
- **Deriva lenta de semanas o meses**: competencia, contenido que envejece, posiciones que se escurren. No hay un culpable, hay un proceso.
- **Dientes de sierra con tendencia plana**: ruido. Eso no es una caída, y decirlo también es un resultado.

Pon la fecha de inicio exacta en el informe. Sin fecha no hay diagnóstico, hay opiniones.

### Paso 5. Segmenta para saber si es local o de todo el sitio

Calcula la pérdida de clics por URL y por carpeta de primer nivel, y ordénala por cuánto aporta a la pérdida total.

- Si **el 70% o más de la pérdida cabe en menos de diez URLs**, es un problema local: ve a esas páginas.
- Si la pérdida está **repartida en cientos de URLs** en proporción parecida, es un problema de sitio: técnico, de plantilla o de cómo se valora el dominio entero.
- **Separa marca y no marca.** La marca que cae es notoriedad o campañas apagadas, no SEO. Mezcladas, el diagnóstico sale mal siempre.
- **Separa por país y dispositivo** si tienes los datos. Solo en móvil apunta a plantilla. Solo en un país, a hreflang, a un competidor local o a un cambio de resultados en ese mercado.
- **Separa comercial de blog.** Perder 10.000 clics de artículos informacionales y perder 200 de la página de precios no es la misma caída. Pondera por valor y dilo.

### Paso 6. Técnico, solo lo que tumba tráfico

No hagas una auditoría entera. Comprueba lo que puede explicar una caída:

- ¿Las URLs que perdieron siguen indexadas? Si han salido del índice, el diagnóstico termina ahí.
- robots.txt y meta robots: un disallow o un noindex que se coló en un despliegue.
- Migración o cambio de URLs: que las antiguas que traían clics redirijan con 301 a su equivalente, no a la home.
- Canonical apuntando a otra página, hreflang roto, paginación.
- Errores de servidor o caída de rendimiento sostenida en esas fechas.
- Contenido: páginas reescritas, recortadas, movidas o puestas detrás de un formulario.

Si no tienes acceso a la web, deja estas comprobaciones como tareas con el dato exacto que hay que mirar y márcalas como no verificadas.

### Paso 7. Monta las hipótesis y ordénalas

Cada hipótesis se escribe con seis cosas: qué afirma en una frase, la evidencia a favor con los números del export, la evidencia en contra, la confianza (alta, media o baja), la comprobación concreta que la confirma o la tumba, y qué se hace en cada caso.

La evidencia en contra no es opcional. Si no la has buscado, lo que tienes es una corazonada con tabla.

Ordena por clics que explica cada hipótesis y, a igualdad, por lo barato que sea comprobarla.

Una caída grande casi siempre tiene dos o tres causas sumadas. Si una sola explica el 100% de la pérdida, desconfía y vuelve al paso 5. Y no cierres con "ha sido una actualización del algoritmo" si no puedes enseñar la fecha, el perfil de la caída y qué secciones se llevaron el golpe: es la conclusión más usada y la menos comprobada.

## Qué entregas

1. **Veredicto** en cinco líneas: métrica, caída en absoluto y en porcentaje, fecha de inicio, tipo de caída (medición, demanda, ranking, CTR, técnica o seccional) y la hipótesis número uno.
2. **Tabla de descomposición**: clics, impresiones, CTR, posición media y número de consultas distintas, con periodo A, periodo B, variación absoluta y porcentual.
3. **Curva**: forma, fecha de inicio y los días con cambio brusco.
4. **Pérdida por sección** y **top 20 de URLs**: clics A, clics B, pérdida, porcentaje de la pérdida total, impresiones A y B, posición media A y B y tipo de página.
5. **Cortes de control**: marca contra no marca, y país y dispositivo si hay datos.
6. **Tabla de hipótesis**: hipótesis, clics que explica, evidencia a favor, evidencia en contra, confianza, comprobación y acción si se confirma.
7. **Plan de comprobación** ordenado: qué se mira primero, quién lo mira y con qué dato se decide.
8. **Lo que no se puede saber** con estos datos, y qué export o acceso lo resolvería.

## Reglas

- No inventes clics, impresiones, posiciones ni volúmenes de búsqueda. Si un dato no está en el export, no existe en el informe.
- No inventes nombres de informes, menús ni límites de Search Console o de GA4. Describe lo que el usuario exporta o pega, y si algo depende de la herramienta, pide que lo compruebe él.
- No atribuyas la caída a una actualización del buscador sin la fecha y el patrón delante. Si lo haces, márcalo como "[supuesto]".
- Marca con "[supuesto]" toda conclusión que no salga de los datos: lo que venga de abrir la web, de lo que te han contado o de lo que suele pasar.
- No des por real una caída sin haber cruzado las dos fuentes. La mitad de las caídas urgentes son de medición.
- No mezcles consultas de marca con el resto al calcular la pérdida.
- No prometas recuperación, ni plazos, ni cuántos clics vuelven. Di qué se comprueba, qué se hace y cuándo se podrá leer el resultado.
- Si los periodos son cortos, no hay interanual o falta una de las dos fuentes, dilo en el veredicto, no en una nota al final.
