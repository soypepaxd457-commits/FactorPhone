# Plan de desarrollo por fases
Ejecutar secuencialmente 00–12, y usar 13 para mantenimiento posterior. La fase 00 puede ajustar dependencias con aprobación. La seguridad, legal y SEO se diseñan desde el inicio; las fases dedicadas completan y prueban. El esfuerzo indicado es orientativo y depende de las opciones disponibles en Codex.
| Fase | Trabajo | Esfuerzo | Archivo |
|---|---|---|---|
| 00 | Inspección y planificación | High | `prompts/00_Planificacion.txt` |
| 01 | Infraestructura local y modelo de datos | High | `prompts/01_Base_y_datos.txt` |
| 02 | Sistema visual y página principal | Medium/High | `prompts/02_Diseno_e_inicio.txt` |
| 03 | Catálogo, tarjetas, variantes y ficha técnica | Medium/High | `prompts/03_Catalogo_y_ficha.txt` |
| 04 | Buscador, gamas, marcas y presupuesto | Medium | `prompts/04_Busqueda_y_filtros.txt` |
| 05 | Comparador y favoritos | High | `prompts/05_Comparador_y_favoritos.txt` |
| 06 | Carrito, checkout invitado y pedidos | High | `prompts/06_Carrito_y_checkout.txt` |
| 07 | Panel administrativo e inventario | High | `prompts/07_Administracion.txt` |
| 08 | Pagos, facturación y documentos legales | High | `prompts/08_Pagos_y_legal_RD.txt` |
| 09 | SEO, accesibilidad, analítica y rendimiento | Medium/High | `prompts/09_SEO_y_rendimiento.txt` |
| 10 | Auditoría integral y corrección de fallos | High/Extra High | `prompts/10_Auditoria.txt` |
| 11 | Preparación de despliegue y staging | High | `prompts/11_Despliegue_staging.txt` |
| 12 | Validación y publicación final | High | `prompts/12_Publicacion.txt` |
| 13 | Mantenimiento y cambios puntuales | Low/Medium (High si crítico) | `prompts/13_Mantenimiento.txt` |

## Continuación guiada v4
La tabla define el orden y el esfuerzo orientativo. El agente abre el TXT por sí mismo al recibir autorización; no requiere que el usuario lo copie. Aplicar PROTOCOLO_GUIADO.md antes de cerrar cada fase. La fase 13 solo se ejecuta con alcance de mantenimiento autorizado. Las recomendaciones de esfuerzo no son cambios automáticos ni garantizan acceso a un modelo. Fuentes de referencia de workflow: https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex y https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide (consultadas 11/12/2026).
