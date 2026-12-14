# Factor Phone · Revisión visual 1.1 · 12 diciembre de 2026

Versión candidata local. Sin publicación. Alcance de esta revisión según los 32 capítulos y el anexo A del documento entregado. La decisión final corresponde al propietario. No se han recalificado las notas subjetivas.

## Fases y evidencia

0. Sin repositorio Git. Respaldo local previo y archivo de versión anterior. La respuesta HTML de inicio tenía dos imágenes del orbe. El montaje de StoreIntro iniciaba siempre otra secuencia. La máscara elíptica incluía parte del fondo.
1–2. E1. Inicio servido con Next en producción. Una imagen del orbe, recorte por public/marca/contorno.svg sin modificar PNG. Entrada por sessionStorage, blanco 0–2 s, aparición 2–2,7, ojos hasta 3,25, saludo hasta 4,2, aterrizaje a 5. En Edge el botón pasó de 440 a 310 px, main dejó de estar inerte. En móvil se redujo a la esquina. No es medición de FPS.
3–4. E2. Edge 158 sin interfaz en Windows, alto 850, escala 1, anchos 320, 360, 390, 768, 1024, 1098 y 1440. Inicio, catálogo, ficha, comparador vacío, búsqueda Samsung y favoritos vacíos. Sin desborde horizontal del documento en las 42 combinaciones. La caja de imagen del asistente sobresalía de su botón y se recortó después. No se probó cada combinación después del ajuste. Referencia 60/30/10 aproximada por función visual. Base clara, superficies blancas y contraste de marca, acento violeta. Playfair Display recta e Inter con reservas locales. Google Fonts inaccesible desde el entorno de desarrollo y bloqueado en el ensayo para probar reservas.
5–6. E3. La viñeta tapaba el botón Comparar en ficha de 390 px. Corregido y comprobado en la misma vista. En la segunda ejecución se verificó Escape, apertura y cierre de ayuda, resultados visibles al buscar Samsung, favorito tras navegar, límite de tres al intentar una cuarta selección, tabla, regreso a Inicio, bajar y subir, movimiento reducido. Sin errores JS registrados por el ensayo. No se interactuó con cuentas reales.
7. E4. npm.cmd run lint, npm.cmd test (15/15), tsc --noEmit, next build --webpack (25 páginas estáticas). Tras ajuste móvil se repitieron ESLint de src/app, tipos y build. Antes y después del rediseño se probaron nueve rutas HTTP con respuesta 200, 45 modelos únicos en Inicio, 12 por primera página y búsqueda sin coincidencias. No hubo cambios de base de datos ni pruebas de pago.

Pendiente antes de aprobación completa: T02 red lenta y recurso ausente, T03 trayectorias de puntero, T05 historial, T06 teclado integral, T11 tacto real, T13 fuentes remotas, T14 orientación, T15 zoom/lector, T16 trazas y T18 interrupciones extremas. El catálogo mantiene cuatro filtros de gama con prémium dentro de alta según el esquema actual. Presupuesto y ofertas conservan la restricción de precios pendientes.

## Registro de incidencias

Se usa la evidencia del informe original para los hallazgos O y V. H y P siguen sin considerarse fallos confirmados. Rutas relativas a src/app salvo indicación. Los resultados parciales conservan estado abierto. Se protege el original de marca y orbe, duración, catálogo, accesos y datos en todas las filas.

### FP-MOTION-001 · O/crítica · EN CURSO

Tienda visible antes de la intro → estado inicial correcto, cero destellos prematuros.. 08 / T01,T02

Inicio · components/store-intro.tsx, store-intro.module.css, shopping-assistant.module.css, use-assistant-placement.ts, use-assistant-motion.ts. Se sustituyeron dos instancias por una y se coordinó el temporizador con CSS. E1 y E3.

### FP-MOTION-002 · O/alta · EN CURSO

Corte brusco hacia pantalla vacía → primer paint estable, sin cambios involuntarios.. 08 / T01

Inicio · components/store-intro.tsx, store-intro.module.css, shopping-assistant.module.css, use-assistant-placement.ts, use-assistant-motion.ts. Se sustituyeron dos instancias por una y se coordinó el temporizador con CSS. E1 y E3.

### FP-MOTION-003 · V/media · EN CURSO

Saludo con continuidad insuficiente → sincronizar entrada/salida, mantener legibilidad y naturalidad.. 08 / T01

Inicio · components/store-intro.tsx, store-intro.module.css, shopping-assistant.module.css, use-assistant-placement.ts, use-assistant-motion.ts. Se sustituyeron dos instancias por una y se coordinó el temporizador con CSS. E1 y E3.

### FP-MOTION-004 · O/alta · EN CURSO

Saludo y tienda se superponen → retirar saludo en fase correcta, sin residuos.. 08 / T01

Inicio · components/store-intro.tsx, store-intro.module.css, shopping-assistant.module.css, use-assistant-placement.ts, use-assistant-motion.ts. Se sustituyeron dos instancias por una y se coordinó el temporizador con CSS. E1 y E3.

### FP-MOTION-005 · P/crítica · EN CURSO

Proteger pantalla limpia de 2 s, orbe, ojos, saludo y revelación de 5 s → verificar secuencia y duración objetivo.. 04,08 / T01

Inicio · components/store-intro.tsx, store-intro.module.css, shopping-assistant.module.css, use-assistant-placement.ts, use-assistant-motion.ts. Se sustituyeron dos instancias por una y se coordinó el temporizador con CSS. E1 y E3.

### FP-MOTION-006 · V/alta · EN CURSO

Transformación del personaje poco natural → continuidad de posición, escala y aspecto; sin duplicaciones.. 09 / T04

Inicio · components/store-intro.tsx, store-intro.module.css, shopping-assistant.module.css, use-assistant-placement.ts, use-assistant-motion.ts. Se sustituyeron dos instancias por una y se coordinó el temporizador con CSS. E1 y E3.

### FP-MOTION-007 · V/alta · EN CURSO

Seguimiento del cursor mecánico → interpolación amortiguada, parada estable y control pulsable.. 10 / T03

Inicio · components/store-intro.tsx, store-intro.module.css, shopping-assistant.module.css, use-assistant-placement.ts, use-assistant-motion.ts. Se sustituyeron dos instancias por una y se coordinó el temporizador con CSS. E1 y E3.

### FP-MOTION-008 · V/alta · EN CURSO

Traslado al flotante durante scroll poco fluido → transformación coordinada e interrumpible, sin saltos.. 09 / T04

Inicio · components/store-intro.tsx, store-intro.module.css, shopping-assistant.module.css, use-assistant-placement.ts, use-assistant-motion.ts. Se sustituyeron dos instancias por una y se coordinó el temporizador con CSS. E1 y E3.

### FP-MOTION-009 · V/alta · EN CURSO

Movimiento global inconsistente → duraciones, curvas y estados compartidos.. 07 / T13,T16

Inicio · components/store-intro.tsx, store-intro.module.css, shopping-assistant.module.css, use-assistant-placement.ts, use-assistant-motion.ts. Se sustituyeron dos instancias por una y se coordinó el temporizador con CSS. E1 y E3.

### FP-MOTION-010 · P/alta · EN CURSO

Interrupciones no verificadas → probar reversión, navegación rápida y clics repetidos.. 07 / T18

Inicio · components/store-intro.tsx, store-intro.module.css, shopping-assistant.module.css, use-assistant-placement.ts, use-assistant-motion.ts. Se sustituyeron dos instancias por una y se coordinó el temporizador con CSS. E1 y E3.

### FP-MOTION-011 · P/alta · EN CURSO

Movimiento reducido no verificado → reducir efectos, acceso seguro al contenido.. 27 / T15

Inicio · components/store-intro.tsx, store-intro.module.css, shopping-assistant.module.css, use-assistant-placement.ts, use-assistant-motion.ts. Se sustituyeron dos instancias por una y se coordinó el temporizador con CSS. E1 y E3.

### FP-MOTION-012 · P/media · EN CURSO

Indicación de scroll → conservar intención, evitar superposición o permanencia fuera de contexto.. 08,14 / T01,T04

Inicio · components/store-intro.tsx, store-intro.module.css, shopping-assistant.module.css, use-assistant-placement.ts, use-assistant-motion.ts. Se sustituyeron dos instancias por una y se coordinó el temporizador con CSS. E1 y E3.

### FP-ROUTE-001 · O/crítica · EN CURSO

Cambio abrupto hacia ficha de producto → layout persistente y transición limpia.. 11 / T05,T09

Rutas públicas · layout.tsx, globals.css. Navegación persistente y animación de contenido. E2. Pendiente historial detallado.

### FP-ROUTE-002 · O/crítica · EN CURSO

Cambio abrupto hacia comparador → misma corrección, sin flash ni pérdida de estado.. 11 / T05,T10

Rutas públicas · layout.tsx, globals.css. Navegación persistente y animación de contenido. E2. Pendiente historial detallado.

### FP-ROUTE-003 · O/crítica · EN CURSO

Cambio abrupto hacia catálogo → misma corrección y carga coherente.. 11 / T05,T08

Rutas públicas · layout.tsx, globals.css. Navegación persistente y animación de contenido. E2. Pendiente historial detallado.

### FP-ROUTE-004 · V/alta · EN CURSO

Pérdida de continuidad de elementos compartidos → mantener persistencia cuando corresponda.. 11 / T05

Rutas públicas · layout.tsx, globals.css. Navegación persistente y animación de contenido. E2. Pendiente historial detallado.

### FP-ROUTE-005 · P/alta · EN CURSO

Verificar URL, foco, scroll y atrás/adelante → navegación correcta sin regresiones.. 11 / T05

Rutas públicas · layout.tsx, globals.css. Navegación persistente y animación de contenido. E2. Pendiente historial detallado.

### FP-LOAD-001 · O/alta · PENDIENTE

Pantallas de carga rompen composición → skeletons con geometría final aproximada.. 12 / T02,T05

loading.tsx existente y globals.css. Carga reservada conservada. Falta simular red lenta y error de imagen.

### FP-LOAD-002 · P/alta · PENDIENTE

Estados de error, vacío y actualización no comprobados → estados coherentes sin bloqueo.. 12 / T02,T08,T18

loading.tsx existente y globals.css. Carga reservada conservada. Falta simular red lenta y error de imagen.

### FP-LOAD-003 · H/alta · PENDIENTE

Posibles cambios de layout o carga tardía de activos → medir, reservar espacios y verificar CLS.. 12,25 / T16

loading.tsx existente y globals.css. Carga reservada conservada. Falta simular red lenta y error de imagen.

### FP-ART-001 · V/crítica · EN CURSO

Identidad fragmentada entre personaje y tienda → una dirección artística común sin sustituir marca.. 05 / T13

Global · globals.css, page.tsx. Tokens y fondo continuo. E2.

### FP-ART-002 · V/alta · EN CURSO

Percepción premium insuficiente → claridad, precisión, profundidad discreta y consistencia de componentes.. 05,06 / T13

Global · globals.css, page.tsx. Tokens y fondo continuo. E2.

### FP-ART-003 · V/alta · EN CURSO

Integración cromática insuficiente → tokens de marca y funciones semánticas, contraste validado.. 06 / T13,T15

Global · globals.css, page.tsx. Tokens y fondo continuo. E2.

### FP-ART-004 · V/alta · EN CURSO

Geometría, sombras e iconografía inconsistentes → sistema reutilizado en todas las páginas.. 06,23 / T13

Global · globals.css, page.tsx. Tokens y fondo continuo. E2.

### FP-TYPE-001 · V/alta · EN CURSO

Título serif/cursivo y UI poco integrados → armonizar o adoptar fuente aprobada.. 14,22 / T13

Global · globals.css. Dos familias y ajuste de palabras. E2 con fuentes de reserva.

### FP-TYPE-002 · V/alta · EN CURSO

Textos pequeños/comprimidos en cabecera y especificaciones → escala, peso, interlineado y contraste adecuados.. 13,22 / T06,T09,T15

Global · globals.css. Dos familias y ajuste de palabras. E2 con fuentes de reserva.

### FP-TYPE-003 · V/alta · EN CURSO

Jerarquía débil entre productos, datos y controles → prioridades comerciales diferenciadas.. 15,18,22 / T07,T09

Global · globals.css. Dos familias y ajuste de palabras. E2 con fuentes de reserva.

### FP-LAYOUT-001 · V/alta · EN CURSO

Espacios vacíos y densidad desequilibrada → retícula, agrupación y ritmo consistentes.. 23 / T13

Inicio y catálogo · page.tsx, globals.css. Retícula y apilamiento. E2.

### FP-LAYOUT-002 · V/alta · EN CURSO

Alineaciones y proporciones poco cohesionadas → tokens de espacio y revisión óptica.. 23 / T13,T14

Inicio y catálogo · page.tsx, globals.css. Retícula y apilamiento. E2.


### FP-HEADER-001 · V/alta · EN CURSO

Barra negra pesada y contraste brusco → ajustar proporción/superficie conforme a marca.. 13 / T06,T13

Cabecera · layout.tsx, components/store-navigation.tsx, selection-buttons.tsx. Nueve enlaces competían con el buscador. Agrupados en cuatro accesos. E2 y E3.

### FP-HEADER-002 · V/alta · EN CURSO

Logo reducido → presencia legible sin deformación.. 13 / T06

Cabecera · layout.tsx, components/store-navigation.tsx, selection-buttons.tsx. Nueve enlaces competían con el buscador. Agrupados en cuatro accesos. E2 y E3.

### FP-HEADER-003 · V/alta · EN CURSO

Navegación comprimida → espacios, tamaño, estado activo y adaptación.. 13 / T06,T14

Cabecera · layout.tsx, components/store-navigation.tsx, selection-buttons.tsx. Nueve enlaces competían con el buscador. Agrupados en cuatro accesos. E2 y E3.

### FP-HEADER-004 · V/alta · EN CURSO

Buscador genérico → control compartido, iconos, foco, contraste y alineación.. 13,17 / T06,T08

Cabecera · layout.tsx, components/store-navigation.tsx, selection-buttons.tsx. Nueve enlaces competían con el buscador. Agrupados en cuatro accesos. E2 y E3.

### FP-HOME-001 · V/alta · EN CURSO

Portada poco convincente comercialmente → propuesta y CTA real claros, composición equilibrada.. 14 / T13

Inicio · page.tsx, shop-preview.ts, globals.css. Retirados panel y sombra. E1 y E2.

### FP-HOME-002 · V/media · EN CURSO

Sombra demasiado protagonista del hero → elevación sutil y compartida.. 14 / T13

Inicio · page.tsx, shop-preview.ts, globals.css. Retirados panel y sombra. E1 y E2.

### FP-HOME-003 · V/alta · EN CURSO

Orbe domina el mensaje comercial → equilibrar atención sin retirar personaje.. 14 / T13

Inicio · page.tsx, shop-preview.ts, globals.css. Retirados panel y sombra. E1 y E2.

### FP-CARD-001 · V/alta · EN CURSO

Imágenes con escalas heterogéneas → marco común, proporción real y normalización óptica.. 15 / T07

Catálogo · components/catalog-product.tsx, selection-buttons.tsx, globals.css. Filas estrechas sustituidas por bloques de datos. E2 y E3.

### FP-CARD-002 · V/alta · EN CURSO

Especificaciones comprimidas → agrupación, jerarquía y lectura.. 15 / T07

Catálogo · components/catalog-product.tsx, selection-buttons.tsx, globals.css. Filas estrechas sustituidas por bloques de datos. E2 y E3.

### FP-CARD-003 · V/alta · EN CURSO

Botones con aspecto de formulario → acciones primarias/secundarias diferenciadas.. 15 / T07

Catálogo · components/catalog-product.tsx, selection-buttons.tsx, globals.css. Filas estrechas sustituidas por bloques de datos. E2 y E3.

### FP-CARD-004 · V/alta · EN CURSO

Producto no es protagonista → imagen, modelo y precio real con prioridad visual.. 15 / T07

Catálogo · components/catalog-product.tsx, selection-buttons.tsx, globals.css. Filas estrechas sustituidas por bloques de datos. E2 y E3.

### FP-CARD-005 · V/media · EN CURSO

Reacciones básicas de tarjetas → estados consistentes sin mover retícula.. 15,24 / T07

Catálogo · components/catalog-product.tsx, selection-buttons.tsx, globals.css. Filas estrechas sustituidas por bloques de datos. E2 y E3.

### FP-CAT-001 · V/alta · EN CURSO

Catálogo con aspecto administrativo → retícula comercial y menor peso de controles.. 16 / T08

Catálogo · components/catalog-results.tsx, globals.css. Controles agrupados y listados preservados. E2.

### FP-CAT-002 · V/alta · EN CURSO

Distribución de espacio desequilibrada → resultados visibles y composición adaptada.. 16 / T08,T14

Catálogo · components/catalog-results.tsx, globals.css. Controles agrupados y listados preservados. E2.

### FP-FILTER-001 · V/alta · EN CURSO

Casillas/selectores/campos genéricos → sistema compartido con semántica intacta.. 17 / T08,T15

Catálogo · components/catalog-results.tsx. Desplegable con apertura directa y errores visibles. E3, E4.

### FP-FILTER-002 · V/alta · EN CURSO

Filtros demasiado protagonistas → agrupación, jerarquía y estados activos claros.. 17 / T08

Catálogo · components/catalog-results.tsx. Desplegable con apertura directa y errores visibles. E3, E4.

### FP-FILTER-003 · P/alta · EN CURSO

Combinaciones, resultados vacíos y búsquedas rápidas no verificados → comprobar datos y consistencia.. 17 / T08

Catálogo · components/catalog-results.tsx. Desplegable con apertura directa y errores visibles. E3, E4.

### FP-PRODUCT-001 · V/alta · EN CURSO

Ficha con jerarquía comercial insuficiente → organizar imagen, título, precio y acciones.. 18 / T09

Ficha · components/catalog-product.tsx, globals.css. Jerarquía de datos y disponibilidad. E2 y E3.

### FP-PRODUCT-002 · V/alta · EN CURSO

Distribución desequilibrada y espacios débiles → retícula y secciones proporcionadas.. 18 / T09

Ficha · components/catalog-product.tsx, globals.css. Jerarquía de datos y disponibilidad. E2 y E3.

### FP-PRODUCT-003 · V/alta · EN CURSO

Especificaciones y componentes de aspecto básico → agrupación legible y estilos compartidos.. 18 / T09

Ficha · components/catalog-product.tsx, globals.css. Jerarquía de datos y disponibilidad. E2 y E3.

### FP-PRODUCT-004 · V/media · EN CURSO

Ficha percibida como estática y sin profundidad → mejorar composición y respuestas de controles, no añadir animación constante.. 18 / T09

Ficha · components/catalog-product.tsx, globals.css. Jerarquía de datos y disponibilidad. E2 y E3.

### FP-COMPARE-001 · O/crítica · CORREGIDO Y VERIFICADO

Comparador vacío con aspecto incompleto → estado vacío diseñado, selección y acción clara.. 19 / T10

Comparación · components/comparison-view.tsx, comparison-tray.tsx, globals.css. Vacío sin orientación sustituido por guía y enlace. E2 y E3.

### FP-COMPARE-002 · V/alta · EN CURSO

Composición desequilibrada y huecos → layout intencional con altura adecuada.. 19 / T10,T12

Comparación · components/comparison-view.tsx, comparison-tray.tsx, globals.css. Vacío sin orientación sustituido por guía y enlace. E2 y E3.

### FP-COMPARE-003 · P/alta · EN CURSO

Estados con productos no verificados → comprobar parcial, completo, datos y capacidad real.. 19 / T10

Comparación · components/comparison-view.tsx, comparison-tray.tsx, globals.css. Vacío sin orientación sustituido por guía y enlace. E2 y E3.

### FP-ASSIST-001 · V/alta · EN CURSO

Panel convencional ajeno al orbe → identidad y ancla visual compartidas.. 20 / T11

Asistente · components/shopping-assistant.tsx y shopping-assistant.module.css. Ayuda móvil separada de las acciones. E3.

### FP-ASSIST-002 · V/alta · EN CURSO

Apertura del panel poco integrada → animación coherente, interrumpible y sin recorte.. 20 / T11

Asistente · components/shopping-assistant.tsx y shopping-assistant.module.css. Ayuda móvil separada de las acciones. E3.

### FP-ASSIST-003 · P/alta · EN CURSO

Acceso y enlaces del asistente → mantener opciones reales, clic/tacto/teclado y destinos correctos.. 10,20 / T11,T15

Asistente · components/shopping-assistant.tsx y shopping-assistant.module.css. Ayuda móvil separada de las acciones. E3.

### FP-FOOTER-001 · V/alta · EN CURSO

Barra oscura de poca presencia, logo/enlaces pequeños → jerarquía, espacio y marca.. 21 / T12

Global · layout.tsx, globals.css. Altura flexible y enlaces agrupados. E2.

### FP-FOOTER-002 · O/crítica · CORREGIDO Y VERIFICADO

Footer a mitad de pantalla con vacío inferior en comparador → estructura de altura mínima, sin fijarlo sobre contenido.. 21 / T10,T12

Global · layout.tsx, globals.css. Altura flexible y enlaces agrupados. E2.

### FP-MICRO-001 · V/alta · EN CURSO

Microinteracciones básicas e inconsistentes → normal, hover, focus, active y disabled coherentes.. 24 / T07,T13,T15

Global · globals.css. Transiciones de tarjeta y controles. E3 parcial.

### FP-MICRO-002 · P/alta · EN CURSO

Actualizaciones y clics rápidos no verificados → feedback real, sin duplicación ni desplazamientos.. 24 / T08,T18

Global · globals.css. Transiciones de tarjeta y controles. E3 parcial.

### FP-PERF-001 · H/crítica · PENDIENTE

Fluidez percibida baja; FPS reales desconocidos → perfilar intro, scroll, seguimiento y rutas.. 25 / T16

Global · components/use-assistant-placement.ts. Escala por transform. Pendientes trazas comparables y métricas de campo.

### FP-PERF-002 · H/alta · PENDIENTE

Posibles renders, layouts o paints excesivos → localizar causas, corregir solo lo demostrado, comparar trazas.. 25 / T16

Global · components/use-assistant-placement.ts. Escala por transform. Pendientes trazas comparables y métricas de campo.

### FP-PERF-003 · H/alta · PENDIENTE

Posibles activos pesados y carga tardía → medir tamaños y tiempos, optimizar sin perder calidad.. 25 / T16

Global · components/use-assistant-placement.ts. Escala por transform. Pendientes trazas comparables y métricas de campo.

### FP-PERF-004 · P/alta · PENDIENTE

Métricas de campo/laboratorio y compromiso de intro → medir honestamente, documentar limitaciones.. 25 / T16

Global · components/use-assistant-placement.ts. Escala por transform. Pendientes trazas comparables y métricas de campo.

### FP-RESP-001 · P/alta · EN CURSO

Diseño móvil no verificado → matriz de tamaños, sin solapamientos/desbordamientos importantes.. 26 / T14

Global · globals.css y components/shopping-assistant.module.css. E2 y E3. Pendiente dispositivo táctil.

### FP-RESP-002 · P/alta · EN CURSO

Tacto y paneles no verificados → probar interacción y safe areas sin bloquear scroll.. 10,26 / T11,T14

Global · globals.css y components/shopping-assistant.module.css. E2 y E3. Pendiente dispositivo táctil.

### FP-A11Y-001 · P/alta · EN CURSO

Contraste no medido → WCAG aplicable, sin depender solo de color.. 27 / T15

Global · layout.tsx, components/store-intro.tsx, globals.css. E3 parcial. Pendientes lector de pantalla, contraste integral y zoom.

### FP-A11Y-002 · P/alta · EN CURSO

Teclado, semántica y foco no comprobados → accesibilidad de rutas y controles.. 27 / T15

Global · layout.tsx, components/store-intro.tsx, globals.css. E3 parcial. Pendientes lector de pantalla, contraste integral y zoom.

### FP-A11Y-003 · P/alta · EN CURSO

Reflow, objetivos táctiles y movimiento reducido → comprobar requisitos aplicables.. 27 / T14,T15

Global · layout.tsx, components/store-intro.tsx, globals.css. E3 parcial. Pendientes lector de pantalla, contraste integral y zoom.

### FP-REG-001 · P/crítica · EN CURSO

Riesgo de pérdida de funcionalidad por rediseño → pruebas de regresión y datos preservados.. 28 / T17

Aplicación · E1–E4. No se modificaron precios, fotos ni lógica comercial.

### FP-REG-002 · P/crítica · CORREGIDO Y VERIFICADO

Riesgo de cambios no comprobados → build, pruebas, inventario de archivos y evidencias.. 28,32 / T17

Aplicación · E1–E4. No se modificaron precios, fotos ni lógica comercial.

### FP-AUDIT-001 · P/alta · EN CURSO

Páginas y estados no visibles en grabación → inventariar, evaluar e incorporar hallazgos nuevos comprobados.. 01,02,29 / T13

Aplicación · E2. Pendiente auditoría de rutas secundarias.

### FP-ASSIST-004 · O/alta · CORREGIDO Y VERIFICADO

Ficha de producto a 390 px. La posición fija de la pregunta coincidía con la selección. Se integró la pregunta en la zona de ayuda móvil. E3. Ver components/shopping-assistant.module.css y shopping-assistant.tsx.

