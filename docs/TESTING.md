# Registro de pruebas
Estado inicial: no hay resultados de pruebas de la aplicación en este paquete. El ZIP se verifica como artefacto documental, no como aplicación funcional.

Registrar por fase: entorno, commit o versión, comando exacto, resultado, evidencia, fallos y pruebas omitidas con motivo. Ejecutar las pruebas de sección 21 y 29 de SPECIFICATION.txt conforme a la fase. Prioridades: filtros, variantes, favoritos, límite comparador, checkout invitado, precio/stock manipulados, concurrencia, duplicados, webhooks, acceso indebido, impuestos, aceptación legal, datos demo, backups, accesibilidad y SEO. No ejecutar pruebas con pagos reales ni datos personales reales sin autorización.

Flujo v4.0: para cada criterio obligatorio indicar PASÓ, FALLÓ, NO EJECUTADO (motivo) o NO APLICA (justificación). Incluir evidencias y comandos; el resultado de una revisión visual/manual no sustituye las pruebas automáticas requeridas. Reflejar el estado real en ULTIMO_INFORME.md.

## 12/12/2026 · Fase 00 · Kit V4

| Criterio | Estado | Evidencia |
|---|---|---|
| Estado inicial y alcance | PASÓ | `git rev-parse --show-toplevel` devolvió 128, «not a git repository». El inventario recursivo confirmó que no hay package.json ni fuentes JS/TS/SQL. |
| Kit y flujo guiado | PASÓ | `tar -tf` y `tar -xf` verificaron y extrajeron el kit V4 desde el respaldo. El verificador documental con `python.exe -B -` devolvió 0. Confirmó las 14 referencias de PLAN.md y los 14 prompts, los criterios por fase, los archivos de cierre y el comando de aprobación. |
| Datos demo | PASÓ | El mismo verificador cotejó JSON y CSV: 50 IDs únicos, cinco rangos de diez equipos, 50 descripciones, 50 marcas de foto pendiente, tres medias provisionales, 0 fotos, todos los registros en borrador con publicación desactivada y disponibilidad sin confirmar. |
| Arquitectura, costos, riesgos y pruebas futuras | PASÓ | Revisión documental de ARCHITECTURE.md y PLAN_EJECUCION.md contra SPECIFICATION.txt y PLAN.md. Tarifas de referencia consultadas en Railway Docs. |
| Entorno disponible | PASÓ | `node --version` → v26.13.1, `npm.cmd --version` → 11.20.0 y `git --version` → 2.56.0.windows.4. `Get-Command docker,psql` no encontró esos comandos en PATH. Revisar alternativas y compatibilidad en Fase 01. |
| Build, lint, migraciones, navegador y pagos | NO APLICA | Fase documental. La aplicación y sus entornos de prueba aún no existen. |

La validación del catálogo comprueba la estructura del borrador. La verificación comercial de cada ficha, foto y variante queda pendiente.

## 12/12/2026 · Fase 01 · Evidencia local

| Criterio | Estado | Evidencia |
|---|---|---|
| Dinero e importación aislada | PASÓ | `npm.cmd test` con Node 26.13.1: 5 pruebas pasadas, 0 fallidas. Centavos DOP, entradas inválidas, 50 borradores y su clasificación, datos comerciales rechazados y protección de destinos. |
| Tipos del núcleo evaluado | PASÓ | `node <tsc local> --ignoreConfig --noEmit --strict --allowImportingTsExtensions --module esnext --moduleResolution bundler --target es2022 --types node --skipLibCheck`, con el typeRoots local y money.ts, drafts.ts, demo-guard.ts y catalog.test.ts. TypeScript 7.0.2 disponible en otro proyecto, exit 0. No equivale a la comprobación con dependencias finales. |
| Dependencias y lockfile | FALLÓ | `npm.cmd install --package-lock-only --ignore-scripts --no-audit --no-fund --fetch-retries=0 --fetch-timeout=7000` devolvió 1 (ENOTFOUND para registry.npmjs.org). El intento con `--offline` devolvió 1 (ENOTCACHED). No se generó lockfile. |
| PostgreSQL local | BLOQUEO | Conexión TCP a 127.0.0.1:5432 devolvió ECONNREFUSED. psql no está en PATH. No se inició ni instaló una instancia. |
| Lint y build | FALLÓ EL ARRANQUE | `npm.cmd run lint` y `npm.cmd run build` devolvieron 1 por ejecutables de ESLint y Prisma ausentes. El compilador de Next.js no llegó a ejecutarse. |
| Migración e integración | FALLÓ EL ARRANQUE | `npm.cmd run db:migrate` devolvió 1 sin Prisma. `npm.cmd run test:db` devolvió 1 sin tsx. No se ejecutaron restricciones en PostgreSQL, la semilla repetida, la prueba de SKU ni el ajuste concurrente. |
| Tipos completos y prueba en navegador | NO EJECUTADO | Dependen de instalación npm y cliente generado. No hay servidor de la aplicación iniciado. |

El arranque de WSL y el ejecutable winget tampoco estuvieron accesibles desde esta sesión. La línea objetivo es Node 24 LTS. La unidad bajo Node 26 verifica la lógica independiente y no certifica compatibilidad del stack.

### Reanudación del 12/12/2026

- `npm.cmd ping --fetch-retries=0 --fetch-timeout=5000` devolvió 1 con ENOTFOUND para registry.npmjs.org. No hay lockfile ni dependencias instaladas.
- La conexión TCP a 127.0.0.1:5432 devolvió ECONNREFUSED. No se detectó psql, pg_ctl ni Docker en PATH. No hay .env local.
- Continúa el bloqueo ambiental. Se conservan las evidencias de las cinco pruebas unitarias. No se repitieron las pruebas de aplicación que dependen de la instalación.

### Arranque local desde la terminal del usuario

- El usuario obtuvo PONG (298 ms) desde su PowerShell. La prueba al puerto 5432 devolvió False.
- `node --check scripts/preparar-local.mjs` y `node scripts/preparar-local.mjs --check` devolvieron 0. El modo de comprobación dejó intacto el entorno local. `npm.cmd test` devolvió 0 con cinco pruebas pasadas.
- El recorrido con descarga de dependencias, inicialización en el puerto 55432 y comprobación de Next.js sigue pendiente. El preparador debe ejecutarse en la terminal donde npm respondió.

### Cierre de la Fase 01

| Verificación | Estado | Evidencia |
|---|---|---|
| Dependencias y migraciones | PASÓ | El preparador llegó a test:db después de instalar y aplicar las migraciones a las dos bases. Se verificó la presencia de package-lock.json y del cliente Prisma generado. |
| PostgreSQL | PASÓ | Salida de `npm run test:db` compartida por el usuario: 2/2. Confirmó las dos importaciones de la semilla con los mismos IDs, bloqueo de publicación demo, SKU único, validación de precio y ajuste concurrente sin stock negativo. |
| Pruebas unitarias | PASÓ | Node v24.24.0, `node --test "tests/unit/*.test.ts"`, 5/5. |
| Lint | PASÓ | `npm run lint`, exit 0 después de nombrar la configuración de PostCSS. ESLint conserva el umbral de cero advertencias. |
| TypeScript y compilación | PASÓ | `npm run typecheck` y `npm run build`, exit 0 en Node v24.24.0. Prisma 7.10.1 generó el cliente y Next.js 16.5.1 prerenderizó /. |
| Arranque y contenido inicial | PASÓ | `next start --hostname 127.0.0.1` mostró Ready en el puerto 3000. El HTML generado contiene el encabezado Factor Phone y el texto «Entorno local de desarrollo». |
| Navegación local desde la sesión | NO EJECUTADA | Se intentó abrir el puerto 3000 por HTTP y en navegador. La conexión agotó el tiempo de espera. El titular puede iniciar la vista desde su PowerShell y comprobar esos dos textos. |

Las pruebas de catálogo y existencias usaron las bases locales de desarrollo y pruebas. La validación de esta fase cubre infraestructura y modelo de datos.

## 12/12/2026 · Fase 02

- PASÓ. `npm run lint` con cero advertencias y `npm run build` con validación de tipos. Node 24.24.0.
- PASÓ. Siete solicitudes HTTP contra el servidor Next.js local iniciado para la prueba: portada, presupuesto, gama, marca, carrito, privacidad y respuesta 404. La vista de presupuesto conservó sus parámetros e indicó que el catálogo y los filtros están en preparación.
- PASÓ. Comprobación de cinco pares de contraste, idioma, enlace para saltar al contenido, botones con nombre accesible, foco en el carrusel, reglas de movimiento reducido y puntos de diseño a 960, 720 y 430 px.
- PENDIENTE. Revisión visual y de teclado con navegador en 360, 390, 768, 1024 y 1440 px. Edge leyó la compilación previa en el 3000. La conexión al puerto de la compilación nueva no respondió desde el navegador de esta sesión. Abrir desde el PowerShell normal según ULTIMO_INFORME.md.

### Validación en navegador de la Fase 02

- PASÓ. Edge abrió http://127.0.0.1:3022 y mostró «Encuentra tu próximo celular».
- PASÓ. A 360, 390, 768, 1024 y 1440 px, el ancho del documento cupo en el viewport. La lista de modelos mantuvo su desplazamiento horizontal interno. Se restableció el tamaño habitual.
- PASÓ. Enter en Siguiente desplazó el carrusel y habilitó Anterior. Enter en Anterior lo devolvió al inicio.
- PASÓ. El formulario conservó mínimo RD$5,000, máximo RD$20,000 y Samsung en la URL y la vista de destino mostró el aviso de filtros en preparación. Se volvió a dejar abierta la portada.

## 12/12/2026 · Fase 03

| Verificación | Estado | Evidencia |
|---|---|---|
| Lint, build y tipos | PASÓ | Node 24.24.0. `npm run lint` con cero advertencias. La compilación y la comprobación de tipos pasaron con Webpack. Turbopack no pudo crear el enlace local de Prisma por permisos de Windows. |
| Catálogo y condiciones de muestra | PASÓ | HTTP contra el servidor Next.js. La cuadrícula mostró 51 tarjetas: 50 borradores y un producto ficticio. Se comprobó que el borrador muestra foto pendiente, precio y disponibilidad por confirmar, fuente técnica y ficha cerrada. |
| Variantes | PASÓ | HTTP. La selección 128 GB mostró RD$12,500.00 y disponibilidad de prueba. La de 256 GB mostró RD$14,800.00 y estado agotado en la prueba. Un SKU desconocido volvió a la variante inicial. |
| Navegación y aislamiento | PASÓ | HTTP. El formulario previo conservó el presupuesto e indicó que los filtros siguen en preparación. Un slug demo en la ruta comercial devolvió 404. Sin configuración demo, el catálogo no mostró borradores y las rutas demo devolvieron 404. |
| PostgreSQL | PASÓ | `npm run test:db` con PostgreSQL de desarrollo iniciado en la misma sesión, 2/2. La prueba del servicio verificó borrador oculto, variante inactiva excluida y variante publicada con precio exacto y stock cero. |
| Pruebas unitarias | PASÓ | `node --test "tests/unit/*.test.ts"` con Node 24.24.0, 5/5. |
| Revisión visual de Edge | NO EJECUTADA | En esta fase se comprobó el HTML real a través del servidor HTTP local. Los pasos de revisión manual están en README.md y ULTIMO_INFORME.md. |

### Revisión de presentación de la Fase 03

- PASÓ. `npm run lint`, `npm test` (5/5) y `npm run build` (Webpack y tipos) en Node 24.24.0.
- PASÓ. Prueba HTTP sobre el build. Las 51 tarjetas presentaron nombre, procesador, RAM física y almacenamiento. Los grupos de entrada, media, media-alta y alta mostraron 10, 11, 10 y 20 tarjetas respectivamente, incluido el equipo ficticio en media.
- PASÓ. Prueba HTTP de las dos variantes ficticias. Ambos precios aparecen en el detalle, la disponibilidad cambia al seleccionar cada variante y AnTuTu queda «Por verificar» si faltan datos válidos. La portada presenta el formulario previo y la página Ofertas presenta el estado vacío.
- PASÓ. Prueba dirigida de antutuBenchmark. Se aceptó un puntaje entero positivo con versión y fuente HTTPS. Se rechazaron siete entradas inválidas, incluidos puntaje negativo, texto, versión vacía y URL no HTTPS.
- NO EJECUTADO. Revisión en navegador de esta revisión. Se verificó el HTML real por HTTP. Los cambios no requieren migración ni escritura de datos.

## 12/12/2026 · Fase 04

- PASÓ. ESLint sin advertencias, build con Webpack y verificación de tipos. Node 24.24.0.
- PASÓ. 11 pruebas unitarias. Cubren sugerencias por primera letra y modelo parcial, acentos, lógica de flechas y Enter, límites inclusivos, filtros sobre la misma variante, presupuesto invertido, orden, paginación y vigencia de ofertas.
- PASÓ. PostgreSQL aplicó 20261212000200_variant_promotion a factor_phone_demo y factor_phone_test. `npm run test:db` pasó 2/2, incluidas la evidencia obligatoria y la vigencia de ofertas.
- PASÓ. HTTP real contra Next.js: Samsung como primera sugerencia para S, Galaxy A56 para A56, 51 registros de muestra paginados, presupuesto y stock en la misma variante, caso sin resultados, redirecciones de marcas y gamas, y separación demo/publicado.
- PASÓ. HTTP con fixture en factor_phone_test. La oferta vigente apareció y su precio anterior se vio en la ficha. La búsqueda devolvió cero ofertas después de cambiar su vigencia. Los datos ficticios se retiraron después de la prueba. Las horas se cargaron en UTC.
- NO EJECUTADO. Prueba interactiva en Edge. La selección por teclado se verificó como lógica de la interfaz y el endpoint se verificó por HTTP. README.md indica cómo probar ambos juntos.

## 12/12/2026 · Fase 05

- PASÓ. ESLint, compilación Webpack, tipos y 15 pruebas unitarias en Node 24.24.0.
- PASÓ. HTTP contra Next.js: controles y páginas independientes, tres referencias resueltas, dos variantes de un mismo equipo con stock y tamaños distintos, datos faltantes sin valor inventado, recuperación de un favorito con SKU anterior, rechazo de ruta inválida y aislamiento demo/publicado.
- PASÓ. Edge con el servidor del usuario en 3036. El botón de comparar dispositivos quedó deshabilitado con una variante. Con dos y tres selecciones se activó. Enter en una cuarta tarjeta mostró el límite y el botón mantuvo aria-pressed=false.
- PASÓ. Al recargar, Edge conservó tres variantes y el favorito Redmi A5. Mis favoritos mostró el modelo guardado y permitió retirarlo. Comparar permitió consultar la variante TCL 505 y vaciar la selección de prueba.
- PASÓ. En la tabla, Ocultar características iguales retiró la fila RAM física y conservó la fila Precio con tres celdas «Sin datos». Se usó teclado para los controles.
- PASÓ. A 360 y 390 px, el documento cupo en la pantalla. La tabla de 590 px se desplazó dentro de su contenedor, que midió 311 y 341 px respectivamente.
- Alcance de CTA: Ver variante abre la ficha correcta. Carrito, checkout y compra quedan para su fase.

## 12/12/2026 · Factor Phone · Bloques visuales 01 y 02

| Criterio | Estado | Evidencia |
|---|---|---|
| Referencias originales | PASÓ | `Get-FileHash -Algorithm SHA256 referencias/Visual_Control_Factor_Phone.txt, referencias/visual/*`. El original se conservó íntegro. Las dos imágenes coinciden con el manifiesto del anexo. |
| Lint y compilación | PASÓ | `npm run lint` y `npm run build` con Node 24.24.0 portátil. La compilación de producción ejecutó TypeScript y generó 25 páginas estáticas. |
| Regresiones unitarias | PASÓ | `node --test "tests/unit/*.test.ts"`, 15 pruebas. Incluye búsqueda, filtros, ofertas, comparación y favoritos. |
| Rutas y CSS servido | PASÓ | Prueba HTTP de producción con Node, `next` y `fetch` contra loopback. Inicio, catálogo, ofertas, ficha demo, comparador y favoritos respondieron 200. La sugerencia de `S` contiene Samsung. El CSS servido conserva los ocho colores del documento y las dos familias tipográficas con respaldo. |
| Contraste de tokens | PASÓ | Cálculo sobre el CSS servido, 14 pares. Texto secundario entre 4.99 y 5.74:1 en las tres superficies probadas. Bordes de controles entre 3.53 y 3.79:1. Foco entre 9.09 y 9.74:1 en los fondos probados. |
| Revisión visual, fuentes y tamaños | NO EJECUTADO | El navegador sin interfaz no inició en el entorno de pruebas y el DNS del entorno no resolvió Google Fonts. Queda por comprobar el aspecto en los seis tamaños del documento maestro desde un navegador del equipo. |


## 12/12/2026 · Portada editorial PC

- PASÓ. `npm run lint`, `npm run build` (incluye TypeScript) y las 15 pruebas unitarias.
- PASÓ. Prueba HTTP con Next de producción en loopback. La portada mostró 51 tarjetas de muestra agrupadas en cuatro gamas, inmediatamente después del encabezado editorial. Se verificaron el botón de sonido, ambas variantes del enlace principal, el umbral de 1024 px y la desactivación del giro con movimiento reducido en el CSS entregado.
- PASÓ. HTTP 200 para catálogo, ofertas, comparador, favoritos y ficha demo. La sugerencia de `S` contiene Samsung.
- PENDIENTE. Revisar la composición en pantalla, las fuentes, el giro y la reproducción del jingle mediante el control de la portada en un navegador del equipo.


## 12/12/2026 · Catálogo con fotografías

- PASÓ. 45 filas y 45 anclas de imagen en la columna correspondiente del Excel. Cotejo de los nueve campos importados de la hoja principal y unicidad de las 45 imágenes. Sharp decodificó todos los JPEG.
- PASÓ. ESLint, build de Next.js con TypeScript y 15 pruebas unitarias.
- PASÓ. Next.js en producción local. 45 tarjetas en la portada; 45 fichas y 45 JPEG devueltos correctamente. Cada ficha incluye sus capacidades, su procesador, su foto y el estado «Precio por confirmar». Se comprobaron las 42 puntuaciones con fuente, los tres casos pendientes, la respuesta del optimizador de imágenes y las rutas de ofertas, sugerencias, favoritos y comparador.


## 12/12/2026 · Transiciones y carga

- PASÓ. ESLint, build de producción y 15 pruebas unitarias, incluidas selección de sugerencias con teclado y filtros.
- PASÓ. Verificación HTTP de las 45 tarjetas, los cuatro enlaces a gamas y su destino, el estado inicial accesible del panel de sugerencias, el HTML de carga y los estilos compilados de entrada y movimiento reducido. Se verificaron catálogo, comparador y favoritos.
- PENDIENTE. Revisión visual y sonora de escritorio y móvil. Las comprobaciones HTTP no ejecutan animaciones ni audio.


## 12/12/2026 · Asistente contextual

- PASÓ. ESLint, compilación con TypeScript y 15 pruebas unitarias.
- PASÓ. HTTP de producción verificó los estados iniciales en portada, catálogo, favoritos, comparador y detalle, el saludo, los enlaces contextuales, la presencia de las 45 tarjetas y los estilos previstos para movimiento reducido y bandeja.
- PASÓ. Prueba controlada con DOM simulado del límite del seguimiento, reacción al toque, regreso al reposo y limpieza de listeners. Se comparó la cara SVG renderizada con la referencia original.
- PENDIENTE. Ver el saludo, la transición al botón compacto, la viñeta temporizada y el panel con teclado y toque en navegador.


## 12/12/2026 · Logo oficial y recorrido del asistente

- PASÓ. ESLint, compilación con TypeScript y las 15 pruebas unitarias.
- PASÓ. Prueba HTTP de producción. Se cotejaron los bytes del logo servido, sus dos usos, la aparición inicial del saludo, un único control de asistente, los enlaces de ficha y las 45 tarjetas.
- PASÓ. Prueba controlada de tamaño y posición en inicio, punto intermedio, esquina y regreso. Comprobó la alternativa de movimiento reducido y que el seguimiento ignore toques.
- PENDIENTE. Ver la transición completa en Edge. La vista de prueba no respondió y el permiso para abrir la vista local habitual fue rechazado.


## 12/12/2026 · Portada con personaje protagonista

- PASÓ. ESLint, compilación con TypeScript y 15 pruebas unitarias.
- PASÓ. HTTP de producción confirmó la ausencia del teléfono anterior en la portada, un único control del asistente, el saludo antes del titular, las 45 tarjetas y sus rutas, el acceso móvil a la selección y el texto de ayuda en ficha.
- PASÓ. Pruebas controladas del cambio de saludo a guía a los 2000 ms, aparición y cierre de las viñetas, recorrido completo en scroll, amplitud de pupilas, toque y movimiento reducido. Inspección de la ilustración SVG renderizada.
- PENDIENTE. Recorrido interactivo de la portada en el navegador del equipo.


## 12/12/2026 · Entrada con la esfera original

- PASÓ. ESLint, compilación con TypeScript y 15 pruebas unitarias.
- PASÓ. Se comprobó que la portada sirva el PNG original byte por byte y una versión WebP de 11 630 bytes a 828 px. La portada contiene la entrada, los intervalos CSS, la guía de desplazamiento y las 45 tarjetas. Las fichas muestran el asistente sin repetir la entrada.
- PASÓ. Temporizadores controlados verificaron el saludo a 2.9 segundos, el final a los cinco, Escape, movimiento reducido y la restauración del desplazamiento y foco. Se comprobó que las rutas de catálogo, favoritos y comparador respondan.
- PENDIENTE. Revisión visual del movimiento completo y de la apertura de ojos en navegador.


## Revisión visual 1.1

Revisión local 1.1 · 12/12/2026. Orbe único con máscara de contorno, entrada una vez por sesión de pestaña, cabecera simplificada, catálogo y ayuda móvil. Ver FACTOR_PHONE_VISUAL_REPAIR_STATUS.md para pruebas, límites y revisión pendiente. Sin despliegue.


## Ficha animada de producto · 1.2

ESLint y compilación de producción con comprobación de tipos correctos. Pasaron 15 pruebas unitarias. Edge 158 verificó la navegación desde «Ver», las cinco animaciones de entrada, la selección desde dos fichas y las dos columnas de variantes en el comparador. Se revisaron 320, 390, 768, 1024 y 1440 px. Con movimiento reducido, la ficha se mostró directamente.

## Vista rápida 1.3

Edge 158 local. Catálogo a la izquierda y ficha a la derecha, cambio de equipo, corazón sincronizado, dos variantes, cierre, ficha completa, favoritos y Escape en Inicio. Ejercicio de 1440, 1024 y 390 px con fuentes de reserva. Pruebas unitarias 15/15. Verificación táctil en dispositivo físico pendiente.

Fase 06 parcial · 1.4. npm.cmd test 18/18, npm.cmd run lint y next build --webpack correctos. Edge 158, 1280 y 360 px. Dos equipos de RD,500 más RD de envío ficticio dieron RD,150. Cantidad y pedido persistieron al recargar. Cancelación verificada. Pruebas del servidor cubren precio, variantes, cantidad, stock, duplicado, aislamiento, vencimiento y dos compradores concurrentes. Pendiente la prueba en PostgreSQL. Reanudar con CONTINUAR FASE 06.

1.5 · npm.cmd run lint, next build --webpack, 19 pruebas unitarias. Edge 158 en base aislada, acceso único, permisos de agente, conflicto de revisión, revocación, 45 equipos y actualización de Redmi A5 en catálogo y ficha. Anchos 1360 y 390. No se creó cuenta en el perfil local.

Refinamiento V2 · Fase A. Inventario y línea base completos dentro del alcance descrito en FACTOR_PHONE_REFINEMENT_V2_STATUS.md. Se registran 24 incidencias y ocho capturas. Confirmados espera previa a la intro, redistribución de vista rápida, desigualdad de escala fotográfica y vacío de Ofertas sin acción propia. La interfaz continúa en 1.5. Siguiente fase B.

Refinamiento V2 fase B · Intro sincronizada desde la primera pantalla blanca. 6386 → 5023 ms observados. Scroll reversible y cabecera persistente. ESLint, 19 pruebas y build con tipos correctos. Pendientes trazas, esqueleto frío, resize y tacto. Ver registro V2. Siguiente fase C tras revisión.

Orbis V4 candidato local. Nueva paleta violeta, portada y despertar, ayuda contextual y guía. Compilación, ESLint, 21 pruebas y recorrido Edge comprobados dentro del alcance del registro FACTOR_PHONE_ORBIS_V4_STATUS.md. La carga real de Space Grotesk y DM Sans quedó sin acreditar por DNS. Se conserva la auditoría V2 aparte.

Refinamiento V2 C–E aplicado sobre Orbis V4. Ver registro FACTOR_PHONE_REFINEMENT_V2_STATUS.md para evidencia, alcance y pendientes. Siguiente fase F de verificación transversal. Sin publicación.

Fase 07 parcial · Admin 1.6. Altas ocultas, duplicación, métricas de inventario, movimientos y restauración con auditoría. Tabla draft_products aditiva en SQLite. 22 pruebas unitarias, lint y build. Prueba HTTP aislada de sesión, permisos, alta, ajuste, tienda y restauración. Resta publicación comercial, subida de imágenes, variantes administrativas y operaciones de pedidos. Ver ADMIN_LOCAL.md.
Edge 158, base de prueba, 1360 y 390 px. Inicio de sesión con cuenta aislada, alta mediante el formulario, 45→46 equipos en el panel, mostrar un borrador, ajustar 6→4 y confirmar su precio en la vista rápida. Sin desborde en panel móvil. API comprobó restauración 4→6.

Organización de tienda 1.7. Inicio empieza con accesos a catálogo, gamas, marcas, presupuesto y comparador. Conserva los 45 modelos por gama en escritorio y selección en móvil. Menú Explorar ordenado por intención. Ordenación independiente conserva gama, marca y búsqueda. Archivos: page.tsx, store-navigation.tsx, catalog-results.tsx y globals.css. ESLint, 22 pruebas y build correctos. Edge a 1360 y 390 px, sin desborde en Inicio ni catálogo con filtros; verificado orden por nombre con marca Samsung y gama media. Sin publicación.

Orbis · Movimiento restaurado. La bienvenida automática conserva una reproducción por pestaña. Inicio ofrece Repetir bienvenida, con manejo explícito del movimiento reducido. Se añadió flotación de portada y una sombra suave en el escenario; el ratón saca a Orbis del reposo sin pulsar. Archivos: store-intro.tsx, page.tsx, shopping-assistant.tsx, shopping-assistant.module.css y globals.css. ESLint, 22 pruebas y build correctos. Edge verificó repetir la bienvenida, una esfera, salida de reposo con ratón y vista a 390 px sin desborde con movimiento reducido. El ensayo aceleró solo el temporizador de inactividad para comprobar la reacción.

Orbis: por decisión del propietario, Inicio elimina el botón y el código de repetición manual. Se conserva la bienvenida automática una vez por pestaña, la opción de saltarla y la flotación. ESLint de los archivos editados, compilación con tipos y comprobación en Edge de entrada y flotación sin el botón.

Orbis. Edge sin emulación informó prefers-reduced-motion: reduce y ninguna animación. El menú Ayuda y opciones permite seguir el sistema, activar o pausar solo las animaciones de Orbis. Preferencia local por navegador y bienvenida solo una vez por pestaña cuando está activa. Sin botón visible en portada. 22/22 pruebas, ESLint, build y Edge comprobaron inicio reducido, activación, bienvenida al recargar y regreso al sistema.

Bienvenida de Orbis. ESLint, next build --webpack con tipos y 22 pruebas unitarias correctos. Edge verificó la secuencia en escritorio, el encaje y Escape a 390 px, el silencio sin interacción, el ajuste de movimiento reducido y que la recarga no repite la intro. Tras un clic real en Activar sonido, la instrumentación de Web Audio registró los dos tonos a los 2252 y 3600 ms desde el inicio. Falta revisión auditiva por el propietario.
Revalidación del desplazamiento de Orbis en la misma compilación. Edge con catálogo de demostración a 1360 y 390 px verificó cinco puntos intermedios con avance a la derecha, reducción de tamaño, llegada a la esquina y retorno por la misma trayectoria.

Recolor y movimiento. ESLint, compilación y 22 pruebas unitarias correctos. Edge a 1440, 1024, 768 y 390 px sin desborde horizontal; apertura, salida y foco de ficha rápida en escritorio y móvil, salida inmediata con movimiento reducido. Comparar, carrito y acceso a administración cargan. Regresión de Orbis: desplazamiento reversible, bienvenida y dos tonos verificados. Contraste calculado: blanco/cobalto 7.67:1, grafito/porcelana 14.96:1, texto secundario/porcelana 5.72:1. La prueba declara las familias correctas; la carga remota de archivos no se acreditó por DNS.

Prueba local de identidad editorial. Pasaron 22 pruebas unitarias. En Edge se verificó la activación de audio por clic normal sin interruptor, dos tonos sincronizados en la entrada, tono de apertura del asistente, inicio con movimiento reducido pese a una preferencia antigua de pausa y retorno de foco al cerrar vista rápida.

## Intervención visual · FlutterFlow Store
Node portátil 24.24.0. npm run lint y npm test correctos (22/22). Tras el último ajuste, ESLint dirigido a los tres TSX cambiados y next build --webpack correctos, incluidos los tipos. Pruebas locales en Edge con administrador temporal y catálogo de muestra. Desde Factor_Phone, los guiones de revisión están en ..\work\white.cjs y ..\work\white-table.cjs.
Inicio de 320 a 1440 px sin desborde horizontal ni colisión de bloques de cabecera. 45 modelos. Orbis en escala de grises, dos tonos programados tras interacción, avance y retorno con scroll, sin repetición, variante reducida y salto. Comprobados carrusel, vista rápida, consulta integrada, favoritos, selección de dos equipos, plegado, sugerencia Samsung, rutas de ofertas, carrito, listado Samsung, ficha completa y acceso a System. Tras el ajuste de tabla, a 320/360/390/768 px las etiquetas no desbordan y quedan respectivamente 6/6/6/14 px de separación con Orbis. No se realizaron transacciones, pruebas de BD externa ni de Safari o dispositivos físicos. Se bloqueó la descarga de Google Fonts durante la prueba para comprobar los tipos de sistema. La prueba de sonido mide programación, no volumen ni reproducción física.

## Ajustes gráficos de Factor Phone
La compilación de producción incluye la corrección del nombre. ESLint y 22 pruebas unitarias pasaron. El guion Edge ../work/factor-phone-check.cjs revisa la ficha que cambia con las flechas sin cerrar el panel, foco al cerrar, reproducción con movimiento reducido y recorrido de Orbis a 1050 y 390 px. Se revisaron las fotografías de Inicio, catálogo y ficha abierta en la demostración local.
