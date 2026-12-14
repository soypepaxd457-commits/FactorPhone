# Factor Phone · Avance visual

## Bloque 01 · Auditoría completada

Se cotejó el documento maestro visual con la especificación funcional y el proyecto existente. El original completo está en [Visual_Control_Factor_Phone.txt](../referencias/Visual_Control_Factor_Phone.txt). Conserva los prompts, los componentes y el contexto archivado de Superdesign. Las imágenes Mindly y del asistente se extrajeron a `referencias/visual/`. Ambas coinciden con las huellas SHA-256 del anexo.

La aplicación usa Next.js, Tailwind CSS, Prisma y PostgreSQL. El catálogo, la búsqueda, las ofertas, el comparador y favoritos ya existen. Su estado funcional está en [PROGRESS.md](PROGRESS.md).

## Bloque 02 · Base visual aplicada

`src/app/globals.css` incorpora el fondo marfil, las superficies blancas, el carbón, el borde perla, los estados semánticos y el lavanda reservado para el asistente. Playfair Display se asigna a los titulares editoriales del inicio. Plus Jakarta Sans se asigna a la interfaz y conserva respaldo del sistema. El respaldo editorial es Georgia. La carga de ambas familias usa Google Fonts desde el navegador. El contenedor usa un máximo de 1440 px y márgenes basados en una unidad de 8 px.

**Evidencia.** Pasaron ESLint, el build con TypeScript y 15 pruebas unitarias. Se sirvieron seis páginas de producción y la API de sugerencias devolvió Samsung para `S`. El CSS servido contiene la paleta y ambas familias con sus respaldos. Pasaron 14 pares de contraste de texto, foco, bordes de controles y estados. Véase [TESTING.md](TESTING.md).

**Revisión pendiente.** Confirmar en el navegador la descarga de las fuentes y el aspecto a 360, 390, 768, 1024, 1280 y 1920 px. El navegador sin interfaz no pudo iniciarse desde el entorno de pruebas. Revisar composición de 12 columnas junto con los bloques de navegación, portada y catálogo.

Para abrir la revisión desde PowerShell en el equipo del proyecto, con la compilación recién generada:

```powershell
Set-Location 'C:\Users\Admin\Documents\Codex\2026-12-12\new-chat\Factor_Phone'
& .\.factor-phone\node-v24.24.0-win-x64\node.exe .\node_modules\next\dist\bin\next start --hostname 127.0.0.1 --port 3037
```

Abrir `http://127.0.0.1:3037` y `http://127.0.0.1:3037/celulares`. Si hay un servidor anterior en ese puerto, detenerlo en su consola antes de iniciar esta revisión.

**Próximo bloque visual.** 03, navegación adaptativa con el MagnificationDock original. Verificar cómo se conserva la búsqueda y cómo convive el Dock móvil con la bandeja del comparador. Modelo recomendado para este bloque, GPT‑6.2 Sol con razonamiento Alto.

## Prioridad solicitada · Portada editorial y catálogo en PC

Desde 1024 px, la portada usa una retícula de 12 columnas, un titular centrado en dos líneas y un teléfono protagonista. Mindly sirve de referencia para jerarquía y espacio. El objeto es una recreación conceptual en CSS de un iPhone 18 Pro golpeado. El giro inicial dura 1.95 segundos y respeta el movimiento reducido. «Girar con sonido» repite la presentación con un jingle original de cuatro notas. El sonido se activa con ese botón.

Inmediatamente debajo aparecen todas las tarjetas por gama, reutilizando las del catálogo. El enlace «Abrir filtros» lleva al catálogo con sus controles existentes. Por debajo de 1024 px se conserva la portada y el orden móvil previos. La ilustración de escritorio queda fuera del inventario. Las capas de fotografía y Hover Reveal del documento requerirán imágenes aptas. MagnificationDock, AnimatedStepper y el asistente permanecen en sus bloques respectivos.


**Evidencia de la revisión.** ESLint y build de producción con TypeScript correctos, 15 pruebas unitarias y prueba HTTP de producción. Esta última verificó las 51 tarjetas demo en cuatro gamas, los enlaces de la portada, el CSS desde 1024 px y la regla de movimiento reducido. Queda la comprobación visual y sonora en navegador. Si la revisión anterior sigue activa, detenerla con Ctrl+C en su consola y volver a ejecutar los comandos de este documento.


## Catálogo entregado · 45 modelos y fotografías

Hoja de origen `Factor_Phone_Catalogo_45(1).xlsx`. Se cotejaron los 45 registros del adjunto con el ejemplar local (SHA-256 `3e5c564fdb83ea869467004cc62384b8d6a3f577447740a89b93d51b3ed28d65`). Sus imágenes se vincularon mediante las anclas de la columna Imagen y se sirven localmente desde `public/productos/catalogo-factor-phone/`. La lista proviene de `catalogo/catalogo_visual.json` y conserva los IDs y las rutas de los modelos que siguen en la lista.

La portada de PC, el catálogo, las fichas, las sugerencias y la API del comparador usan la lista actualizada en el modo de revisión local. El clasificador agrupa prémium dentro de alta mediante la regla existente. Los 45 modelos están sin precio, stock ni condición comercial confirmados. AnTuTu procede de la hoja Verificación. Se muestran 42 puntuaciones con su versión y enlace; Honor X5c, Xiaomi Redmi Note 15 y Samsung Galaxy A16 quedan pendientes en ese campo. La recreación animada de la portada queda fuera de la lista.

Pasaron ESLint, el build de producción, 15 pruebas unitarias y la verificación HTTP de las 45 fichas y de las 45 fotos. Revisar la portada y el catálogo con los comandos de PowerShell de este mismo documento.


## Entrada progresiva y transiciones

El encabezado y la portada aparecen por etapas. En escritorio las tarjetas se revelan al entrar en vista cuando el navegador admite animaciones ligadas al desplazamiento. La búsqueda abre y cierra con desplazamiento corto y activa una línea de carga al solicitar nuevas sugerencias. Las rutas con contenido pendiente usan un estado de carga con la estructura del catálogo.

Las cuatro gamas usan la microinteracción de Lucian #420 adaptada a enlaces reales, con el mismo orden en móvil. El botón de sonido adapta #438 al evento de fin del jingle, con estados de reproducción, éxito y error. Los créditos MIT están en los componentes. Movimiento reducido mantiene foco, contenido y estados disponibles. La tienda usa su tema claro actual.

El encabezado conserva el nombre de Factor Phone hasta recibir los archivos del logo. Pendiente comprobar el ritmo, el foco y el sonido en un navegador del equipo.


## Bloque 07 · Asistente de compras

El personaje se recreó como SVG a partir de `referencias/visual/assistant-reference.png`. El saludo escrito «¡Hola!» aparece sobre la portada. Cuando sale del área visible, el personaje pasa a su botón compacto. En cada ficha válida, «¿Tienes alguna duda?» aparece tras 650 ms y se oculta sin abrir el panel. El panel enlaza al catálogo, al comparador, al presupuesto o a los apartados de la ficha según la página.

Los ojos siguen el puntero con desplazamiento amortiguado y limitado. Un toque fuera de los controles puede cambiar brevemente la dirección. El movimiento se desactiva cuando el navegador solicita movimiento reducido. La bandeja de comparación y los campos de texto en móvil tienen ajustes de posición para el botón. El menú se abre solo al activarlo y el cierre explícito devuelve el foco al control.

Pasaron la compilación, las 15 pruebas unitarias, la comprobación HTTP y una prueba controlada del seguimiento. Pendiente la inspección interactiva en navegador del equipo.


## Identidad de Factor Phone y expresiones

El logo coincide visualmente con la referencia adjunta. Se descargó el JPEG oficial del perfil de Factor Phone y se copió sin recortar, redibujar, recolorear ni reoptimizar a `public/marca/factor-phone.jpg`. Su SHA-256 es `ad35bacf2ff915a0d8d584f7e1cfae7dd14322ff700591570e65c129f8bfe8a8`. El encabezado y pie adoptan el fondo negro del logo, y el catálogo conserva su fondo claro.

La portada presenta primero al asistente. Un solo botón se desplaza desde el saludo hacia la esquina y reduce su tamaño conforme avanza el desplazamiento de la página. Al volver arriba recupera el tamaño de bienvenida. El saludo, la sugerencia de ayuda y la apertura del panel cambian la sonrisa, las cejas y la boca. La mirada se activa exclusivamente con el ratón; los toques dejan los ojos al centro. Movimiento reducido mantiene el cambio de ubicación sin el trayecto animado. Los ajustes de bandeja se aplican a la posición final.

Se verificaron el archivo del logo servido sin modificaciones, los estados iniciales, los estilos de expresión, las 45 tarjetas y el recorrido en una prueba controlada. Edge no pudo abrir la vista de prueba y el permiso para acceder a la vista local de revisión fue rechazado.


## Portada con el asistente como protagonista

La portada anterior con el teléfono giratorio y su control de sonido se retiró. La ilustración actual usa la identidad lavanda del asistente y añade un cuerpo flotante, reflejos, iris, pupilas y expresiones. Cada ojo mantiene su blanco fijo. Las pupilas se desplazan dentro del ojo al seguir el ratón. La vista táctil mantiene la mirada centrada.

Al entrar, el personaje completo saluda con una viñeta de «¡Hola!» durante dos segundos. Después se reduce dentro del escenario y muestra «Desliza para ver más teléfonos». Con el desplazamiento baja a la esquina. Allí ofrece ayuda para elegir, y en las fichas muestra la pregunta contextual. El panel enlaza a las funciones existentes.

La composición oscura conecta con el logo del encabezado. En PC el siguiente bloque es el catálogo completo. En móvil se muestra primero la selección del catálogo y el acceso al catálogo completo sigue disponible. La entrada respeta la preferencia de movimiento reducido.

Se verificaron la compilación, las 15 pruebas unitarias, las rutas HTTP y la secuencia temporizada en una prueba controlada. La revisión visual del recorrido completo permanece pendiente en el navegador del equipo.


## Entrada de cinco segundos con la esfera original

Se sustituyó la ilustración del personaje por el archivo original entregado por Anthony, `Orbe de cristal violeta con rostro luminoso.png`. El PNG se conserva en `public/marca/asistente-orbe.png` con SHA-256 `862c19a1d1f76a779fb1a4ac305d486bfb8330f9e49ceb809516a6eeee27971f`. La apertura de los ojos y el seguimiento usan capas CSS sobre el archivo. Next entrega una copia optimizada al navegador.

Durante los primeros dos segundos se ve únicamente el fondo claro. La esfera entra después con los ojos cerrados. A los 2.9 segundos aparece «Hola, ¿cómo estás?» y los ojos terminan de abrirse. Desde los 4.2 segundos se revela la tienda mientras la esfera sube. La entrada termina a los cinco segundos. La tienda ofrece «Desliza hacia abajo para ver más teléfonos». El catálogo y las fichas conservan la ayuda contextual con la misma esfera.

La entrada se puede saltar con Escape o con el control de teclado. La preferencia de movimiento reducido muestra la tienda directamente. Se verificó la compilación, la secuencia temporizada y el catálogo. Queda revisar el movimiento visual en un navegador del equipo.


## Revisión visual 1.1

Revisión local 1.1 · 12/12/2026. Orbe único con máscara de contorno, entrada una vez por sesión de pestaña, cabecera simplificada, catálogo y ayuda móvil. Ver FACTOR_PHONE_VISUAL_REPAIR_STATUS.md para pruebas, límites y revisión pendiente. Sin despliegue.


## Ficha animada de producto · 1.2

Las tarjetas de Inicio, catálogo, resultados y favoritos abren el detalle con «Ver». «Comparar» se activa desde la ficha. En la ficha la foto se desplaza a la derecha y el panel redondeado muestra el encabezado, las acciones y los datos por etapas. En móvil el panel aparece debajo de la foto.

ESLint y compilación de producción con comprobación de tipos correctos. Pasaron 15 pruebas unitarias. Edge 158 verificó la navegación desde «Ver», las cinco animaciones de entrada, la selección desde dos fichas y las dos columnas de variantes en el comparador. Se revisaron 320, 390, 768, 1024 y 1440 px. Con movimiento reducido, la ficha se mostró directamente.

Vista previa local en el puerto 3040. Pendiente de valoración visual del usuario. En móvil, con la bandeja de comparación abierta, parte de la ficha queda más abajo y se alcanza desplazando la página.

## Vista rápida 1.3

Revisión 1.3 · Ficha rápida. Ver abre un diálogo lateral en escritorio y central hasta 900 px. La ficha completa conserva la URL de cada variante. Se reutilizan summarizeDevice y SelectionButtons. Interfaz roja, negra y marfil con amarillo en acciones. Corazón, foto y Ver con movimiento opcional.
