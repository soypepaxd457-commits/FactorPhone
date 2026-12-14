# Diseño acordado
Identidad: tienda multimarca, minimalismo comercial, fotos grandes, inspiración en la organización de Apple Store (no copia). Paleta y logo pendientes; usar tokens semánticos y wordmark provisional. Contraste WCAG AA, foco visible, motion reducido. Usar tipografía legible, espacios fluidos y máximo de contenido orientativo 1440 px.

Inicio: encabezado compacto con búsqueda, comparador, favoritos, cuenta opcional y carrito; navegación por cuatro gamas, ofertas, novedades y accesorios; banner moderado administrable; buscador por presupuesto; marcas; secciones horizontales manuales de productos, ofertas y accesorios; servicios reales y pie legal. Aproximadamente tres tarjetas visibles por sección en escritorio. Nunca rotación automática obligatoria. Botón Ver todos.

Catálogo y resultados: cuadrícula de cuatro columnas de referencia en escritorio, dos o tres en tablet, una o dos en móvil según legibilidad. Recuento, filtros activos, limpiar filtros y ordenar. Presupuesto libre mínimo/máximo, marcas múltiples, gamas, condición, disponibilidad. URL compartible y navegación atrás coherente. Estado sin resultados y alternativas etiquetadas.

Tarjetas del catálogo: foto o ilustración de reemplazo, nombre, procesador, RAM física y almacenamiento. La tarjeta completa enlaza al detalle. La cuadrícula reúne los celulares bajo cuatro gamas. En el detalle van la descripción, la condición, la disponibilidad y el precio en RD$ de cada variante. AnTuTu pertenece al detalle y requiere puntuación, versión y fuente. Las acciones comerciales de fases posteriores se ubican en el detalle para conservar la tarjeta breve.

Comparador: selección de hasta tres variantes, bandeja inferior no invasiva, tabla accesible, ocultar coincidencias, eliminar selección, diferencias explicadas sin inventar rendimiento, precio y compra. En móvil permitir desplazamiento deliberado de tabla con etiquetas claras. WhatsApp no puede cubrir la bandeja ni checkout.

Validar 360, 390, 768, 1024 y 1440 px orientativamente. Revisar navegación por teclado, estados vacíos/error/carga, textos largos, stock agotado, imágenes faltantes y cambio de variante. No asumir que la maqueta visual representa funcionalidades probadas.

## Dirección visual de Factor Phone

[Visual_Control_Factor_Phone.txt](../referencias/Visual_Control_Factor_Phone.txt) gobierna la dirección artística y sus referencias. La ficha maestra funcional gobierna el catálogo y las operaciones. Las decisiones de integración de A02 prevalecen sobre los prompts archivados. El avance y las pruebas están en [PROGRESO_VISUAL.md](PROGRESO_VISUAL.md).


## Portada editorial en PC

Desde 1024 px, el inicio combina el titular centrado de dos líneas con un iPhone 18 Pro conceptual, recreado como un objeto golpeado con dos caras. El giro es breve y respeta la reducción de movimiento. El jingle se reproduce con activación explícita. El siguiente bloque visible contiene el catálogo completo por gama y accede al filtro existente. El inicio móvil conserva su organización.


## Paleta cobalto y sistema de movimiento

La propuesta local usa porcelana #F6F5F1 para el fondo, grafito #1B202A para texto y cabecera, y cobalto #344DA3 para las acciones. Superficies blancas y gris frío acompañan las fotos. El rojo oscuro identifica favoritos, con colores semánticos separados para disponibilidad y errores. Orbis usa el mismo arte con reflejos azules por CSS, incluida la primera imagen de la intro.

Space Grotesk 600 se usa en titulares y precios; DM Sans 400–750 en la interfaz. Las familias se declaran como variables con alternativas del sistema. Descargas OFL-1.1: https://fontsource.org/fonts/space-grotesk/use y https://fontsource.org/fonts/dm-sans/use. Los binarios no están alojados localmente.

La interacción usa 120–180 ms, los paneles 320–380 ms y las entradas de sección 500 ms. La entrada al hacer scroll se aplica una vez por sección; el contenido se sirve visible desde el HTML. Los controles gestionan el foco y los paneles cierran de inmediato con movimiento reducido. Orbis conserva su ajuste propio.

Dirección editorial de Factor Phone. Portada de ancho completo en tinta azul con Orbis y su órbita, tipografía escalonada y acción de catálogo directa. Papel cálido y rojo óxido en el resto de la tienda. Etiquetas monoespaciadas para navegación de catálogo y especificaciones. Space Grotesk y DM Sans siguen declaradas. Referencias de jerarquía fotográfica y técnica: https://nothing.tech/products/phone-4a y https://teenage.engineering/store/op-1-field.
