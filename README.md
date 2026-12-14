# Factor Phone
Base local de la tienda · Kit de desarrollo V4

## Arranque local en Windows

Desde PowerShell de Windows, abre la raíz del proyecto y ejecuta:

```powershell
node .\scripts\preparar-local.mjs
```

En Windows x64, este comando descarga Node 24 y PostgreSQL en el directorio local del proyecto, instala dependencias, prepara dos bases en `127.0.0.1:55432`, ejecuta las pruebas y arranca la página local si pasan. Usa el registro de npm y el servidor de descargas de Node.js. Conserva un `.env` preexistente si difiere de la configuración administrada por el script. El directorio de datos y las credenciales se excluyen de Git. Ejecuta el comando con un usuario normal de Windows, desde una terminal con acceso a Internet.

### Configuración manual

Requisitos: Node.js 24 LTS, npm y PostgreSQL local. Prisma ORM 7 declara soporte para Node 24. Consulta la [matriz de compatibilidad de Prisma](https://www.prisma.io/docs/orm/v7/reference/system-requirements). Usa un rol de PostgreSQL exclusivo de desarrollo con propiedad de dos bases nuevas, `factor_phone_demo` y `factor_phone_test`. Crea las bases con ese propietario y no reutilices una base de producción.

En PowerShell, desde la raíz del proyecto:

```powershell
node --version
npm.cmd install
Copy-Item .env.example .env
```

Edita `.env` con el usuario y la contraseña de esas bases locales. Codifica caracteres reservados de la contraseña en la URL. Conserva distintas las URLs de demo y pruebas. El primer `npm.cmd install` genera `package-lock.json`; consérvalo y usa `npm.cmd ci` en instalaciones posteriores.

```powershell
npm.cmd run db:generate
npm.cmd run db:migrate
$env:FACTOR_PHONE_SEED_DEMO = '1'
npm.cmd run db:seed:demo
npm.cmd run db:seed:demo
Remove-Item Env:FACTOR_PHONE_SEED_DEMO
npm.cmd run dev
```

Abre `http://127.0.0.1:3000` mientras esté activo el servidor. La página inicial de esta fase solo muestra el nombre del proyecto y confirma que el entorno web responde. La semilla importa 50 borradores y mantiene publicación, precio, existencias y compra desactivados. El script solo acepta la base local `factor_phone_demo` con autorización explícita en la variable indicada.

## Verificaciones

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```

Para las pruebas de PostgreSQL, usa las bases locales dedicadas y mantén la demo migrada. En una terminal nueva y desde la raíz:

```powershell
node --env-file=.env -e "process.stdout.write(process.env.TEST_DATABASE_URL)" |
  ForEach-Object { $env:DATABASE_URL = $_ }
npm.cmd run db:migrate
Remove-Item Env:DATABASE_URL
$env:FACTOR_PHONE_SEED_DEMO = '1'
npm.cmd run test:db
Remove-Item Env:FACTOR_PHONE_SEED_DEMO
```

Esa secuencia migra la base de pruebas con una variable temporal y vuelve a la configuración de `.env` antes de ejecutar los tests. La prueba prepara el catálogo en la base demo y crea y retira sus propios datos ficticios en la base de pruebas. La migración inicial incluye restricciones SQL explícitas. Si una migración futura toca esas restricciones, conserva su efecto y verifica la versión SQL.

## Cómo comenzar
1. Descomprime el ZIP. Conserva una copia intacta. Si tienes un repositorio existente, integra el contenido de la carpeta en su raíz sin sobrescribir archivos existentes a ciegas. Si no existe, úsala como directorio de trabajo inicial.
2. Abre esa carpeta en Codex. AGENTS.md debe estar en la raíz para que el agente encuentre las reglas del proyecto. Comprueba que Codex tenga acceso a docs/, prompts/, referencias/ y catalogo/.
3. Adjunta FICHA_MAESTRA.txt o escribe «Trabaja en esto. Lee FICHA_MAESTRA.txt y sigue sus instrucciones». Codex localizará el TXT de la fase autorizada sin que debas enviarlo manualmente.
4. Revisa el informe de cierre, pruebas y vista local. Codex indicará el modelo/esfuerzo recomendado y el comando de aprobación/continuación. Responde con él para autorizar una sola fase. Si algo falla, pide corrección de esa fase.
5. Conserva los cambios en Git con commits revisados. No publiques automáticamente. Usa 13_Mantenimiento.txt para cambios posteriores.

## Modelos y esfuerzo
Usa un modelo de programación competente disponible en Codex. Razonamiento medio para UI y cambios habituales, alto para arquitectura, datos, checkout y seguridad, máximo solo para auditorías o problemas difíciles. No se fija un nombre de modelo porque la disponibilidad puede cambiar; no se garantiza ahorro ni costo exacto. Un agente a la vez inicialmente. Pide pruebas focalizadas por fase y auditoría integral antes de producción.

## Contenido
- AGENTS.md: reglas permanentes. FICHA_MAESTRA.txt: único prompt de arranque. docs/PROTOCOLO_GUIADO.md: flujo de ejecución y cierre. docs/ULTIMO_INFORME.md: punto de recuperación.
- docs/SPECIFICATION.txt: documento maestro detallado, incluida la actualización SEO/legal RD.
- docs/PLAN.md: secuencia de fases y archivos exactos. DESIGN, ARCHITECTURE, SEO_LEGAL_SEGURIDAD: guías especializadas. PROGRESS, CHANGELOG, TESTING: registros vivos. CHECKLIST_LANZAMIENTO, DATOS_PENDIENTES: condiciones de publicación.
- prompts/: 14 TXT numerados, desde planificación hasta mantenimiento.
- referencias/: dos maquetas y explicación de precedencia. No son fotos de producto ni identidad oficial.
- catalogo/: 50 fichas preliminares, 5 gamas, CSV y JSON, enlaces de fotos pendientes. 0 fotografías reales descargadas. El menú inicial agrupa prémium dentro de alta. Los precios no son inventario real.

## Estado
Consulta `docs/ULTIMO_INFORME.md` para conocer la fase activa y las verificaciones pendientes. Los datos comerciales, logo, paleta, fotos, políticas y obligaciones fiscales requieren validación del dueño.

## Revisar catálogo y variantes

En un entorno local configurado con `factor_phone_demo`, abre `/celulares` para ver los 50 borradores del kit y el Equipo de prueba. Las dos variantes de ese equipo tienen importes y disponibilidad ficticios para verificar el selector. La ficha de cada borrador conserva sus datos de referencia y la fuente técnica cuando existe. Los enlaces `/demo/celulares/…` están limitados a la configuración local de demostración.

La compilación local usa Webpack porque en este entorno Windows Turbopack no pudo crear el enlace de Prisma. Tras un build, inicia la versión compilada desde la raíz:

```powershell
& .\.factor-phone\node-v24.24.0-win-x64\node.exe .\node_modules\next\dist\bin\next start --hostname 127.0.0.1 --port 3033
```

Abre `http://127.0.0.1:3033/celulares`. En el Equipo de prueba, cambia de 128 GB a 256 GB y abre el panel Ficha técnica.

## Prueba en línea y destino final

Netlify es la primera opción para la vista de pruebas en línea, con una base PostgreSQL de staging separada. Después de completar la aplicación y las pruebas de lanzamiento, se elegirá el hosting definitivo y un dominio bajo control del titular. Consulta `docs/ARCHITECTURE.md` para conocer las condiciones de esas fases.

## Comando corto para retomar
REANUDAR. Lee FICHA_MAESTRA.txt y el estado registrado. No repitas etapas aprobadas. Aplica el protocolo guiado y emite el informe de cierre.

## Actualización de un proyecto existente
Integra el protocolo y las reglas nuevas; no reemplaces los registros de progreso, pruebas o cambios con los iniciales del ZIP. Conserva toda evidencia real. Las notificaciones son textuales en el chat; no se garantiza push ni cambio automático de modelo.

## Revisar el buscador de la Fase 04

Con la compilación actual, inicia Next.js desde la raíz en el puerto 3035:
```powershell
& .\.factor-phone\node-v24.24.0-win-x64\node.exe .\node_modules\next\dist\bin\next start --hostname 127.0.0.1 --port 3035
```
Abre http://127.0.0.1:3035. Escribe S en el encabezado, elige Samsung con la flecha hacia abajo y presiona Enter. En el catálogo de muestra puedes usar un máximo de RD$12,500 y seleccionar Disponible para probar el precio de la variante ficticia. Los 50 borradores conservan sus precios por confirmar. La migración de promociones se aplica mediante `npm run db:migrate` en una base ya preparada.

## Revisar favoritos y comparador

Con la compilación de la Fase 05, inicia Next.js en PowerShell desde Factor_Phone:
```powershell
& .\.factor-phone\node-v24.24.0-win-x64\node.exe .\node_modules\next\dist\bin\next start --hostname 127.0.0.1 --port 3036
```
Abre http://127.0.0.1:3036/celulares. Guarda un modelo, elige hasta tres variantes y abre el comparador. Recarga para comprobar que se conservan. Activa Ocultar características iguales y abre una variante desde su columna.
