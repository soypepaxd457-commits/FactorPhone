# Plan de ejecución y aceptación

Este documento operacionaliza PLAN.md para el proyecto nuevo. Cada fila siguiente requiere aprobación de la anterior, salvo mantenimiento posterior con alcance explícito. La preparación de documentos y configuraciones se ajusta a la fase autorizada y las acciones externas conservan sus permisos específicos.

| Fase | Entrega | Evidencia para aprobar |
|---|---|---|
| 00 | Inspección, arquitectura, riesgos y plan | Kit V4 y estado inicial constatados, inventario coherente, dependencias y criterios documentados. |
| 01 | Base local y modelo de datos | Instalar versiones compatibles, ejecutar lint, tipos y build. Migración en una base local limpia, seed demo idempotente y publicación desactivada. Instrucciones reproducibles. |
| 02 | Identidad provisional y página inicial | Menú de cuatro gamas, banner moderado y carruseles manuales con teclado, tacto y movimiento reducido. Revisar 360, 390, 768, 1024 y 1440 px. |
| 03 | Catálogo, ficha y variantes | Cuadrícula adaptable. Solo procesador, RAM física y almacenamiento en la tarjeta. Ficha accesible, foto faltante identificada, variante actualiza precio y estado, agotados sin compra. |
| 04 | Búsqueda y filtros | Probar filtros combinados, marcas múltiples, acentos, presupuesto en centavos, misma variante elegible, sin resultados, orden y navegación atrás. |
| 05 | Comparador y favoritos | Favoritos y selección sobreviven recarga sin cuenta. El comparador bloquea duplicados y cuarta selección, compara dos o tres y permite ocultar iguales. |
| 06 | Carrito, checkout invitado y pedidos | Pruebas de precio cambiado, stock concurrente, total calculado en servidor, confirmación explícita cuando cambie el total, reintento idempotente y seguimiento privado. |
| 07 | Administración e inventario | CRUD y publicación por rol, movimientos de stock auditados, banners y parámetros editables, acceso ajeno denegado, secretos y datos de clientes fuera de registros públicos. |
| 08 | Pagos, facturación y contenido legal | Métodos deshabilitados por defecto, sandbox con confirmación verificable y event ID idempotente, impuestos sin doble cobro, aceptación versionada, consentimiento separado y pendientes fiscales/legal documentados. |
| 09 | SEO, accesibilidad y rendimiento | Validar sitemap, robots, canonical y JSON-LD; comprobar enlaces públicos, exclusión de borradores y staging, navegación por teclado y mediciones de laboratorio identificadas como tales. |
| 10 | Auditoría de integración | Ejecutar build, lint, tipos, pruebas integradas y de navegador. Registrar resultados de compra, concurrencia, accesibilidad, permisos, copias y restauración. Resolver fallos críticos. |
| 11 | Preparación de staging | Entorno aislado con acceso restringido, migración, prueba de humo, rollback, restauración y presupuesto medido. Desplegar solo con autorización externa específica. |
| 12 | Validación y publicación | Verificar checklist de lanzamiento, catálogo real y licencias, políticas y operación aprobadas, integración comercial probada y autorización de publicación. Cobros reales requieren una autorización aparte. |
| 13 | Mantenimiento | Alcance explícito, prueba de regresión de las áreas afectadas y documentación actualizada. |

## Decisiones y dependencias

- Fase 01 debe confirmar la instalación local de PostgreSQL y la línea de Node compatible. En la inspección se detectaron Node, npm y Git. Docker y psql no aparecieron en PATH. La comprobación del motor y la selección de versiones pertenecen a la Fase 01.
- El kit no incluye fotos confirmadas ni inventario comercial. Usar el catálogo como semilla separada, cada registro en borrador. Cualquier escenario de carrito o pagos en pruebas usa datos ficticios dedicados. Las cifras de la maqueta carecen de uso comercial.
- Las maquetas difieren de la especificación en gamas, presentación de tarjetas y campos técnicos visibles. Aplicar la especificación final. PLAN.md define el orden operativo por encima de la secuencia resumida de la especificación. No quedan contradicciones que impidan arrancar la Fase 01.
- Pendientes del titular antes de habilitar servicios reales: marca y medios, identidad y contacto, variantes, garantía, fotos autorizadas, stock, precios, logística, pagos, política de privacidad y devoluciones, régimen, facturación, dominio y presupuesto.
- Principales riesgos y controles: desbordamiento móvil (teclado, táctil y anchos de referencia), precios y sobreventa (transacciones y prueba concurrente), accesos indebidos (roles y verificación de servidor), datos demo indexados (aislamiento y pruebas de sitemap), fallos de entrega o cobro (estados separados, idempotencia, pruebas sandbox y recuperación).
