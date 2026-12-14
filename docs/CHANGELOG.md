# Registro de cambios
- Kit inicial: consolidación de especificación v3, aclaraciones operativas v3.1, maquetas, catálogo borrador, reglas y prompts por fase. No implica cambios en el código de la aplicación.
- Registrar fecha, fase, archivos, razón, impacto, migraciones y pasos de reversión de cada cambio posterior.

- 11/12/2026 — v4.0: incorporación de ficha única, protocolo de ejecución guiada, cierre con evidencias, recomendaciones adaptativas de modelo/esfuerzo y comandos de aprobación. Se mantienen los 14 prompts, catálogo preliminar, referencias visuales y requisitos existentes. No implica implementación de software.

- 12/12/2026 — Fase 00: arranque limpio con el kit V4 del respaldo. ARCHITECTURE.md documenta stack propuesto, datos, rutas y presupuesto de referencia. PLAN_EJECUCION.md registra riesgos, dependencias y aceptación de cada fase. PROGRESS.md, TESTING.md y ULTIMO_INFORME.md conservan el estado y la evidencia. Cambios documentales sin migración. El kit base se conserva en el respaldo.

- 12/12/2026 — Fase 01: aprobación de la Fase 00 registrada y base local escrita en src/, prisma/ y configuración del proyecto. Se preparó la migración inicial y la semilla de 50 borradores. Se ejecutaron cinco pruebas unitarias. La validación con PostgreSQL y el build quedan bloqueados por dependencias y acceso al entorno. La migración todavía no se aplicó.

- 12/12/2026 — Fase 01: preparado el arranque local desde PowerShell de Windows. El usuario eligió Netlify como primera opción para staging y dejó hosting definitivo y dominio para la fase final. Configuración de Netlify y despliegue se mantienen pendientes.

- 12/12/2026 — cierre de la Fase 01. El usuario completó las pruebas de PostgreSQL con el preparador local. Se conservó el lockfile, se corrigió la exportación de PostCSS y pasaron el lint, la verificación de tipos, el build y las pruebas unitarias.

- 12/12/2026 — Fase 02: portada con navegación, buscador, marcas, carrusel manual, gamas y pie. Se añadieron estados de sección pendiente, carga, error y 404. Queda la revisión visual de la nueva compilación en el navegador de Windows.

- 12/12/2026 — cierre verificado de la Fase 02. Revisión de la portada en Edge, cinco anchos, navegación por teclado y envío de presupuesto. Fase pendiente de aprobación.

- 12/12/2026 — Fase 03: catálogo, detalle, selección de variantes por URL, ficha técnica, fotos pendientes y borradores aislados. Se configuró Webpack para el build local y se amplió la prueba del servicio de publicaciones.

- 12/12/2026 — revisión de Fase 03: se redujo la tarjeta al nombre y tres especificaciones, se agruparon las cuatro gamas, se movieron los precios al detalle y se añadió AnTuTu con versión y fuente. Se creó la página Ofertas con su estado vacío y se añadieron al alcance de Fase 04 las sugerencias de búsqueda y promociones vigentes.

- 12/12/2026 — Fase 04: autocompletado, filtros, orden, paginación, regreso desde ficha y modo Ofertas. Se agregó la migración de promociones y se probaron vigencia, evidencia, precio anterior y aislamiento.

- 12/12/2026 — Fase 05: favoritos locales, acciones desde inicio, cuadrícula y detalle, bandeja de selección, comparación de tres variantes, consulta de datos vigentes y tabla adaptable. Validado en Edge con recarga y teclado.

- 12/12/2026 — Bloques visuales 01 y 02. Documento maestro y referencias íntegras en `referencias/`. `src/app/globals.css` incorpora paleta, tipografías y estados de interacción. El cambio se limita a la presentación y no requiere migración.


- 12/12/2026 — Portada editorial en PC. Se incorporan un iPhone 18 Pro conceptual de dos caras con giro y jingle activado por botón, y el catálogo agrupado desde 1024 px. Se conserva la composición móvil y se reutilizan las tarjetas. Sin dependencias nuevas ni migración.


- 12/12/2026 — Catálogo visual de 45 modelos, con fotografías incrustadas extraídas del Excel. Incorporadas las referencias de AnTuTu de la hoja Verificación. Los modelos conservan sus rutas y estados preliminares. Sin cambios de base de datos ni migraciones.


- 12/12/2026 — Entrada escalonada, revelado del catálogo en PC, menú de búsqueda animado, esqueleto de carga y adaptación de dos microinteracciones Lucian. Sin dependencias nuevas.


- 12/12/2026 — Asistente de compras basado en la referencia del proyecto. Saludo sobre la portada, viñeta contextual, panel de ayuda y seguimiento acotado del puntero sin dependencias nuevas.


- 12/12/2026 — Logo oficial en encabezado y pie, y ajuste al fondo negro de la imagen. El asistente usa una sola instancia durante su transición al hacer scroll, incluye expresiones contextuales y sigue exclusivamente el ratón.


- 12/12/2026 — Rediseño de bienvenida con personaje completo, mirada visible y guía de desplazamiento. Se eliminó el simulacro de teléfono giratorio de la portada y su jingle. La selección de teléfonos se muestra antes en móvil.


- 12/12/2026 — Se reemplazó el personaje por el orbe violeta entregado y se añadió una entrada de cinco segundos con apertura de ojos y revelado de la tienda.


## Revisión visual 1.1

Revisión local 1.1 · 12/12/2026. Orbe único con máscara de contorno, entrada una vez por sesión de pestaña, cabecera simplificada, catálogo y ayuda móvil. Ver FACTOR_PHONE_VISUAL_REPAIR_STATUS.md para pruebas, límites y revisión pendiente. Sin despliegue.


## Ficha animada de producto · 1.2

Las tarjetas de Inicio, catálogo, resultados y favoritos abren el detalle con «Ver». «Comparar» se activa desde la ficha. En la ficha la foto se desplaza a la derecha y el panel redondeado muestra el encabezado, las acciones y los datos por etapas. En móvil el panel aparece debajo de la foto.

ESLint y compilación de producción con comprobación de tipos correctos. Pasaron 15 pruebas unitarias. Edge 158 verificó la navegación desde «Ver», las cinco animaciones de entrada, la selección desde dos fichas y las dos columnas de variantes en el comparador. Se revisaron 320, 390, 768, 1024 y 1440 px. Con movimiento reducido, la ficha se mostró directamente.

Vista previa local en el puerto 3040. Pendiente de valoración visual del usuario. En móvil, con la bandeja de comparación abierta, parte de la ficha queda más abajo y se alcanza desplazando la página.

## Vista rápida 1.3

Revisión 1.3 · Ficha rápida. Ver abre un diálogo lateral en escritorio y central hasta 900 px. La ficha completa conserva la URL de cada variante. Se reutilizan summarizeDevice y SelectionButtons. Interfaz roja, negra y marfil con amarillo en acciones. Corazón, foto y Ver con movimiento opcional.

## Fase 06 · Corte local 1.4

Carrito, compra invitada y reservas con equipo ficticio en /carrito. Se accede por el icono de la cabecera. Solo funciona en el modo de catálogo local. El carrito guarda SKU y cantidad en el navegador. La sesión anónima utiliza una cookie HttpOnly de siete días. La reserva dura 15 minutos. La siguiente consulta libera las reservas vencidas. El propietario puede cancelar y consultar las últimas diez reservas desde el navegador que las creó.

La simulación de recogida cuesta cero y la de entrega RD$150. Son parámetros de ensayo. Contacto y dirección ficticios predefinidos. Sin cobros, datos personales ni valor fiscal. Los precios de los 45 modelos siguen pendientes.

Archivos principales en src/app/carrito, src/lib/checkout/sandbox.ts, src/app/layout.tsx, src/app/components/catalog-product.tsx, tests/unit/checkout.test.ts. SQLite de Node 24 en .factor-phone/checkout-demo.sqlite, excluido del respaldo. Transacción BEGIN IMMEDIATE, total recalculado, token de reintento por sesión e instantánea de importes en centavos.

Siguiente bloque al reanudar la fase 06. Completar repositorio PostgreSQL y migraciones de prueba para persistencia en hosting, historial de estados y políticas de expiración. Configurar zonas, métodos, datos de contacto y condiciones comerciales cuando el titular los confirme. Mantener la fase 07 de administración aplazada. No publicar. Esfuerzo sugerido alto para la integración de inventario.

Administración local 1.5 · Fase 07 parcial adelantada por solicitud del propietario. Cuenta única mediante scripts/crear-admin.ps1, /system y /api/system. Persistencia y auditoría en src/lib/admin. Acceso delegado de catálogo por una hora. Instrucciones en ADMIN_LOCAL.md. No se han configurado credenciales reales, Google ni proveedor autónomo. Siguen pendientes PostgreSQL, MFA, publicación, altas de nuevos modelos y gestión avanzada de pedidos.

Refinamiento V2 fase B · Intro sincronizada desde la primera pantalla blanca. 6386 → 5023 ms observados. Scroll reversible y cabecera persistente. ESLint, 19 pruebas y build con tipos correctos. Pendientes trazas, esqueleto frío, resize y tacto. Ver registro V2. Siguiente fase C tras revisión.

Orbis V4 candidato local. Nueva paleta violeta, portada y despertar, ayuda contextual y guía. Compilación, ESLint, 21 pruebas y recorrido Edge comprobados dentro del alcance del registro FACTOR_PHONE_ORBIS_V4_STATUS.md. La carga real de Space Grotesk y DM Sans quedó sin acreditar por DNS. Se conserva la auditoría V2 aparte.

Refinamiento V2 C–E aplicado sobre Orbis V4. Ver registro FACTOR_PHONE_REFINEMENT_V2_STATUS.md para evidencia, alcance y pendientes. Siguiente fase F de verificación transversal. Sin publicación.

Fase 07 parcial · Admin 1.6. Altas ocultas, duplicación, métricas de inventario, movimientos y restauración con auditoría. Tabla draft_products aditiva en SQLite. 22 pruebas unitarias, lint y build. Prueba HTTP aislada de sesión, permisos, alta, ajuste, tienda y restauración. Resta publicación comercial, subida de imágenes, variantes administrativas y operaciones de pedidos. Ver ADMIN_LOCAL.md.

Organización de tienda 1.7. Inicio empieza con accesos a catálogo, gamas, marcas, presupuesto y comparador. Conserva los 45 modelos por gama en escritorio y selección en móvil. Menú Explorar ordenado por intención. Ordenación independiente conserva gama, marca y búsqueda. Archivos: page.tsx, store-navigation.tsx, catalog-results.tsx y globals.css. ESLint, 22 pruebas y build correctos. Edge a 1360 y 390 px, sin desborde en Inicio ni catálogo con filtros; verificado orden por nombre con marca Samsung y gama media. Sin publicación.

Orbis · Movimiento restaurado. La bienvenida automática conserva una reproducción por pestaña. Inicio ofrece Repetir bienvenida, con manejo explícito del movimiento reducido. Se añadió flotación de portada y una sombra suave en el escenario; el ratón saca a Orbis del reposo sin pulsar. Archivos: store-intro.tsx, page.tsx, shopping-assistant.tsx, shopping-assistant.module.css y globals.css. ESLint, 22 pruebas y build correctos. Edge verificó repetir la bienvenida, una esfera, salida de reposo con ratón y vista a 390 px sin desborde con movimiento reducido. El ensayo aceleró solo el temporizador de inactividad para comprobar la reacción.

Orbis: por decisión del propietario, Inicio elimina el botón y el código de repetición manual. Se conserva la bienvenida automática una vez por pestaña, la opción de saltarla y la flotación. ESLint de los archivos editados, compilación con tipos y comprobación en Edge de entrada y flotación sin el botón.

Orbis. Edge sin emulación informó prefers-reduced-motion: reduce y ninguna animación. El menú Ayuda y opciones permite seguir el sistema, activar o pausar solo las animaciones de Orbis. Preferencia local por navegador y bienvenida solo una vez por pestaña cuando está activa. Sin botón visible en portada. 22/22 pruebas, ESLint, build y Edge comprobaron inicio reducido, activación, bienvenida al recargar y regreso al sistema.

13/12/2026 - Bienvenida de Orbis. store-intro.tsx y store-intro.module.css sincronizan saludo, parpadeos y sonido opcional. page.tsx y globals.css sustituyen la presentación de Orbis por el título de tienda. Sin migración.

Factor Phone. Se actualizan roles de color en globals.css, movimiento en store-motion.css y store-motion.tsx, salida de la vista rápida en device-browser.tsx y reflejos de Orbis en shopping-assistant.module.css. Sin migración.

Portada editorial, colores y etiquetas de catálogo en store-identity.css y page.tsx. Audio compartido en orbis-audio.ts y retirada del selector heredado de Orbis. Se mantienen la entrada, el desplazamiento reversible y el acceso a ayuda.

## Rediseño visual de la tienda · FlutterFlow Store
Intervención sobre el sistema visual de la fase 02. Se mantienen Factor_Phone como proyecto y sus datos. Se reemplazaron los logos públicos por texto, la portada por un carrusel manual de cinco dispositivos y la paleta por blanco, negro y azul. Orbis usa el arte original en monocromo con una sola bienvenida. En la vista rápida, la ayuda se integra en el panel. Bandeja de comparación plegable.

## Ajustes tras la revisión visual · Factor Phone
Nombre público «Factor Phone». Las flechas del carrusel actualizan el modelo y la ficha abierta en el mismo panel. La ficha incluye sus propias flechas cuando se abre desde la portada. Se ajustaron la trayectoria de Orbis y las proporciones de las fotos del catálogo que tenían más margen en el archivo original. Se alinearon los títulos de las gamas.
