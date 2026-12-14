# Factor Phone · Orbis V4 · Verificación del 13 de diciembre de 2026

Fuente de requisitos: FACTOR_PHONE_ORBIS_MASTER_PROMPT_V4.txt, 16 secciones. Intervención sobre 1.5 y refinamiento V2 fase B. Respaldo de recuperación Factor_Phone_1_5_Admin.zip. Carpeta sin Git. Se conservaron las 45 fotos originales, logo, PNG maestro, carrito y administración local. El derivado de presentación WebP usa el mismo contorno y queda separado del original. SHA-256 del PNG maestro: 862C19A1D1F76A779FB1A4AC305D486BFB8330F9E49CEB809516A6EEEE27971F.

## Fases y archivos

- A. Inspección del PNG, máscaras, política de bienvenida, CSS compartido, rutas y modelo de catálogo. Se reutilizó la línea base y las capturas de V2 fase A.
- A.1/A.2. globals.css, product-detail.module.css, system.css y comparación. Fondo #FAF9FC, superficie #FFFFFF, texto #15121C, secundario #706B7A, borde #E8E5EF, acción #7C3AED, énfasis #4C1D95, lavanda #C4B5FD y borde funcional #80768D. Logo original sobre cabecera oscura para legibilidad. Rojo, verde y ámbar siguen disponibles para estados semánticos. Familias declaradas desde Google Fonts, con pesos solicitados sin negrita sintética. La descarga no se pudo completar en Edge de ensayo. Fallback documentado abajo.
- B/C. page.tsx, layout.tsx, assistant-face.tsx, shopping-assistant.tsx y su módulo, store-intro.tsx y su módulo, orbis-poster.css. Orbis persistente mediante el layout, etapa a la izquierda y bienvenida a la derecha. En móvil se apilan. Párpados independientes por recorte superior/inferior y keyframes por ojo. Poster embebido y derivado WebP para que el primer fotograma no enseñe solo las máscaras. La luz y los gestos se animan sin modificar el PNG. El estado reducido omite la espera.
- D/E. use-assistant-motion.ts, orbis.ts, shopping-assistant.tsx, catalog-product.tsx y device-browser.tsx. Respuestas locales con datos de la variante, prioridades de diálogo, guía, ficha, búsqueda y reposo. La guía toma geometría de elementos reales y puede cancelarse. No compra, reserva ni llama a servicios de conversación. La vista rápida incluye acceso manual a Orbis. En móvil conserva el diálogo de producto y sitúa la conversación dentro de él. Se conservó System desde las opciones.
- F. ESLint, 21 pruebas de Node y compilación de Next con TypeScript. La prueba en Edge 158 usó Windows, perfil temporal, servidor local de producción, escala 1 y muestreo requestAnimationFrame. No equivale a rendimiento de GPU ni reproducción táctil física.

## Aceptación por requisito

| ID | Pruebas | Estado | Evidencia y límites |
|---|---|---|---|
| ORB-01 | T01 T02 T14 T19 | PARCIAL | Escenario izquierdo, texto a la derecha, composición apilada y accesos visibles. Falta recorrido con teclado de todos los accesos. |
| ORB-02 | T03 T04 T05 T17 T20 | PARCIAL | Captura Edge del primer estado dormido, transición instrumentada y espera reducida. Quedan red lenta, recurso ausente y revisión exhaustiva de sincronización. |
| ORB-03 | T06 | PARCIAL | Parámetros de apertura por ojo y máscaras. Se inspeccionó reposo/despertar. Falta documentar cada expresión en navegador. |
| ORB-04 | T07 T08 | PARCIAL | Cambios de contexto y seguimiento con amortiguación heredada. Falta recorrido de puntero, táctil e inactividad completo. |
| ORB-05 | T08 T09 | PARCIAL | Pregunta de batería comprobada dentro de la vista rápida. Queda verificar alternancia repetida de varias fichas y foco en móvil. |
| ORB-06 | T10 T11 T12 | PARCIAL | Catálogo, ofertas, comparación y búsqueda resaltados en Edge. Escape eliminó el contorno. Faltan todos los casos con destino oculto y navegación rápida. |
| ORB-07 | T09 T13 T17 | PARCIAL | Pruebas unitarias de intenciones, ausencia de datos y acciones comerciales. Prueba de batería en Edge. No hay API de IA. |
| ORB-08 | T01 T05 T12 T18 | PARCIAL | El mismo nodo de Orbis persistió de Inicio a Catálogo. Sistema excluido como antes. Falta matriz de navegación e interrupciones. |
| ORB-09 | T14 T15 T16 T17 T18 | PARCIAL | Sin desborde en Inicio a 320–1440 px. Movimiento reducido comprobado y pausa en el asistente. No hay medición de GPU ni lector de pantalla. |
| ORB-10 | T19 T20 | PARCIAL | Bienvenida exacta visible en escritorio y móvil, sin saludo textual en la capa de intro. Falta completar sincronía de mirada, teclado y omisión bajo red lenta. |
| ORB-11 | T21–T25 | PARCIAL | Identidad cromática aplicada. Activos originales conservados. Falta capturar todas las rutas y estados en condiciones equivalentes. |
| ORB-12 | T26–T28 | PARCIAL | Computados 600 en titular y 500 en búsqueda. Edge mostró Segoe UI de reserva, sin fuentes remotas cargadas. Falta verificar Space Grotesk y DM Sans renderizadas y zoom 200 %. |

## Matriz de ejecución

| Prueba | Estado | Observación |
|---|---|---|
| T01 | APROBADA | Un lanzador visible en Inicio, en el escenario solicitado. |
| T02 | PARCIAL | Catálogo y presupuesto presentes; la ruta al catálogo funciona. Recorrido completo por teclado pendiente. |
| T03 | APROBADA | Captura inicial con la esfera dormida y ojos cerrados, sin pantalla vacía intencional. |
| T04 | PARCIAL | Observación temporal y captura. Falta revisión detallada de toda la secuencia en red lenta. |
| T05 | PARCIAL | Nodo persistente y sin repetición. Falta matriz de aterrizaje para cada tamaño. |
| T06 | PARCIAL | Neutral y párpados cerrados observados. Las expresiones restantes requieren revisión individual. |
| T07 | NO VERIFICADA | Se conservó interpolación y añadió puntero táctil, sin ensayo físico ni secuencia completa. |
| T08 | PARCIAL | Vista rápida en varios tamaños. No se reparó el reajuste anterior de la retícula. |
| T09 | PARCIAL | Pregunta y respuesta de batería en contexto. Falta recorridos repetidos. |
| T10 | APROBADA | Solicitud textual resalta Catálogo y el enlace navega. Sinónimos en prueba unitaria. |
| T11 | PARCIAL | Resaltados los tres accesos. Menú oculto y destinos alternativos pendientes. |
| T12 | PARCIAL | Escape y cambio de guía probados. Faltan trayectorias de puntero e interrupciones. |
| T13 | PARCIAL | Pruebas de datos faltantes y rendimiento; no se alteraron datos comerciales. |
| T14 | PARCIAL | Página de inicio sin ancho excesivo en 320, 360, 390, 768, 1024, 1094 y 1440. Móvil emulado, no dispositivo físico. |
| T15 | PARCIAL | Movimiento reducido, Escape, nombre del lanzador y live region. Falta teclado completo y lector. |
| T16 | PARCIAL | Muestras rAF y geometría de introducción. Sin perfil de repintados ni medición de FPS de dispositivo. |
| T17 | PARCIAL | Sin coincidencia ni datos en pruebas unitarias. No se repitieron todas las fallas de red tras V4. |
| T18 | PARCIAL | 21/21, lint y build. Navegación a catálogo y vista rápida en Edge. No se revalidaron todas las rutas. |
| T19 | APROBADA | Texto exacto y dos zonas en escritorio. Apilado comprobado en móvil. |
| T20 | PARCIAL | Entrada visual y teclado Escape. Mirada, scroll y prueba de red pendiente. |
| T21 | PARCIAL | Tokens y composición comprobados en Inicio, catálogo, buscador, ficha rápida y diálogo. Rutas restantes pendientes. |
| T22 | APROBADA | Logo y PNG originales intactos, revisión del derivado y capturas de portada. |
| T23 | PARCIAL | Contrastes calculados: blanco/primario 5,70:1; secundario/fondo 4,92:1; blanco/hover 10,95:1; borde/fondo 4,09:1; lavanda/cabecera 10,02:1. No certifica conformidad WCAG global. |
| T24 | PARCIAL | Acciones y guía reconocibles en escritorio y móvil. Resta matriz de todos los estados. |
| T25 | PARCIAL | Se eliminó import tipográfico previo. Los cambios no añadieron dependencias. Falta comparación instrumental completa. |
| T26 | PARCIAL | 600/500 observados. Edge registró Segoe UI Semibold y cero FontFace cargados. |
| T27 | PARCIAL | Verificado ancho de Inicio y español legible con reserva. Zoom 200 % y datos largos en toda la tienda pendientes. |
| T28 | FALLIDA | Desde el entorno de ensayo no resolvieron los servidores de fuentes. Los estilos declaran las familias solicitadas con fallback y display=swap. No se empaquetaron WOFF2 no verificados. |

La vista rápida conserva la redistribución existente. Los defectos R14/R17 de la segunda intervención siguen registrados por separado. La intervención V4 no sustituye la auditoría V2. No se desplegó ni se modificaron bases privadas.


### Última ejecución

En Edge, la primera muestra del orbe dormido fue a 575 ms en el reloj de navegación, la entrada de la bienvenida se observó a 4889 ms y la tienda quedó disponible a 5893 ms. Transcurrieron 5,32 s entre la primera muestra y la tienda disponible. La última versión espera el fin de la animación del orbe para quitar el telón. El perfil contiene muestras y no se usa como cifra de FPS. Se cargaron además Catálogo, Ofertas, Comparar, Favoritos, Carrito y Contacto a 1094×1022. Se verificó el hash de las 45 fotos, logo y PNG de Orbis frente a 1.5. Las capturas y el registro temporal se adjuntan en la carpeta pruebas-visuales del ZIP.
