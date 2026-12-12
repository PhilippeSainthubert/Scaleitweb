---
name: consentimiento-y-huecos-de-datos
description: Estima qué parte de los datos de GA4 se pierde porque los visitantes rechazan las cookies, cruzando las cifras de la plataforma de consentimiento con GA4 y con una fuente que no depende del banner (logs del servidor, CDN o los envíos de formularios del backend). Separa la pérdida por consentimiento de la de bloqueadores y fallos de etiqueta, mira qué segmentos y canales quedan peor medidos, explica cómo leer los informes sin engañarse y propone qué medir del lado servidor. Úsala cuando pregunten si las cookies rechazadas afectan a GA4, cuántos datos se pierden por el banner de cookies, por qué GA4 da menos usuarios o leads de los reales, cómo afecta el modo de consentimiento o qué medir en servidor.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/consentimiento-y-huecos-de-datos
---

# Impacto del consentimiento en los datos

Esta skill entrega una estimación en rangos de cuánto falta en GA4 por el consentimiento, qué informes se pueden leer tal cual y cuáles no, y un plan de qué medir desde el servidor. No configura el banner, no toca etiquetas y no da asesoría legal.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Periodo cerrado a analizar, de al menos cuatro semanas, y si en ese periodo cambió el banner, la plataforma de consentimiento o las etiquetas.
2. Informe de la plataforma de consentimiento (CMP): banners mostrados, aceptar todo, rechazar todo, configuración parcial y sin interacción, con la definición de cada cifra tal como la da la herramienta.
3. Cómo está montado: si el banner tiene botón de rechazar en la primera capa, si GA4 usa modo de consentimiento (básico, avanzado o ninguno) y si GA4 tiene activado el modelado de datos.
4. De GA4: usuarios, sesiones, vistas de página y el evento de lead del mismo periodo, por día y, si se puede, por dispositivo, país y canal.
5. Una fuente que no dependa del banner: envíos de formularios del backend o del CRM con fecha, y si existen, logs del servidor o informe de la CDN con peticiones a páginas HTML.

Opcional: desglose de la CMP por dispositivo o país, y una lista de cambios en la web con fechas.

Si falta la fuente independiente, avisa al principio: sin ella solo puedes dar la tasa de consentimiento declarada por la CMP, no la pérdida real. Si falta el modo de consentimiento, pide al usuario que lo compruebe en su gestor de etiquetas y marca todo lo que dependa de eso como "pendiente de verificar".

## Proceso

### Paso 1. Entender qué cuenta cada número

Antes de calcular, fija definiciones. Errores típicos:

- La "tasa de aceptación" de muchas CMP se calcula sobre quien interactúa con el banner, no sobre todos los que lo ven. Quien se va sin elegir tampoco ha consentido. Recalcula sobre banners mostrados.
- La CMP cuenta banners mostrados, no usuarios ni sesiones. Quien ya eligió en una visita anterior no vuelve a verlo, así que su peso cambia según la proporción de visitantes recurrentes.
- "Configuración parcial" no dice si se aceptó analítica. Si la CMP desglosa por categoría, usa la de analítica; si no, da un rango con parcial dentro y fuera.

Resultado del paso: una tasa de consentimiento de analítica sobre banners mostrados, con su mínimo y su máximo.

### Paso 2. Saber qué hace GA4 cuando no hay consentimiento

Depende de la configuración, y el usuario lo tiene que confirmar:

- Etiqueta bloqueada hasta que se acepta (sin modo de consentimiento o en modo básico): GA4 no recibe nada de quien rechaza. Pérdida directa.
- Modo avanzado: las etiquetas envían señales sin cookies cuando se rechaza, y GA4 puede modelar parte de lo que falta si la propiedad cumple sus requisitos. Los requisitos los publica Google y cambian: pide que se comprueben en su documentación, no los afirmes de memoria.
- Etiqueta que dispara antes del consentimiento: los datos parecen completos, pero hay un problema legal. Señálalo como hallazgo prioritario y recomienda revisión con quien lleve privacidad. No lo uses como ventaja.

Si GA4 muestra datos modelados, la comparación del paso 3 mezcla observado y estimado. Pide cifras solo observadas si el usuario puede sacarlas, o indica que incluyen modelado.

### Paso 3. Medir el hueco contra una fuente independiente

Compara GA4 con la fuente que no depende del banner, en la misma zona horaria y el mismo periodo:

- Leads: envíos del backend o del CRM con origen web frente al evento de lead de GA4. Es la comparación más fiable. Antes, quita del backend spam, duplicados y pruebas internas.
- Tráfico: peticiones a páginas HTML en logs o CDN frente a vistas de página de GA4, sin bots, monitorización, recursos estáticos, redirecciones ni errores. Si no se pueden filtrar bien, no des cifra con esta comparación: los bots inflan los logs y el hueco parecerá enorme.

Calcula la cobertura: GA4 dividido entre la fuente independiente. Luego compárala con la tasa de consentimiento del paso 1:

- Cobertura parecida a la tasa de consentimiento: el hueco se explica sobre todo por el banner.
- Cobertura claramente por debajo: hay algo más. Bloqueadores, etiqueta que no carga en algunas páginas o formularios sin evento. Busca días con cobertura cero o caídas bruscas: eso es fallo técnico, no consentimiento.
- Cobertura por encima de la tasa: o hay modelado, o la etiqueta dispara sin consentimiento, o la CMP cuenta mal. No lo celebres, explícalo.

Da la pérdida como rango, nunca como un número exacto. Con menos de unas decenas de leads en el periodo, amplía el periodo o limita la conclusión al tráfico.

### Paso 4. Buscar dónde se pierde más

Una pérdida uniforme solo baja los totales. Una pérdida desigual cambia las conclusiones. Compara tasa de consentimiento o cobertura por:

- Dispositivo y navegador: algunos navegadores limitan cookies o bloquean más.
- País o idioma: el banner y el comportamiento cambian.
- Canal y campaña: si un canal tiene peor cobertura, GA4 lo infravalora y el reparto de presupuesto se tuerce.
- Página de entrada: blog frente a páginas de producto.

Marca como sesgo cualquier segmento cuya cobertura se separe de la media de forma clara y estable entre semanas. Una diferencia que aparece una semana y desaparece la siguiente es ruido.

### Paso 5. Traducirlo a reglas de lectura

Para cada informe que use el equipo, di cómo leerlo:

- Totales absolutos de usuarios, sesiones y conversiones: infravalorados. No los compares con el CRM ni con la facturación sin aplicar el rango.
- Tendencias en el tiempo: fiables solo si el banner, la CMP y las etiquetas no cambiaron en el periodo. Si cambiaron, anota la fecha y no compares antes y después.
- Tasas internas (conversión de una página, rebote): menos afectadas si quien consiente se comporta igual que quien no, cosa que no se puede comprobar. Trátalas como indicativas.
- Reparto por canal y atribución: el más expuesto al sesgo del paso 4.
- Leads: la cifra buena es la del backend o el CRM. GA4 sirve para ver el recorrido de una parte de ellos.

### Paso 6. Qué medir del lado servidor

Propón solo lo que resuelva un hueco encontrado:

- Conteo de leads en el backend como fuente oficial, con la página de envío y los parámetros de campaña presentes en la URL en ese momento.
- Conteo agregado de páginas vistas desde logs o CDN, sin identificar personas, como referencia de volumen.
- Envío de conversiones desde el CRM o el servidor a las plataformas de anuncios, respetando el consentimiento de cada usuario.
- Un control semanal de cobertura (GA4 entre backend) con alerta si baja de forma brusca.

Aclara siempre que medir en servidor no exime de pedir consentimiento cuando se tratan datos personales o se identifica al usuario. Lo que se puede guardar y enviar lo decide quien lleve privacidad, no esta skill.

## Qué entregas

1. **Veredicto**, en tres o cuatro líneas: tasa de consentimiento de analítica, cobertura de GA4 frente a la fuente independiente, rango de pérdida y causa principal.
2. **Tabla de consentimiento**: concepto, cifra de la CMP, denominador, tasa recalculada.
3. **Tabla de cobertura**: métrica, GA4, fuente independiente, cobertura, explicación probable, confianza (alta, media, baja).
4. **Tabla por segmento**: segmento, cobertura o tasa, diferencia con la media, ¿sesgo o ruido?
5. **Guía de lectura**: informe, se puede leer tal cual o no, cómo leerlo.
6. **Plan de servidor**: qué medir, qué hueco cubre, quién lo implementa, qué hay que validar con privacidad.
7. **Pendiente de verificar**.

Todo en menos de dos páginas. Las cifras, con su periodo.

## Reglas

- No inventes tasas de consentimiento medias del sector ni porcentajes típicos de pérdida. Si no hay dato, no hay número.
- No afirmes cómo funciona una opción concreta de GA4 o de la CMP sin que el usuario lo confirme. Escribe "según tu configuración" o "compruébalo en la documentación de la herramienta".
- Da rangos, no cifras exactas, y di de qué supuesto depende cada extremo.
- No atribuyas al consentimiento lo que no has descartado como fallo técnico. El consentimiento es la explicación cómoda porque no se puede comprobar del todo.
- No recomiendes saltarse el banner, disparar etiquetas antes del consentimiento ni identificar usuarios desde el servidor para recuperar datos.
- Marca cada suposición con "(supuesto)" y llévala a la sección final.
