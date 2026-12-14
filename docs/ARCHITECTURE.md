# Arquitectura propuesta en la Fase 00

## Base y límites

Factor Phone parte del kit V4 en una carpeta nueva. Se propone una aplicación modular con Next.js (App Router), TypeScript estricto, Tailwind CSS, PostgreSQL y Prisma. Una aplicación y una base relacional simplifican el despliegue y permiten transacciones compartidas para pedidos e inventario. Los módulos de interfaz, lógica comercial, persistencia y adaptadores externos tendrán límites explícitos. Las rutas privadas y escrituras deben validar autorización e insumos en servidor. La Fase 01 verificará la versión LTS de Node y la compatibilidad de herramientas, fijará versiones estables y creará el lockfile. Node 26 y npm están presentes en la máquina, pero el entorno de aplicación aún debe prepararse.

- Local y pruebas con bases y credenciales separadas. Proponer PostgreSQL local o contenedor según disponibilidad. Staging protegido por autenticación y fuera del índice. Producción utiliza cuentas del titular y carece de datos demo.
- Catálogo borrador importado de manera explícita e idempotente por ID de origen. Variantes, fotos, comercialización e inventario se confirman por separado. Conservar los cinco segmentos del kit, mapear prémium a alta para la navegación pública inicial y preservar el subsegmento original. Son cuatro gamas públicas.
- Las referencias visuales orientan la jerarquía y la búsqueda por presupuesto. Prevalecen SPECIFICATION.txt y DESIGN.md para tarjetas verticales, los tres datos técnicos visibles, carruseles manuales y cuatro gamas. Paleta y logo permanecen pendientes. Usar tokens neutrales provisorios, foco visible, movimiento reducido y el nombre escrito.
- Buscar por texto, marcas, gama, condición y disponibilidad. Evaluar el precio y la disponibilidad sobre la misma variante elegible. Usar filtros compartibles en URL y reglas transparentes para presupuesto.

## Modelo de datos propuesto

| Área | Entidades y reglas |
|---|---|
| Catálogo | Brand y Range/Category relacionan Product con ProductVariant, ProductImage y TechnicalSpecification. Slug de marca único y slug de producto único dentro de su marca. SKU único al crear cada variante. Condición y capacidad por variante, fuente y fecha para atributos verificados, desconocidos como nulos. Índices en claves de relación y filtros de publicación, gama, marca y precio. |
| Existencias | Stock por variante, InventoryMovement y reserva con expiración. Actualización atómica en base de datos para verificar unidades, reservar, descontar o liberar. Un cambio administrativo requiere registro y motivo. |
| Comercio | Cart, Order y OrderItem con cantidad, SKU y datos históricos de variante, más instantáneas de precio, impuestos, descuento, envío, total y términos. Dinero en centavos DOP como enteros. Validación y recálculo en servidor, confirmación cuando cambie el total y una clave de idempotencia única por operación de compra. |
| Pagos y entrega | Payment registra estado separado del pedido. ID de evento único por proveedor e integración verificada en entorno de pruebas. DeliveryZone y Shipment cubren tarifa, retiro y seguimiento. ReturnRequest registra solicitudes y resoluciones. El comprobante fiscal autorizado se referencia aparte. |
| Usuarios y operación | User/roles, Favorite opcional sincronizado y AdminAuditLog. Invitado como flujo principal. Sesiones revocables y MFA administrativo en producción. Seguimiento privado mediante token aleatorio de alcance limitado, almacenado como hash. Favoritos y comparador guardan identificadores sin datos sensibles en el navegador. |
| Contenido y privacidad | Banner/Collection, Promotion y StoreSettings para contenido y servicios. LegalDocumentVersion conserva publicaciones inmutables. LegalAcceptance registra versión, fecha y pedido; consentimientos opcionales separados. Retener solo los datos necesarios según procedimiento aprobado. |

## Rutas y componentes previstos

| Rutas | Componentes y responsabilidad |
|---|---|
| /, /celulares, /gamas/[gama], /marcas/[marca], /ofertas, /novedades, /accesorios | Encabezado, banner, búsqueda por presupuesto, navegación de marcas, carruseles manuales, cuadrícula de tarjetas, filtros, paginación y estados vacíos. |
| /celulares/[marca]/[modelo] | Galería, selector de variante, bio, precio y disponibilidad de la variante, ficha expandible, compra y alternativas. |
| /comparar, /favoritos | Bandeja de comparación de hasta tres, tabla accesible de fichas y lista persistente de favoritos. |
| /carrito, /checkout, /pedido/[referencia], /cuenta | Líneas de carrito, checkout invitado, revisión del total, seguimiento con control de acceso y cuenta opcional. |
| /admin, /admin/productos, /admin/inventario, /admin/pedidos, /admin/configuracion | Formularios con autorización en servidor, reglas de publicación, tarifas, políticas, auditoría y reportes restringidos. |
| /legal/[documento], /contacto, /sitemap.xml, /robots.txt | Políticas revisadas, contacto real, URLs públicas canónicas y control de indexación. |

## Infraestructura y costo de referencia

**Decisión posterior al cierre de la Fase 00.** Usar Netlify como primera opción para la prueba en línea y elegir después el hosting definitivo con dominio propio bajo control del titular. La arquitectura local conserva Next.js y PostgreSQL. Netlify admite Next.js App Router y renderizado en servidor. Para la vista de pruebas, provisionar PostgreSQL de staging accesible desde la aplicación, separado de las bases locales y futuras bases reales. Definir credenciales de servidor, acceso restringido a la vista, copias y alcance antes de configurar la cuenta o desplegar. La semilla local conserva su restricción de loopback. El conjunto de datos para staging se preparará en su fase. La comparación de costos de Railway se conserva como antecedente, sin proveedor final elegido.

Fuentes para la vista de pruebas. [Next.js en Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/) · [Control de acceso](https://docs.netlify.com/manage/security/secure-access-to-sites/overview/) · [Dominios](https://docs.netlify.com/manage/domains/manage-domains/assign-a-domain-to-your-site-app/)

Desarrollo local sobre equipo existente, sin contratar servicios en esta fase. GitHub privado y Railway siguen como candidatos para una fase autorizada de infraestructura. Railway publica mínimos mensuales de USD 5 en Hobby y USD 20 en Pro, aplicados al consumo. Con las tarifas publicadas de RAM, CPU, transferencia y volúmenes, dos servicios que promedien en conjunto 1 GB de RAM, 0,25 vCPU, 2 GB de volumen y 10 GB de transferencia al mes modelan USD 15,80 en recursos. Con Pro, el mínimo de ese escenario ilustrativo sería USD 20 mensuales, antes de servicios separados o impuestos. Medir consumo real en staging antes de aprobar presupuesto. Dominio, correo, almacenamiento de fotos, copias, pasarela y facturación requieren estimación y aprobación según proveedor. Ninguna tarifa representa un compromiso.

Fuentes consultadas el 12/12/2026. [Tarifas de Railway](https://docs.railway.com/pricing) · [Facturación de Railway](https://docs.railway.com/pricing/understanding-your-bill) · [Planes de GitHub](https://github.com/pricing)

Usar base privada, almacenamiento persistente para fotos propias o licenciadas, restauración probada, HTTPS, secretos administrados y rollback documentado. El titular confirma presupuesto, acceso, infraestructura, identidad de marca y servicios comerciales. Las validaciones de normativa, régimen, temas fiscales y políticas corresponden a la fase dedicada, con fuentes vigentes y revisión de los responsables dominicanos.

## Decisiones iniciales de implementación (Fase 01)

La base objetivo es Node 24 LTS con Next.js, Tailwind, PostgreSQL y Prisma 7. Se implementó el alcance de catálogo, variantes, ficha técnica, imágenes y movimientos de inventario. Carrito, reservas, pedidos, pagos, roles y documentos comerciales seguirán sus fases autorizadas. La migración SQL incluye restricciones para precios y stock no negativos, capacidad positiva, SKU normalizado y relación de aislamiento compuesta por ID y marca demo. El ajuste de inventario cambia stock y crea su movimiento en una transacción.

En Windows x64, el preparador local utiliza binarios de Node y PostgreSQL dentro del proyecto para reproducir las pruebas con dos bases en loopback. Es una herramienta de desarrollo. El destino de staging y el hosting final usarán sus propias instalaciones y credenciales.

El catálogo borrador solo se importa en factor_phone_demo local con activación expresa. Conserva el segmento original y omite el precio y las existencias de referencia. Las pruebas de escritura usan factor_phone_test. El acceso a la tienda futura consulta productos publicados y excluye los borradores. La comprobación de la migración, concurrencia y arranque del stack está pendiente.

## Lectura de catálogo en Fase 03

Las rutas comerciales consultan PostgreSQL con estado publicado, marca demo desactivada y variantes activas. En el entorno local factor_phone_demo, la vista de muestra reutiliza el archivo de entrada y su validador. Esto permite revisar los borradores sin depender de que la base demo esté iniciada. Su importación en PostgreSQL sigue siendo idempotente y se comprueba aparte. Los importes y el stock ficticios se limitan al Equipo de prueba y no se persisten. Para fotos publicables, se usa un archivo autorizado dentro de public/productos. Las fichas sin archivo reciben un marcador. Se mantiene pendiente el proveedor de almacenamiento para staging.

El build actual usa Webpack por la falta de permisos para el enlace que Turbopack intenta crear al cargar Prisma en Windows.

AnTuTu es opcional por variante. El adaptador lee `details.antutu`, con `score` entero positivo, `version` y `sourceUrl` HTTPS. Los borradores actuales no contienen un puntaje verificado. Se reutiliza la columna JSON de especificaciones.

## Búsqueda y promociones en Fase 04

La búsqueda conserva criterios en URL y presenta 12 resultados por página. Para el catálogo inicial, las variantes activas se leen de la base y se evalúan en servidor. Precio, condición y disponibilidad deben coincidir en la misma variante. El endpoint de sugerencias consulta solo nombres y marcas visibles y desactiva la caché compartida. La vista local de demostración continúa aislada.

VariantPromotion guarda evidencia de verificación, precio anterior, precio promocional y fechas UTC por SKU. Una promoción requiere una variante activa, publicada, con stock, precio actual igual al descuento aprobado y vigencia actual. La evidencia queda en el servidor y el precio anterior se ve en el detalle. La administración de promociones se incorporará en su fase correspondiente.

## Comparador y favoritos en Fase 05

El navegador guarda referencias de ruta y SKU en localStorage. Favoritos admite una entrada por modelo y Comparar identifica cada variante por modelo y SKU, con máximo de tres. Si se bloquea el almacenamiento, se mantiene la selección en memoria durante la sesión. El endpoint resuelve solo referencias válidas del catálogo del entorno y devuelve los datos necesarios para la vista. La sincronización con cuentas requiere implementar la cuenta y sus controles de acceso. La consulta desde el comparador abre la ficha de variante. El carrito se agregará en Fase 06.

## Base visual de la interfaz

`src/app/globals.css` centraliza los tokens del documento maestro visual. Playfair Display y Plus Jakarta Sans se solicitan desde el navegador mediante una hoja de Google Fonts; Georgia y la fuente de sistema permiten usar la interfaz si el proveedor no responde. Las referencias de diseño se conservan fuera de `public/`.


## Revisión visual 1.1

Revisión local 1.1 · 12/12/2026. Orbe único con máscara de contorno, entrada una vez por sesión de pestaña, cabecera simplificada, catálogo y ayuda móvil. Ver FACTOR_PHONE_VISUAL_REPAIR_STATUS.md para pruebas, límites y revisión pendiente. Sin despliegue.


## Vista rápida 1.3

Revisión 1.3 · Ficha rápida. Ver abre un diálogo lateral en escritorio y central hasta 900 px. La ficha completa conserva la URL de cada variante. Se reutilizan summarizeDevice y SelectionButtons. Interfaz roja, negra y marfil con amarillo en acciones. Corazón, foto y Ver con movimiento opcional.

## Fase 06 · Corte local 1.4

Carrito, compra invitada y reservas con equipo ficticio en /carrito. Se accede por el icono de la cabecera. Solo funciona en el modo de catálogo local. El carrito guarda SKU y cantidad en el navegador. La sesión anónima utiliza una cookie HttpOnly de siete días. La reserva dura 15 minutos. La siguiente consulta libera las reservas vencidas. El propietario puede cancelar y consultar las últimas diez reservas desde el navegador que las creó.

La simulación de recogida cuesta cero y la de entrega RD$150. Son parámetros de ensayo. Contacto y dirección ficticios predefinidos. Sin cobros, datos personales ni valor fiscal. Los precios de los 45 modelos siguen pendientes.

Archivos principales en src/app/carrito, src/lib/checkout/sandbox.ts, src/app/layout.tsx, src/app/components/catalog-product.tsx, tests/unit/checkout.test.ts. SQLite de Node 24 en .factor-phone/checkout-demo.sqlite, excluido del respaldo. Transacción BEGIN IMMEDIATE, total recalculado, token de reintento por sesión e instantánea de importes en centavos.

Siguiente bloque al reanudar la fase 06. Completar repositorio PostgreSQL y migraciones de prueba para persistencia en hosting, historial de estados y políticas de expiración. Configurar zonas, métodos, datos de contacto y condiciones comerciales cuando el titular los confirme. Mantener la fase 07 de administración aplazada. No publicar. Esfuerzo sugerido alto para la integración de inventario.

Administración local 1.5 · Fase 07 parcial adelantada por solicitud del propietario. Cuenta única mediante scripts/crear-admin.ps1, /system y /api/system. Persistencia y auditoría en src/lib/admin. Acceso delegado de catálogo por una hora. Instrucciones en ADMIN_LOCAL.md. No se han configurado credenciales reales, Google ni proveedor autónomo. Siguen pendientes PostgreSQL, MFA, publicación, altas de nuevos modelos y gestión avanzada de pedidos.

Fase 07 parcial · Admin 1.6. Altas ocultas, duplicación, métricas de inventario, movimientos y restauración con auditoría. Tabla draft_products aditiva en SQLite. 22 pruebas unitarias, lint y build. Prueba HTTP aislada de sesión, permisos, alta, ajuste, tienda y restauración. Resta publicación comercial, subida de imágenes, variantes administrativas y operaciones de pedidos. Ver ADMIN_LOCAL.md.
