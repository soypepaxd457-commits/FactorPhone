# Progreso de Factor Phone

Fecha: 12/12/2026  
Fase activa: 05 — Comparador y favoritos  
Estado: VALIDADA, PENDIENTE DE APROBACIÓN  
Aprobaciones: 00 a 04. El usuario aprobó la Fase 04 y autorizó continuar con la Fase 05.  
Fases 06 a 13: pendientes.

La Fase 05 agregó favoritos locales por modelo y comparación de hasta tres variantes. Ambos se pueden gestionar desde tarjetas, inicio y fichas. Una consulta al catálogo actualiza los datos de las variantes, y las fichas preliminares y comerciales conservan su separación. Se verificó el flujo en Edge desde el servidor iniciado por el usuario.

Punto de recuperación: ver [ULTIMO_INFORME.md](ULTIMO_INFORME.md) y [TESTING.md](TESTING.md). Tras aprobar la Fase 05, abrir `prompts/06_Carrito_y_checkout.txt`.

## Avance visual

Bloques visuales 01 y 02 aplicados. Ver [PROGRESO_VISUAL.md](PROGRESO_VISUAL.md) para las pruebas, la revisión pendiente en navegador y el siguiente bloque.


Prioridad del usuario registrada en [PROGRESO_VISUAL.md](PROGRESO_VISUAL.md). Se aplicó la portada editorial y el catálogo completo en PC. El bloque de navegación adaptativa sigue pendiente.


El catálogo de revisión local usa los 45 modelos del Excel y sus fotos incrustadas. Ver [PROGRESO_VISUAL.md](PROGRESO_VISUAL.md). Los precios quedan pendientes.


Se aplicaron la entrada progresiva, las transiciones de búsqueda y carga, y las microinteracciones de gamas y jingle. El logo gráfico queda pendiente de sus recursos. Ver [PROGRESO_VISUAL.md](PROGRESO_VISUAL.md).


El asistente contextual está integrado en la portada, las fichas y las demás vistas de tienda. Ver [PROGRESO_VISUAL.md](PROGRESO_VISUAL.md).


La tienda usa el logo actual de Factor Phone y un asistente con expresiones y desplazamiento progresivo. Ver [PROGRESO_VISUAL.md](PROGRESO_VISUAL.md).


La portada usa al asistente como protagonista. Ver [PROGRESO_VISUAL.md](PROGRESO_VISUAL.md) para la secuencia y las pruebas.


La nueva entrada usa el PNG original de la esfera violeta. Secuencia y pruebas en [PROGRESO_VISUAL.md](PROGRESO_VISUAL.md).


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

Refinamiento V2 · Fase A. Inventario y línea base completos dentro del alcance descrito en FACTOR_PHONE_REFINEMENT_V2_STATUS.md. Se registran 24 incidencias y ocho capturas. Confirmados espera previa a la intro, redistribución de vista rápida, desigualdad de escala fotográfica y vacío de Ofertas sin acción propia. La interfaz continúa en 1.5. Siguiente fase B.

Refinamiento V2 fase B · Intro sincronizada desde la primera pantalla blanca. 6386 → 5023 ms observados. Scroll reversible y cabecera persistente. ESLint, 19 pruebas y build con tipos correctos. Pendientes trazas, esqueleto frío, resize y tacto. Ver registro V2. Siguiente fase C tras revisión.

Orbis V4 candidato local. Nueva paleta violeta, portada y despertar, ayuda contextual y guía. Compilación, ESLint, 21 pruebas y recorrido Edge comprobados dentro del alcance del registro FACTOR_PHONE_ORBIS_V4_STATUS.md. La carga real de Space Grotesk y DM Sans quedó sin acreditar por DNS. Se conserva la auditoría V2 aparte.

Refinamiento V2 C–E aplicado sobre Orbis V4. Ver registro FACTOR_PHONE_REFINEMENT_V2_STATUS.md para evidencia, alcance y pendientes. Siguiente fase F de verificación transversal. Sin publicación.

Fase 07 parcial · Admin 1.6. Altas ocultas, duplicación, métricas de inventario, movimientos y restauración con auditoría. Tabla draft_products aditiva en SQLite. 22 pruebas unitarias, lint y build. Prueba HTTP aislada de sesión, permisos, alta, ajuste, tienda y restauración. Resta publicación comercial, subida de imágenes, variantes administrativas y operaciones de pedidos. Ver ADMIN_LOCAL.md.

Organización de tienda 1.7. Inicio empieza con accesos a catálogo, gamas, marcas, presupuesto y comparador. Conserva los 45 modelos por gama en escritorio y selección en móvil. Menú Explorar ordenado por intención. Ordenación independiente conserva gama, marca y búsqueda. Archivos: page.tsx, store-navigation.tsx, catalog-results.tsx y globals.css. ESLint, 22 pruebas y build correctos. Edge a 1360 y 390 px, sin desborde en Inicio ni catálogo con filtros; verificado orden por nombre con marca Samsung y gama media. Sin publicación.

Orbis · Movimiento restaurado. La bienvenida automática conserva una reproducción por pestaña. Inicio ofrece Repetir bienvenida, con manejo explícito del movimiento reducido. Se añadió flotación de portada y una sombra suave en el escenario; el ratón saca a Orbis del reposo sin pulsar. Archivos: store-intro.tsx, page.tsx, shopping-assistant.tsx, shopping-assistant.module.css y globals.css. ESLint, 22 pruebas y build correctos. Edge verificó repetir la bienvenida, una esfera, salida de reposo con ratón y vista a 390 px sin desborde con movimiento reducido. El ensayo aceleró solo el temporizador de inactividad para comprobar la reacción.

Orbis: por decisión del propietario, Inicio elimina el botón y el código de repetición manual. Se conserva la bienvenida automática una vez por pestaña, la opción de saltarla y la flotación. ESLint de los archivos editados, compilación con tipos y comprobación en Edge de entrada y flotación sin el botón.

Orbis. Edge sin emulación informó prefers-reduced-motion: reduce y ninguna animación. El menú Ayuda y opciones permite seguir el sistema, activar o pausar solo las animaciones de Orbis. Preferencia local por navegador y bienvenida solo una vez por pestaña cuando está activa. Sin botón visible en portada. 22/22 pruebas, ESLint, build y Edge comprobaron inicio reducido, activación, bienvenida al recargar y regreso al sistema.

Orbis. La entrada muestra primero un signo de pregunta y luego «Hola, bienvenido». La portada anuncia «Bienvenido a Factor Phone Store». Dos tonos suaves acompañan los parpadeos de la intro si el visitante pulsa Activar sonido. Lista para revisión local.

Recolor de tienda y Orbis. Paleta porcelana, grafito y cobalto, tipografía variable Space Grotesk / DM Sans y sistema de movimiento compartido. Lista para revisión local. Pendiente comprobar la descarga efectiva de fuentes en un navegador con acceso al servicio.

Identidad editorial y Orbis. Portada de tinta azul, papel cálido y rojo óxido. La entrada es automática una vez por pestaña, con una variante de fundido en movimiento reducido. Sin selectores de sonido ni animación. Web Audio intenta reproducir los tonos sincronizados cuando el navegador lo permite y utiliza las interacciones normales para habilitarlos.

## Rediseño visual de la tienda · FlutterFlow Store
Intervención sobre el sistema visual de la fase 02. Se mantienen Factor_Phone como proyecto y sus datos. Se reemplazaron los logos públicos por texto, la portada por un carrusel manual de cinco dispositivos y la paleta por blanco, negro y azul. Orbis usa el arte original en monocromo con una sola bienvenida. En la vista rápida, la ayuda se integra en el panel. Bandeja de comparación plegable. Pendiente de revisión del propietario. Sin publicación.

## Ajustes tras la revisión visual · Factor Phone
Nombre público «Factor Phone». Las flechas del carrusel actualizan el modelo y la ficha abierta en el mismo panel. La ficha incluye sus propias flechas cuando se abre desde la portada. Se ajustaron la trayectoria de Orbis y las proporciones de las fotos del catálogo que tenían más margen en el archivo original. Se alinearon los títulos de las gamas.
