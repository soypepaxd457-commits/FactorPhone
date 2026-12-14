# Factor Phone · Refinamiento visual V2 · Fase A

Línea base de la versión local 1.5. Leídas las 21 secciones del complemento, la ficha, Visual Control, el maestro y el registro de la intervención anterior. Se conserva docs/FACTOR_PHONE_VISUAL_REPAIR_STATUS.md con los identificadores FP. Este registro añade R01–R24 y no cierra ninguno por inspección de código.

## Inventario y protección

Next.js App Router, React, CSS global y CSS Modules, SQLite local para administración y pruebas de compra, PostgreSQL para el modelo comercial existente. Rutas comprobadas en esta fase: Inicio, catálogo, ficha completa, comparador, ofertas y sugerencias. Vista rápida y asistente abiertos. Rutas adicionales a proteger en la regresión: carrito, administración, favoritos, contacto, legales, gamas y marcas. Activos protegidos: public/marca, referencias/visual y 45 fotos originales. Paleta de la versión 1.5: rojo #bb1425, negro #121212, marfil #f7f6f3, amarillo #ffdf77. Se mantienen Playfair Display e Inter. Sin Git en la carpeta. Referencia recuperable de fuentes: Factor_Phone_1_5_Admin.zip, verificado previamente. Su restauración no debe sustituir .factor-phone ni la base privada.

## Evidencia

- A1 · Capturas v2-base-*.jpg. Edge 158 sin interfaz en Windows, producción Next, 1094×1022, escala 1, red local sin limitación y perfil temporal. Google Fonts bloqueado para comparar con fuentes de reserva. La captura de Inicio se tomó tras finalizar la bienvenida. No se volvió a analizar el video.
- A2 · v2-intro-baseline.json. Tiempos en ms relativos a performance.now, muestreo agrupado por intervalos de 100 ms con requestAnimationFrame. Estado waiting desde la primera observación a 292 ms, playing a 1666 ms, primer orbe con opacidad positiva observado a 3818 ms, salida a 6678 ms. Duración muestreada de playing 5012 ms. Espera anterior observada 1374 ms. La primera imagen con opacidad positiva es una muestra, no el instante exacto. Confirmado un único orbe al final. La causa exacta de la espera previa aún debe medirse en B. No inferir FPS o CLS de estos datos.
- A3 · Vista rápida a 1094 px, segunda tarjeta desde Catálogo. Entró en dos columnas desde cuatro; scroll 0→52, coordenada x +81,25. La compensación de scroll conservó y=546 px. La vista rápida reduce el ancho de main al abrir y cambia la plantilla de grid en globals.css. No se completó V02.
- A4 · Catálogo sin desborde horizontal a 320, 360, 390, 768, 1024, 1094 y 1440 px. Sugerencia Samsung con tipo Marca para S. Footer al fondo en dos páginas cortas a 1094×1022. Validaciones parciales V01/V02/V03/V04/V06 y T06/T07/T09/T10/T11/T12/T13/T14. En B ampliar red lenta, recurso ausente, scroll reversible, historia de navegación y trazas. T17 anterior en TESTING.md (1.5, 19 pruebas); no se repitió antes de editar la interfaz.

## Incidencias

| Residual | Referencias | Tipo | Estado | Línea base y seguimiento |
|---|---|---|---|---|
| R01 | FP-ART-001/002 | V | PENDIENTE | Valoración abierta. Comparar portada, cabecera, tarjetas y ficha con las capturas A1. |
| R02 | FP-ART-003/004 | V | PENDIENTE | Roles repartidos entre tokens y valores locales. Conservar rojo y amarillo aprobados, negro, marfil y orbe original. |
| R03 | FP-TYPE-001/002/003 | V | PENDIENTE | Playfair Display e Inter configuradas en globals.css. Capturas con fuentes de reserva. Licencias y carga remota pendientes. |
| R04 | FP-LAYOUT-001/002 | V | PENDIENTE | En los siete anchos del catálogo no se reprodujo desborde; revisar ritmo y otras rutas. |
| R05 | FP-MOTION-009/010/011, FP-MICRO-001/002 | V/P | PENDIENTE | Temporizadores, CSS y posición por requestAnimationFrame identificados. Pendiente prueba de interrupciones. |
| R06 | FP-PERF-001/002/003/004 | H/P | PENDIENTE | Medida parcial del reloj de entrada, sin traza de cuadros ni prueba comparativa de rendimiento. |
| R07 | FP-MOTION-001 a 006, FP-MOTION-012 | O/V/P | REPRODUCIDO | REPRODUCIDO. La espera previa a la animación suma unos 1,37 s al caso muestreado. Una esfera y retirada del saludo tras la intro. |
| R08 | FP-MOTION-006/007/008, FP-ASSIST-003 | V | PENDIENTE | Amortiguación temporal ya implementada. Pendiente medir inversión de scroll, puntero y colisiones. |
| R09 | FP-ROUTE-001 a 005, FP-LOAD-001/003 | O/V/H | PENDIENTE | loading.tsx usa una misma retícula genérica. Pendiente capturar la transición con red limitada. |
| R10 | FP-HEADER-001 a 004 | V | PENDIENTE | Cabecera negra, logo original, navegación y búsqueda presentes. Revisar tamaño óptico y alineación. |
| R11 | FP-HOME-001/002/003 | V | PENDIENTE | Orbe, titular, CTA y señal de scroll presentes. Relación gráfica pendiente de valorar. |
| R12 | FP-CARD-001 | O/V | REPRODUCIDO | REPRODUCIDO. Redmi 15C ocupa más ancho y menos alto que Galaxy A07 y 505 en un marco similar. Medir el margen de cada foto antes de ajustar. |
| R13 | FP-CARD-002 a 005, FP-TYPE-002/003 | V | PENDIENTE | Tarjetas con nombre, procesador, RAM, almacenamiento, corazón y Ver. Conservada la preferencia de mostrar precio en detalle. |
| R14 | FP-QUICKVIEW-001 (nuevo) | O/V | REPRODUCIDO | REPRODUCIDO. A 1094 px, 4×226,25 px → 2×319,5 px. Tarjeta seleccionada x 278,25 → 359,5 px, y estable en 546 px al compensar scroll 0 → 52. |
| R15 | FP-CAT-001/002, FP-FILTER-001/002/003 | O/V/P | PENDIENTE | Los 45 resultados, agrupación y acceso a filtros están presentes. Combinaciones y recuperación pendientes. |
| R16 | FP-HEADER-004, FP-FILTER-003, FP-SEARCH-001 (nuevo) | O/V | PENDIENTE | Consulta S devolvió Samsung y modelos con tipos visibles. Teclado, borrado y latencia pendientes. |
| R17 | FP-LOAD-002, FP-EMPTY-001 (nuevo) | O/V | REPRODUCIDO | REPRODUCIDO. Ofertas sin datos muestra una franja de texto y ningún enlace de recuperación dentro del estado vacío. |
| R18 | FP-FOOTER-001/002 | O/V | PENDIENTE | Footer al fondo visible a 1094×1022 en Ofertas y Comparar vacío. Pendiente revisión móvil y de lectura. |
| R19 | FP-PRODUCT-001 a 004 | NV | PENDIENTE | Ficha Blade A55 conserva imagen, nombre, precio pendiente, AnTuTu, favoritos y comparación. Ampliar a varias gamas. |
| R20 | FP-COMPARE-001 a 003 | NV | PENDIENTE | Comparador vacío con llamada real a elegir celulares. Reutilizar evidencia 1.2–1.3 de selecciones y volver a verificar capacidad y móvil cuando corresponda. |
| R21 | FP-ASSIST-001 a 003 | NV | PENDIENTE | Panel de ficha Blade A55 abrió correctamente y dejó las acciones principales visibles en escritorio. Pendiente cierre, tacto y límites. |
| R22 | FP-RESP-001/002 | NV | PENDIENTE | Anchuras 320, 360, 390, 768, 1024, 1094 y 1440 sin desborde en catálogo. Matriz de rutas pendiente. |
| R23 | FP-A11Y-001 a 003 | NV | PENDIENTE | Etiquetas y estructura básica conservadas. Contraste, zoom, foco y movimiento reducido aún sin revalidación integral. |
| R24 | FP-AUDIT-001, FP-REG-001/002 | NV | PENDIENTE | Administración y carrito siguen en el alcance de regresión. Las 45 fotografías están presentes. Preservado el registro previo de FP. |

Prioridad crítica: R01, R02, R05 y R06. Alta: R03, R04, R07–R15 y R17. Media-alta: R16. Media: R18. R19–R24 se verifican en el cierre transversal. Solución y archivos modificados por incidencia aún pendientes. Ninguna corrección se declara aplicada en fase A.

## Punto de continuación

Fase B · Medir la demora previa y diagnosticar la continuidad del último segundo y del orbe al hacer scroll. Revisar carga por ruta manteniendo la cabecera. Preservar la pantalla limpia de dos segundos y la secuencia de cinco. Comparar antes/después a 1094×1022 y probar movimiento reducido, recurso ausente y navegación rápida.


## Fase B · Continuidad y carga

R07 — CORREGIDO Y VERIFICADO en el recorrido medido. El script de layout.tsx marcaba la pantalla blanca antes de hidratar. StoreIntro comenzaba sus cinco segundos adicionales al entrar en playing. Se comparte el reloj y el desplazamiento temporal de CSS entre orbe, ojos, saludo y revelación. La cuenta previa se limita a dos segundos para conservar la secuencia si el navegador tarda más. El último tramo usa un descenso continuo hasta la misma posición final. A 1094×1022, desde la primera muestra del fondo al final, 6386 ms antes y 5023 ms después. Primera muestra visible del orbe 3526 ms antes y 2209 ms después. Son muestras de navegador agrupadas en intervalos de 100 ms, no tiempos exactos de primer paint. El orbe llegó a 249 px en la última muestra y a 248 px en reposo. Se conservó una sola esfera y el cierre del saludo. Recarga sin repetición, movimiento reducido y recuperación con la imagen bloqueada comprobados. Archivos layout.tsx, store-intro.tsx, store-intro.module.css, shopping-assistant.module.css y globals.css.

R08 — EN CURSO. Se separaron los umbrales de entrada/salida del indicador de asistente flotante para evitar que cambie de estado varias veces cerca del final. La posición y escala se siguen interpolando. El seguimiento del ratón vuelve al reposo sin acumulación del tiempo inactivo. En Edge se verificó bajar, invertir dos veces el scroll y volver al estado inicial. Pendientes la prueba de puntero completo, el tacto y el resize durante la trayectoria. Archivos use-assistant-placement.ts y use-assistant-motion.ts.

R09 — EN CURSO. loading.tsx y globals.css ajustan el esqueleto según portada, listado o ficha y limitan el pulso a un ciclo. Con la respuesta RSC de Inicio retrasada 2,2 s, Next dejó el catálogo visible y luego mostró Inicio conservando la cabecera. No apareció un esqueleto durante esta navegación. Verificación visual del estado frío y revisión de atrás/adelante pendientes.

T01 PASS en el recorrido medido. T02 parcial, comprobada recuperación de imagen, resta red limitada en inicio frío. T03 pendiente. T04 parcial, scroll reversible. T05 parcial, catálogo a Inicio con cabecera persistente. T15 parcial, movimiento reducido. T17 PASS: npm.cmd run lint, npm.cmd test 19/19 y next build --webpack con tipos. T18 parcial. V05/V06 parciales. R05 y R06 siguen abiertos. No se midieron FPS de GPU, CLS ni rendimiento en dispositivos físicos.

Evidencia reproducible en v2-intro-phase-b.json y v2-phase-b.cjs; comparación con v2-intro-baseline.json. El servidor de prueba escuchó en 127.0.0.1. Edge 158 sin interfaz, escala 1, 1094×1022, fuentes remotas bloqueadas. Sin carga de datos nuevos ni despliegue. Siguiente alcance: fase C, identidad compartida, encabezado y portada, preservando fuentes y colores aprobados. Reanudar pruebas abiertas antes de declarar aprobados sus requisitos.

## Fases C, D y E · 13 de diciembre de 2026

Partida: Orbis V4, con la paleta violeta, la bienvenida, el personaje persistente y sus guías. Estas tres fases ajustan superficies y estados ya existentes. No se volvió a intervenir la introducción ni la lógica comercial.

| Fase | Cambios y archivos | Evidencia y límites |
|---|---|---|
| C · Identidad y jerarquía, R01–R04/R10–R11 | globals.css. Se preserva la portada de Orbis V4. Logotipo integrado ópticamente con la cabecera y el pie, foco visible y tamaños legibles. Se conserva el mapa cromático y tipográfico de Orbis V4. | c-home.jpg y d-search.jpg a 1094×1022. La resolución DNS de fonts.gstatic.com falló otra vez. Se comprobó el diseño con la reserva del sistema. Las fuentes aprobadas siguen declaradas y falta acreditar su renderizado. No hay aprobación visual global. |
| D · Catálogo, R12–R18 | device-browser.tsx conserva el diálogo y anima la redistribución de las tarjetas visibles mediante transform durante 250 ms. catalog-product.tsx libera espacio óptico para la foto panorámica de Redmi 15C, sin editar el activo. catalog-results.tsx expone filtros aplicados y su retirada individual. catalog-search.tsx añade borrado, resaltado y manejo de la opción activa. Se reutiliza el estado vacío en catálogo, ofertas, favoritos, comparador y error. | V02 parcial a 1094 px. Cuatro animaciones de tarjeta, altura de la seleccionada 547→547 px y foco al volver con Escape. Las columnas todavía se adaptan al abrir. V03 parcial: S propuso Samsung, flecha activó una opción y borrar devolvió el foco. V04 parcial: Ofertas, cero coincidencias y Favoritos con enlace de recuperación. Se quitaron filtros de marca sin perder la gama. R12 queda pendiente para toda la gama de activos. R18 conserva la posición del footer; captura d-offers.jpg. |
| E · Fichas y adaptación, R19–R24 | comparison-view.tsx y globals.css. Región desplazable con etiqueta existente, ayuda en móvil y espacio lateral para Orbis. error.tsx mantiene acción de reintento y ofrece regreso al catálogo. Se conservó el panel de Orbis en la vista rápida y el acceso a ficha completa. | Edge 158 local, escalado 1, red local, Google Fonts bloqueado para reproducir la reserva. Vista rápida disponible a 390 px, consulta Orbis dentro del diálogo, ficha completa con la sección técnica. Comparador con tres variantes, scroll interno, matriz de 320, 360, 390, 768, 1024, 1094 y 1440 px. Las pruebas de teclado cubren la búsqueda y Escape de vista rápida. Pendientes contraste integral, lector, tacto físico y zoom de navegador al 200 %. |

Evidencia adjunta en pruebas-visuales. El navegador se ejecutó en un perfil temporal. ESLint, 21/21 pruebas unitarias y compilación de producción con comprobación de tipos. Sin cambios en credenciales, precios, pagos o despliegue. Se retienen los identificadores R01–R24 y sus estados de línea base arriba. Ningún hallazgo no comprobado se da por aprobado. La fase F queda como revisión integral del conjunto y debe retomar fuentes, rendimiento, inicio frío y la matriz restante.

Para probar desde Factor_Phone en PowerShell:

    & .\.factor-phone\node-v24.24.0-win-x64\node.exe .\node_modules\next\dist\bin\next start --hostname 127.0.0.1 --port 3040

Abre http://127.0.0.1:3040. Si había un servidor anterior, detenlo con Ctrl+C antes de iniciarlo otra vez.
