# Factor Phone · Administración local 1.5

## Primer acceso

Desde la carpeta Factor_Phone en PowerShell, ejecuta una sola vez:

    & .\.factor-phone\node-v24.24.0-win-x64\node.exe .\scripts\admin.mjs

Elige correo y contraseña de 15 a 128 caracteres en la terminal privada. No incluyas secretos en mensajes, comandos ni capturas. Si ya existe una cuenta el programa rechaza otra. Inicia Next en 127.0.0.1 y abre Más → Ayuda → System · Configuración, o /system. La sesión dura una hora. Iniciar otra invalida la anterior. Cinco intentos incorrectos activan una pausa de cinco minutos.

## Catálogo

Selecciona uno de los 45 registros, edita y guarda. Deja precio o cantidad vacíos para indicar pendiente. Cero unidades muestra Agotado. Ocultar es reversible desde el panel. El identificador original y los enlaces se conservan aunque corrijas el nombre. La visibilidad se aplica al catálogo de prueba. Los cambios se consultan al cargar la tienda. Actualiza las pestañas abiertas.

## Integración con IA

El dueño habilita la integración en Acceso para IA. Hay una sola llave activa durante una hora. Generar otra sustituye la anterior. Revocar anula la actual, incluso si se inició otra sesión. Cerrar sesión humana no revoca la llave independiente. Guarda la llave en el almacén de secretos del cliente autorizado que se ejecute en este equipo. No la incluyas en el código de la web. El servicio escucha localmente y requiere que la tienda esté iniciada.

La herramienta del agente debe usar Authorization con esquema Bearer y esa llave. GET /api/system devuelve catalog con sku, revision, data e image. Para modificar un solo producto usa PATCH /api/system con Content-Type application/json. Ejemplo de estructura ficticia:

    {"sku":"DEMO-X","revision":0,"patch":{"stock":4,"price":"12345.00"}}

Lee el SKU y la revisión actuales antes de escribir. price es una cadena decimal en pesos dominicanos o cadena vacía. stock es un entero no negativo o null. Otros campos permitidos son processor, ram, storage, color y details. details acepta las claves técnicas de src/lib/catalog/comparison.ts. No sobrescribas conflictos automáticamente. Vuelve a consultar el registro y verifica el resultado. La API no inicia tareas autónomas ni conecta un proveedor de modelos por sí sola.

## Datos privados y alojamiento futuro

La cuenta, claves derivadas y cambios residen en .factor-phone/admin.sqlite. Respalda esa base por separado y en privado con el servidor detenido. El ZIP de código no contiene secretos ni cambios personales. Pendiente recuperación de contraseña, autenticación multifactor y migración a PostgreSQL antes del alojamiento. El acceso administrativo está limitado a la vista local de prueba. La tabla identities separa la identidad del administrador. Para Google se deberá configurar OAuth/OIDC, validar el token en servidor y vincular el identificador estable del proveedor a la única cuenta mediante una sesión ya autenticada. No hay alta pública.


## Inventario y borradores · 1.6

- **Nuevo dispositivo** crea un borrador oculto con SKU propio. Tras comprobar la ficha, desmarca «Ocultar» para mostrarlo en el catálogo local.
- **Duplicar seleccionado** conserva marca, gama y campos técnicos básicos. Precio, stock, foto y puntuación AnTuTu empiezan pendientes. Confirma los datos del modelo nuevo antes de mostrarlo.
- Los contadores de Inventario también son filtros. Stock bajo identifica de una a tres unidades, incluso en registros ocultos. Esta clasificación es solo del panel.
- Guarda el conteo inicial en la ficha. Después, en «Ajustar inventario», registra entradas positivas o salidas negativas. El servidor rechaza un resultado negativo, un ajuste en equipos con stock pendiente y cambios sobre una revisión desactualizada.
- «Últimos cambios» muestra el stock antes y después. Se puede restaurar la última revisión de un equipo cuando existe una versión anterior. Restaurar crea un registro nuevo. Los borradores se ocultan desde la ficha.
- Estas operaciones nuevas requieren la cuenta administradora. Las llaves de IA mantienen los permisos de edición originales. El panel sigue restringido al entorno local. No activa ventas, fotos de carga, pagos ni publicación.
