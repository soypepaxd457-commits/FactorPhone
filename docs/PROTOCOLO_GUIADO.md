# Protocolo de ejecución guiada — v4.0

## 1. Inicio y reanudación
El usuario solo necesita decir «Trabaja en esto siguiendo la ficha maestra» o adjuntar FICHA_MAESTRA.txt con acceso a la carpeta del proyecto. Leer AGENTS.md, FICHA_MAESTRA.txt, docs/PROGRESS.md, docs/PLAN.md y este protocolo. Al iniciar el proyecto, leer también la especificación completa, el diseño, arquitectura, legal/SEO/seguridad, referencias y catálogo (índice y estructura; fichas individuales cuando hagan falta). Inventariar los demás documentos y los 14 prompts; abrir el prompt de la fase que corresponda. En reanudaciones, recuperar solo los archivos pertinentes y las evidencias previas; no reanalizar todo sin causa. No asumir acceso a una carpeta que no esté disponible. Si falta un archivo necesario, pedir su ruta o copia sin inventarlo.

La orden inicial autoriza exclusivamente la fase 00 si el proyecto no tiene una fase activa, o la fase pendiente identificada si la anterior ya fue aprobada. Si hay una fase validada pendiente de aprobación, mostrar el último informe y pedir decisión; no empezar otra. Si está bloqueada, explicar el bloqueo y trabajar solo en lo autorizado que pueda resolverse. Si hay cambios de código no registrados, inspeccionar los relevantes antes de decidir. Nunca borrar ni revertir trabajo ajeno.

## 2. Bucle por fase
1. Identificar la fase, sus requisitos, estado previo, alcance, riesgos y pruebas previstas. Informar brevemente al usuario qué se hará y qué modelo/esfuerzo se recomienda para esta fase si puede verificar las opciones. No afirmar que se conoce el selector si no es visible.
2. Ejecutar el TXT de esa fase sin pedir al usuario que lo copie. Completar las tareas autorizadas de la fase, por subpasos coherentes. Si aparece una decisión reversible menor, resolverla y registrarla; si falta un requisito importante, pedir una decisión concreta. No avanzar fases ni activar servicios reales sin permiso.
3. Comprobar la implementación con pruebas pertinentes: comandos reales, código de salida y resultados; comprobar UI con navegador si está disponible. No sustituir pruebas por inspección ni inventar resultados. Si no se puede abrir el navegador, indicar qué debe comprobar el usuario y qué pruebas sí se ejecutaron.
4. Corregir fallos dentro del alcance y volver a ejecutar únicamente las pruebas afectadas. No entrar en un bucle de correcciones sin progreso: si persiste un fallo, registrar causa, intentos y siguiente acción propuesta.
5. Actualizar PROGRESS.md, CHANGELOG.md, TESTING.md y las decisiones de arquitectura si procede; escribir docs/ULTIMO_INFORME.md con el informe siguiente. Registrar el estado antes de pedir aprobación. No declarar una fase comprobada si quedan criterios obligatorios sin evidencias.
6. Enviar el informe en el chat actual, solicitar una sola decisión del usuario y detenerse. No interpretar silencio, una notificación entregada o el cambio de modelo como autorización.

## 3. Estados inequívocos
- PENDIENTE: no iniciada.
- EN CURSO: trabajo realizado parcialmente.
- BLOQUEADA: falta una dependencia, permiso o información indispensable.
- IMPLEMENTADA SIN VALIDAR: cambios hechos, pero falta alguna prueba obligatoria.
- VALIDADA, PENDIENTE DE APROBACIÓN: todos los criterios de esta fase comprobados, todavía no aprobada por el usuario.
- APROBADA: aprobación explícita del usuario registrada con fecha. No equivale a aprobación legal ni autorización para producción.
Una fase con fallos o pruebas obligatorias omitidas no puede marcarse como validada. Distinguir una prueba de software de una revisión manual; no afirmar que se notificó por un canal externo si no se usó realmente.

## 4. Informe obligatorio de cierre (chat y docs/ULTIMO_INFORME.md)
FACTOR PHONE | FASE NN — [nombre]
ESTADO: [uno de los estados anteriores]
REALIZADO: [cambios concretos, hasta 5 puntos]
COMPROBACIÓN: [comando/acción, resultado real, cantidad de pruebas si consta, evidencia o ruta; indicar pruebas no ejecutadas y motivo]
REVISIÓN POR EL USUARIO: [URL local real si existe, pasos concretos; no inventar enlaces ni capturas]
PENDIENTES/BLOQUEOS: [datos, errores, limitaciones y decisiones; ninguno si es cierto]
PRÓXIMA FASE: [NN — nombre; o corregir la actual, o finalizar]
MODELO RECOMENDADO: [nombre exacto si disponible y comprobado; si no, perfil de modelo de código]
RAZONAMIENTO: [Bajo/Medio/Alto/Máximo, según opciones reales]
ACCIÓN DEL USUARIO: [mantener configuración / cambiar manualmente a X / proporcionar dato / revisar resultado]
MOTIVO: [una frase explicando por qué es suficiente el nivel o por qué se justifica cambiar]
RESPONDE CON: [comando exacto que autoriza el paso correspondiente, por ejemplo «APRUEBO FASE 02. CONTINUAR FASE 03.»]
DETENIDO: sí. Esperando tu decisión.

En una fase validada, puede decir «Fase terminada y comprobada» solo si todas las pruebas y criterios exigidos fueron satisfechos. En una fase no validada, especificar la causa, sin palabras que den a entender que todo funciona. Informe de cierre conciso; detalle técnico en los registros, no duplicar logs largos. Si se interrumpe la ejecución, guardar un punto de recuperación y no marcar la fase como terminada.

## 5. Modelo y esfuerzo adaptativos
Consultar docs/PLAN.md para el esfuerzo orientativo. Usar el modelo competente disponible que mejor encaje, priorizando continuidad y costo razonable. Si el usuario no comparte su modelo actual y Codex no puede verlo, dar recomendación condicional («Si ya usas un modelo de código competente en Medio, manténlo»). No inventar nombres, precios, saldo ni disponibilidad; no suponer que un modelo de ChatGPT esté disponible en Codex. Si el selector ofrece GPT-6.2 Astra, es una opción para arquitectura/auditoría; si ofrece GPT-6.2 Sol, es una opción para implementación habitual. Usar nombres alternativos disponibles si esas opciones no aparecen. Alto para integraciones críticas; Máximo/Extra High solo cuando el riesgo o fallo persistente lo justifique. No cambiar automáticamente modelo, configuración global, permisos o facturación; pedir al usuario que lo cambie manualmente si hace falta. No reiniciar trabajo al cambiar de modelo: leer el estado guardado. Mantener un solo agente inicialmente; no delegar a Work ni ejecutar en paralelo sobre los mismos archivos sin autorización.

## 6. Comandos breves del usuario
- «INICIAR» o «TRABAJA EN ESTO»: aplicar sección 1 y ejecutar solo la fase permitida.
- «ESTADO»: resumir progreso y último informe sin modificar el código ni ejecutar pruebas costosas.
- «APRUEBO FASE NN. CONTINUAR FASE MM.»: verificar que NN está validada, registrar la aprobación y autorizar únicamente MM si es la siguiente permitida; leer el prompt automáticamente.
- «APRUEBO FASE NN»: registrar aprobación y detenerse; informar cómo iniciar la siguiente.
- «CONTINUAR FASE NN»: comenzar o reanudar esa fase si las dependencias están aprobadas. No autoriza fases posteriores.
- «CORREGIR: [detalle]»: corregir solo el punto afectado de la fase actual, validar las pruebas relacionadas y emitir informe nuevo.
- «REANUDAR»: recuperar la fase en curso o el informe pendiente sin repetir trabajo validado; si no hay fase activa ni pendiente de aprobación, presentar la próxima y solicitar autorización.
- «DETENER»: guardar el estado y no iniciar otra tarea.
Si el usuario dice «continúa» en respuesta directa a un informe de fase validada que pide aprobación y siguiente paso, interpretarlo como aprobación de esa fase y autorización de la siguiente fase local indicada, registrando esa decisión; si hay duda sobre la fase, pedir confirmación. No usar esta abreviatura para aprobar pagos reales, compras, publicación, cambios destructivos o transferencia de datos.

## 7. Notificaciones y acciones externas
La notificación obligatoria es un mensaje de cierre en el chat de Codex, acompañado de un informe persistente local. Si la aplicación ofrece avisos del sistema, el usuario puede habilitarlos en su interfaz; el kit no garantiza avisos push, correo ni ejecución en segundo plano. No crear notificaciones, automatizaciones externas ni contactar al dueño sin autorización. Las fases de staging y producción requieren permisos separados para las acciones externas concretas; preparar la configuración y las instrucciones puede hacerse sin ejecutarlas. Las cuentas, contratos, pagos y datos fiscales de Factor Phone deben ser gestionados por el propietario o un adulto autorizado. No habilitar ventas reales con datos demo, políticas no revisadas, fotos sin autorización o credenciales ausentes.
