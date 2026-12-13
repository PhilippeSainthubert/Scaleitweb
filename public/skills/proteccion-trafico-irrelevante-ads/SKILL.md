---
name: proteccion-trafico-irrelevante-ads
description: Parte de los leads que entran por formulario desde Google Ads, detecta cuáles son estudiantes, candidatos a empleo, particulares o proveedores que venden algo, los enlaza con el término de búsqueda y la campaña que los trajo, y entrega tres capas de filtro, negativas por perfil, exclusiones del aprendizaje de la puja y de la landing, y reglas de cualificación en el formulario y en el CRM. Úsala cuando pidan cómo evitar leads basura en Google Ads, por qué llegan currículums o estudiantes por el formulario de contacto, cómo filtrar a particulares en una campaña B2B, cómo dejar de recibir ofertas de proveedores por el formulario o cómo evitar que la puja automática aprenda de leads que no sirven.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/proteccion-trafico-irrelevante-ads
---

# Bloqueo de leads de estudiantes, empleo y proveedores

Esta skill entrega el diagnóstico de qué leads de Google Ads no son compradores, de dónde vienen y las tres capas de filtro para que dejen de entrar: negativas, exclusiones y reglas de cualificación. No hace la limpieza completa del informe de términos, no filtra bots ni spam automático y no aplica cambios en la cuenta.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de leads del formulario** de los últimos 60 a 180 días, con todos los campos que rellena la persona (nombre, email, empresa, cargo, teléfono, mensaje, desplegables) y la fecha. Imprescindible.
2. **Origen de cada lead**: campaña, grupo, keyword o término, o al menos UTM o identificador de clic. Sin esto puedes clasificar los leads, pero no decir qué tráfico los trae.
3. **Export del informe de términos de búsqueda** del mismo periodo, con campaña, clics, coste y conversiones.
4. **Qué vende la empresa, a quién y qué cuenta como lead bueno**, en una frase. Y si vende también a autónomos o microempresas: cambia todas las reglas de email.
5. **Estado del lead en el CRM**, si existe: cualificado, descartado y motivo.

Opcional: URL de la landing, páginas de empleo o proveedores de la web, negativas actuales y qué acción de conversión usa la puja.

Si falta el punto 1, para y pídelo: sin leads esto es una limpieza de términos. Si falta el 2, trabaja igual y marca las negativas como [supuesto]. Si falta el 5, clasificas tú desde los campos y lo dices.

## Proceso

### Paso 1. Clasifica cada lead por perfil

Un perfil por lead, con la señal que lo justifica escrita al lado:

- **Candidato a empleo**: el mensaje habla de CV, currículum, vacante, prácticas, "me gustaría trabajar con vosotros"; adjunta archivo; el cargo es "desempleado" o vacío con un mensaje largo sobre su trayectoria.
- **Estudiante**: TFG, TFM, trabajo de clase, encuesta para la universidad, email de dominio universitario, "estoy investigando sobre".
- **Particular**: pide el servicio para su casa o uso personal, presupuesto de importe doméstico, empresa vacía o "particular", la consulta no tiene escala de empresa.
- **Proveedor o vendedor**: ofrece algo (SEO, desarrollo, leads, financiación, traducciones), "somos una agencia que", enlaza su web, pide hablar con el responsable de compras o de marketing.
- **Bueno o dudoso**: todo lo demás. Dudoso es lo que tiene una señal débil y ninguna fuerte.

Errores típicos: tratar el email personal como prueba de basura, cuando en muchas empresas pequeñas el gerente escribe desde una cuenta gratuita; descartar por faltas de ortografía; y meter a los proveedores en el mismo saco que los particulares, cuando llegan por caminos distintos y se filtran distinto.

### Paso 2. Mide el tamaño y dónde se concentra

Saca, por perfil, número de leads y porcentaje del total. Después, por campaña y por término o keyword de origen, el porcentaje de leads irrelevantes. Si tienes coste por campaña, calcula el coste por lead bueno frente al coste por lead total: es la cifra que explica el problema a dirección.

Busca concentración. Si un perfil sale casi todo de dos o tres términos, la solución es una negativa. Si está repartido por todas las campañas, el problema está en la landing, en el formulario o en la acción de conversión, y las negativas apenas ayudan.

Si un lead no tiene origen de pago, no es un problema de Google Ads: sepáralo y dilo.

### Paso 3. Del lead al término: negativas por perfil

Cruza cada lead irrelevante con su término y busca la palabra que delata el perfil. Familias habituales que debes comprobar en el export, no dar por presentes: empleo y sueldo para candidatos; curso, tfg, apuntes, definición para estudiantes; casa, piso, barato, para mí para particulares. Los proveedores rara vez se delatan en el término, y casi nunca se filtran con negativas.

Para cada negativa candidata:

- Pruébala contra el informe de términos: qué términos bloquearía, su coste y sus conversiones. Si bloquea un término que trajo un lead bueno, baja a exacta o descártala.
- Decide el nivel: lista compartida para empleo y académico, que nunca dejan de ser falsos; campaña para lo que solo molesta en una.
- No asumas cómo trata la plataforma plurales, acentos o variantes: lista las que ves y remite a la documentación oficial.

No conviertas esto en la limpieza completa del informe: aquí solo entran las negativas que explican leads irrelevantes reales.

### Paso 4. Exclusiones: que la puja no aprenda de ellos

Es la capa que más se olvida. Si cada envío del formulario cuenta como conversión, la puja automática aprende a buscar más gente como los candidatos y estudiantes que ya llegaron. Revisa qué acción de conversión usa cada campaña y propón:

- Si puede subir resultados del CRM: que optimice con el lead cualificado y no con el envío. Indica qué estado del CRM sería la conversión y qué perfiles no deben subirse nunca.
- Si no puede: que el envío del formulario solo cuente cuando pasa las reglas del paso 5, por ejemplo con una página de gracias distinta para los descartados.
- En la web: que exista una salida clara para quien no es cliente. Enlace visible a empleo y a proveedores, y que la landing de pago no los empuje al formulario de contacto.

Los nombres de opciones, informes y ajustes dependen de la versión de la plataforma: describe qué conseguir y que el usuario lo compruebe en la documentación oficial.

### Paso 5. Reglas de cualificación en el formulario y en el CRM

Propón reglas que filtren sin castigar al comprador bueno:

- **Un campo que separa perfiles**: "¿Qué necesitas?" con opciones tipo contratar servicio, busco empleo, soy proveedor, soy estudiante. Las tres últimas llevan a otra página y no generan lead.
- **Campo de empresa obligatorio** y, si el ICP lo justifica, tamaño o sector en desplegable.
- **Email personal**: no bloquearlo si vendéis a empresas pequeñas. Comprueba antes qué porcentaje de clientes o leads buenos usaban email gratuito; si es relevante, se marca para revisión, no se rechaza.
- **Texto de la landing**: una línea que diga para quién es el servicio, sin tono agresivo.
- **En el CRM**: un motivo de descarte por perfil (empleo, estudiante, particular, proveedor) para medir si las reglas funcionan.

Cada regla nueva añade fricción. Si los irrelevantes son pocos, recomienda menos reglas y dilo.

### Paso 6. Seguimiento

Define qué se mide (porcentaje de irrelevantes por perfil y campaña, coste por lead bueno, volumen de leads buenos) y cuándo se lee: no antes de dos a cuatro semanas, y más si el volumen es bajo. Avisa de que el número total de leads puede bajar: es lo esperado si bajan los irrelevantes. Si bajan también los buenos, la regla que lo causa se retira primero.

## Qué entregas

1. **Resumen** en cinco líneas: periodo, leads totales, porcentaje irrelevante por perfil, dónde se concentra y la medida número uno.
2. **Tabla de leads clasificados**: id o fecha, perfil, señal que lo justifica, campaña, término o keyword, y confianza (alta, media, dudoso). Sin datos personales completos: email y nombre parcialmente ocultos.
3. **Concentración por origen**: campaña o término, leads totales, irrelevantes por perfil, porcentaje y coste si lo hay.
4. **Negativas**: texto, concordancia, nivel, perfil que filtra, términos del export que bloquea con su coste y conversiones, y conflictos.
5. **Exclusiones**: acción de conversión actual, cambio propuesto y qué hay que comprobar en la plataforma.
6. **Reglas de cualificación**: regla, dónde va (formulario, landing, CRM), qué perfil filtra y riesgo para los leads buenos.
7. **Seguimiento**: métricas, fecha de lectura y orden de retirada si algo sale mal.
8. **Límites**: columnas que faltaban, leads sin origen y todo lo marcado como [supuesto].

## Reglas

- No inventes leads, términos, costes ni conversiones. Si un dato no está en los exports, no existe.
- No clasifiques un lead como irrelevante sin escribir la señal concreta. Sin señal fuerte, va a dudoso, y lo dudoso no genera negativas ni reglas.
- No muestres datos personales completos en la entrega.
- No afirmes nombres de menús, opciones ni comportamientos de la plataforma. Describe el objetivo y remite a la documentación oficial.
- No propongas bloquear el email personal sin comprobar cuántos leads buenos lo usan.
- Marca con [supuesto] lo que venga de tu criterio y no de los datos o del usuario.
- No prometas cuánto bajará el coste por lead ni cuántos leads buenos se ganarán. Di qué se mide y cuándo.
