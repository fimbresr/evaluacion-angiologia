# Digitalización de Encuesta de Satisfacción Control Inc.

## Objetivo

Digitalizar en HTML, CSS y JavaScript la hoja tamaño carta del archivo `Encuesta de Satisfaccion Control Inc.pdf`, conservando su estructura visual, contenido, jerarquía y distribución. La versión web debe permitir capturar respuestas y producir una impresión equivalente al formulario original.

## Alcance

- Crear una aplicación independiente en `encuesta-control-inc/` para no modificar la aplicación médica existente en la raíz.
- Reproducir el encabezado con logotipo, título y campos de identificación.
- Reproducir la selección del servicio, la escala de satisfacción, las preguntas 1 a 10, las matrices de calificación, las respuestas Sí/No y el espacio de opinión abierta.
- Mantener una hoja tamaño carta centrada en pantalla y optimizada para impresión.
- Añadir debajo de la hoja tres controles: `Imprimir`, `Guardar como PDF` y `Limpiar formulario`.

## Enfoques considerados

1. Reconstrucción semántica con HTML y CSS: permite una captura real, conserva la estructura y ofrece impresión controlada. Es el enfoque seleccionado.
2. PDF como imagen de fondo con controles superpuestos: ofrece gran similitud visual, pero es frágil, poco accesible y difícil de mantener.
3. PDF incrustado en el navegador: conserva el original, pero no constituye una digitalización web editable.

## Arquitectura

- `index.html`: contenido semántico del formulario y controles interactivos.
- `styles.css`: reproducción visual, tamaño carta, tablas, tipografía, estados de selección y reglas `@media print`.
- `app.js`: selección exclusiva de opciones, impresión, guardado mediante el diálogo nativo y limpieza confirmada.
- Recursos gráficos locales extraídos o derivados del PDF únicamente cuando sean necesarios para conservar la identidad visual.

No se añadirá backend, almacenamiento remoto ni envío de información.

## Comportamiento

- Las casillas de servicio permiten seleccionar una o ambas opciones, como en el documento impreso.
- Cada pregunta de calificación permite una sola respuesta entre 1 y 5.
- Cada grupo Sí/No permite una sola respuesta.
- Los campos superiores y la opinión abierta aceptan texto; la fecha usa controles separados para reproducir el diseño original.
- `Imprimir` abre la impresión del navegador.
- `Guardar como PDF` abre la impresión con una indicación breve para elegir el destino PDF, ya que los navegadores no permiten seleccionar automáticamente ese destino.
- `Limpiar formulario` solicita confirmación y elimina todos los datos capturados.
- Los tres botones y cualquier aviso auxiliar se ocultan al imprimir.

## Fidelidad y adaptación

La vista de escritorio conservará la proporción de una hoja carta. En pantallas pequeñas se permitirá desplazamiento horizontal o una reducción proporcional sin reordenar el formulario, para no alterar la estructura solicitada. La impresión se fijará a tamaño carta, sin márgenes externos del navegador cuando sea posible.

## Manejo de errores y privacidad

- No se recopilarán ni transmitirán datos.
- La limpieza requiere confirmación para evitar pérdida accidental.
- Si el navegador no admite alguna característica de impresión, se mantendrá disponible el diálogo nativo como alternativa.

## Verificación

- Comparación visual entre una captura de la página HTML y el PDF renderizado.
- Pruebas automatizadas de exclusividad de respuestas, limpieza y acciones de impresión.
- Validación de HTML, sintaxis JavaScript y reglas de impresión.
- Revisión Sweeper para eliminar residuos del cambio.
- Revisión Maintainer de seguridad, validación, robustez y rendimiento con veredicto `LISTO` o `BLOQUEADO`.

## Criterios de aceptación

1. La encuesta digital contiene todos los textos, campos y opciones del PDF en el mismo orden.
2. La estructura visual reproduce encabezado, tablas, bordes, colores y proporciones del original.
3. Todos los controles aceptan respuestas y respetan su agrupación.
4. Los tres botones funcionan y no aparecen en la impresión.
5. La aplicación original de la raíz permanece intacta.
6. Las verificaciones automatizadas y visuales terminan sin defectos críticos.
