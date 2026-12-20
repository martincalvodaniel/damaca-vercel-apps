# Iteraciones de Damaca Digest

> Historical reference. Check the [current workflow](../../../plan/workflow.md) for tracking and delivery.

Este archivo registra el estado de cada corte. Se aplica el [workflow común](../../../plan/workflow.md).

## 01 — Incorporar el workspace

- Estado: `validated`.
- Rutas: `apps/damaca-digest`, inventario raíz, CI y lockfile.
- Dependencia: starter `mongo-google`.
- Aceptación: workspace registrado, planes enlazados, instalación reproducible y manifiesto e iconos correctos para `main` e `int`.
- Validación: Biome, tipos, pruebas del starter y generador, build e inspección de instalación.

## 02 — Validar la viabilidad externa

- Estado: `validated`. El usuario confirmó la captura MCP desde ChatGPT en producción y aportó fichas de los tres niveles de acceso.
- Rutas: configuración aislada de Digest y pruebas de OAuth/MCP.
- Dependencias: workspace ChatGPT con escritura habilitada, un entorno Vercel autorizado y MongoDB aislado.
- Aceptación: validar descubrimiento, consentimiento, intercambio y llamada de prueba desde ChatGPT, con una fuente pública y datos desechables.

## 03 — Entregar captura y ficha en local

- Estado: `validated`.
- Rutas: autenticación, MCP, repositorio y ficha de Digest.
- Dependencia: starter y validación local de protocolos y persistencia con un MongoDB desechable.
- Aceptación: recorrido cliente OAuth/MCP de prueba → MongoDB → ficha para acceso completo, parcial y no disponible, con aislamiento entre cuentas y deduplicación concurrente. La aceptación con ChatGPT real queda en el corte 02.

## 03a — Corregir la carga de MongoDB en desarrollo

- Estado: `validated`.
- Rutas: comando de desarrollo, documentación y registro de Digest.
- Dependencia: Node instalado junto a Bun.
- Aceptación: el comando habitual de desarrollo carga la pantalla de acceso tras redirigir desde `/`, sin errores de resolución del driver de MongoDB.
- Validación: comparar Bun y Node con Turbopack y repetir el recorrido HTTP con el comando corregido.

## 03b — Recuperar autenticación tras un fallo de MongoDB

- Estado: `validated`.
- Rutas: inicialización de MongoDB, autenticación y entradas que la consumen.
- Aceptación: una consulta de sesión durante el fallo inicial devuelve 503 y se recupera tras arrancar MongoDB sin reiniciar Next.
- Validación: prueba bajo Next local con MongoDB detenida y restaurada, más Biome, tipos, tests y recorrido OAuth/MCP.

## 03c — Aclarar fallos de inicio de sesión en local

- Estado: `validated`.
- Rutas: pantalla de acceso y guía de arranque local.
- Aceptación: un 503 de autenticación muestra indisponibilidad temporal y la guía explica cómo arrancar MongoDB en loopback.
- Validación: ping al MongoDB local, inicio del flujo OAuth, Biome, tipos y pruebas.

## 03d — Deduplicar URLs con el parámetro utm

- Estado: `validated`.
- Rutas: normalización de URL, pruebas y registro de Digest.
- Aceptación: una recaptura con `?utm=fake` conserva el ID de la URL limpia y se mantiene el tratamiento de parámetros funcionales.

## 04 — Encontrar artículos en la biblioteca

- Estado: `validated`.
- Rutas: página de biblioteca, esquema de consulta, repositorio e índices.
- Dependencia: captura y ficha.
- Aceptación: búsqueda ponderada, filtros combinables y paginación con desempate por ID. Las consultas y los resultados quedan acotados al propietario.
- Validación: Biome, tipos, tests, build, prueba HTTP con MongoDB y revisión responsive.

## 04a — Editar y organizar artículos

- Estado: `validated`.
- Aceptación: editar metadatos, notas, favoritos y estado, y borrar la ficha. Proteger cambios manuales ante recapturas y comprobar el propietario en cada mutación.

## 04b — Consolidar topics

- Estado: `validated`.
- Aceptación: IDs estables, alias y fusión por propietario, recuentos, edición de asignaciones y herramienta MCP `list_topics`.

## 05 — Validar preproducción

- Estado: `blocked`. CI, build Preview, comprobaciones responsive y restauración local completados. La protección SSO de Vercel intercepta el descubrimiento desde ChatGPT en Preview.
- Rutas: app, pruebas, documentación y CI.
- Dependencia: biblioteca y entorno de preproducción autorizado.
- Aceptación: CI, recorrido OAuth real, revisión móvil y escritorio y restauración de prueba en una base separada.

## 06 — Refinar biblioteca y lectura

- Estado: `validated`.
- Rutas: navegación, biblioteca, filtros, ficha y estilos globales de Digest.
- Aceptación: jerarquía de lectura clara, resumen y procedencia fáciles de escanear, filtros activos visibles y removibles, y controles accesibles en móvil y escritorio.
- Validación: Biome, tipos, pruebas, build, integración HTTP y revisión real de la interfaz a 320 y 1280 px.

## 07 — Abrir Digest desde Compartir en Android

- Estado: `validated`.
- Rutas: documentación, manifiesto y ruta de recepción de enlaces.
- Aceptación: verificar la oferta oficial de ChatGPT y Android. Si procede, permitir que la PWA instalada reciba un enlace y prepare su captura en ChatGPT con una acción explícita del usuario.

## 08 — Encontrar relacionados y exportar fichas

- Estado: `validated`.
- Rutas: ficha, consultas de topics y endpoint de exportación.
- Aceptación: una ficha muestra otras lecturas del propietario con topics en común, incluidas equivalencias fusionadas. El propietario puede exportar su ficha en Markdown y JSON con descarga privada.
- Validación: Biome, tipos, pruebas, build, integración HTTP de acceso y comprobación responsive de la ficha.

## 09 — Consultar la biblioteca desde MCP

- Estado: `validated`.
- Rutas: permisos OAuth, metadatos, herramientas MCP de lectura, repositorio y documentación.
- Aceptación: buscar y recuperar artículos del propietario por ID o URL. Las herramientas exigen un permiso de lectura separado. Los clientes con solo escritura conservan su captura y no pueden leer fichas. Las respuestas excluyen notas personales.
- Validación: tipos, pruebas, build e integración OAuth/MCP con tokens de lectura y escritura de dos cuentas.

## 10 — Exportar la biblioteca

- Estado: `validated`.
- Rutas: ajustes, exportación de artículos y repositorios de biblioteca y topics.
- Aceptación: descargar todos los artículos y notas del propietario en Markdown o JSON. Conservar los nombres de topics resueltos y enviar la descarga sin cargar la biblioteca completa en memoria ni cachear datos privados.
- Validación: Biome, tipos, pruebas, build e integración HTTP de las dos descargas con propietarios aislados.

## 11 — Consultar lecturas relacionadas desde ChatGPT

- Estado: `validated`.
- Rutas: herramientas MCP y pruebas de captura HTTP.
- Aceptación: resolver por ID los mismos artículos relacionados que muestra la ficha, con el permiso de lectura y el aislamiento por propietario.

## 12 — Organizar una lectura desde su ficha

- Estado: `validated`.
- Rutas: ficha, acciones de artículo y repositorio.
- Aceptación: cambiar favorito y estado leído desde la ficha, sin abrir el editor. Las acciones respetan el propietario y la revisión.

## 13 — Mostrar temas y enlaces originales en la biblioteca

- Estado: `validated`.
- Rutas: biblioteca, tarjetas y pruebas HTTP.
- Aceptación: filtrar por los temas visibles en una tarjeta y abrir la fuente directamente. Mostrar también la fecha de captura cuando exista fecha de publicación. Mantener la vista legible a 320 px.

## 14 — Consultar capturas de un periodo desde ChatGPT

- Estado: `validated`.
- Rutas: contrato y herramientas MCP de lectura.
- Aceptación: consultar capturas por intervalo UTC inclusivo, paginadas y agrupadas por día. Exigir permiso de lectura, aislar por propietario y excluir notas personales.

## 15 — Copiar una captura para una sesión de ChatGPT abierta

- Estado: `validated`.
- Rutas: formulario para compartir y documentación.
- Aceptación: copiar el prompt con o sin abrir ChatGPT. Confirmar la copia sin navegación y conservar la opción de copiar manualmente si se deniega el permiso.

## 16 — Buscar en el vocabulario de la biblioteca

- Estado: `validated`.
- Rutas: Topics, catálogo y pruebas HTTP.
- Aceptación: buscar un tema por nombre o alias con la misma normalización que MCP. Mantener los recuentos y las opciones de gestión del catálogo.

## 17 — Recuperarse de errores de biblioteca

- Estado: `validated`.
- Rutas: estados de error del panel, ficha no encontrada y validación de acciones rápidas.
- Aceptación: ofrecer reintento ante fallos del panel y volver a la biblioteca desde una ficha inexistente, con el mismo 404 para IDs ajenos. Validar el selector de acción rápida con el esquema del artículo.

## 18 — Unificar la interfaz de acceso y conexión

- Estado: `validated`.
- Rutas: inicio de sesión, solicitud de acceso y consentimiento de ChatGPT.
- Aceptación: aplicar el estilo de Digest a las pantallas de entrada y mostrar con claridad la acción principal y los permisos, con controles de tamaño táctil en móvil.

## 19 — Navegar Digest con el teclado

- Estado: `validated`.
- Rutas: estructura del panel, navegación y foco visible.
- Aceptación: saltar al contenido principal, identificar correctamente una sección activa y navegar con Tab por biblioteca, ficha, Topics y Compartir en móvil estrecho y escritorio.

## 20 — Usar el complemento del entorno al compartir

- Estado: `validated`.
- Rutas: Compartir, nombre de instalación y documentación.
- Aceptación: el prompt y la ayuda muestran el mismo complemento, según la rama. Las acciones de apertura intentan usar la app de ChatGPT en móvil y tienen alternativa web.

## 21 — Abrir ChatGPT desde Chrome para Android

- Estado: `validated`.
- Rutas: destino y controles de Compartir.
- Aceptación: renderizar un enlace directo al intent de la app en Android con alternativa web. Si se pierde la activación al copiar, el usuario puede abrir ChatGPT con un segundo toque. Verificar la apertura nativa en dispositivo por separado.

## 22 — Compactar la interfaz de Digest

- Estado: `validated`.
- Rutas: navegación, biblioteca, Topics, ficha, editor y ajustes.
- Aceptación: navegación compacta, captura alineada con el buscador, acciones por icono y editor con barra fija al desplazarse. Verificar a 320 y 1280 px y conservar la confirmación de borrado.

## 23 — Compactar controles y facilitar filtros

- Estado: `validated`.
- Aceptación: controles más compactos, estado de lectura en la barra del editor, navegación en Captura pública y autores del listado que añaden un filtro.

## 24 — Unificar los buscadores de Library y Topics

- Estado: `validated`.
- Aceptación: ambos buscadores usan un botón verde de lupa y Topics agrupa búsqueda y gestión en el mismo panel, con los estilos de Library.

## 25 — Abrir filtros y gestión de topics en modales

- Estado: `validated`.
- Aceptación: disparadores junto a la lupa y modales de pantalla completa con acciones visibles al desplazarse.

## 26 — Fijar los buscadores y alinear las acciones

- Estado: `validated`.
- Aceptación: Library y Topics mantienen el buscador arriba al desplazarse. La papelera aparece solo en filtros y a la izquierda del tick. Aplicar y cerrar conservan la misma posición en ambas modales.

## 27 — Cambiar de pestaña con un gesto horizontal

- Estado: `validated`.
- Aceptación: Library, Topics y Settings permiten desplazarse horizontalmente a la pestaña contigua. El gesto respeta los controles, el desplazamiento vertical y los extremos de la navegación.

## 28 — Mover Captura a la navegación

- Estado: `validated`.
- Aceptación: Captura es el primer destino, Library muestra libros como icono y los gestos siguen entre las tres pestañas de contenido.

## 29 — Incluir Capture en el gesto horizontal

- Estado: `validated`.
- Aceptación: el gesto recorre las cuatro pestañas en el orden de la barra y Library sigue siendo el inicio.

## 30 — Alinear el diseño de Capture

- Estado: `validated`.
- Aceptación: Capture mantiene el ancho, espaciado y estilo de la fila de entrada de Library y Topics, con un encabezado accesible y el flujo de captura operativo.

## 31 — Abrir artículos en otra pestaña y aclarar los iconos de ChatGPT

- Estado: `validated`.
- Aceptación: las fichas, los originales y las referencias se abren en otra pestaña. Las acciones de Capture muestran el icono de ChatGPT y la acción combinada incorpora un distintivo de copia.

## 32 — Recuperar fuentes de artículos desde MCP

- Estado: `validated` (código e integración local).
- Rutas: servidor MCP, recuperación en `src/features/articles`, esquema y procedencia, contadores MongoDB, prompt de Capture, configuración y pruebas.
- Dependencias: Readability, jsdom, Turndown e ipaddr.js en el catálogo Bun.
- Validación: Biome incremental, tipos, pruebas con proveedores simulados, build e integración HTTP con MongoDB aislado.
- Aceptación: recuperar fuentes públicas con Directo, Jina y Firecrawl en orden, con límites, protección de red, diagnóstico y guardado explícito compatible. [Evidencia local](archive/2026-11-22/iteration-log.md#32--recuperar-fuentes-de-artículos-desde-mcp).

## 33 — Medir el piloto de recuperación en int

- Estado: `in_progress`.
- Evidencia: el usuario confirmó llamadas reales de Jina y Firecrawl desde ChatGPT. Firecrawl entregó un falso positivo con controles de vídeo; la corrección se registra en la iteración 34. Falta contrastar el resultado corregido y una recaptura.
- Aceptación: comparar la lectura nativa con Directo y Jina desde el conector real de ChatGPT, comprobar una lectura sin guardado y una recaptura, medir tiempos y probar Firecrawl si hay clave de prueba.

## 34 — Rechazar interfaces como contenido editorial

- Estado: `validated`.
- Objetivo: evitar que un resultado HTTP 200 de un extractor con controles de vídeo, anuncios o navegación reemplace una recuperación parcial útil.
- Rutas: clasificación y limpieza en `src/features/articles/recovery`, pruebas y documentación de la app.
- Aceptación: conservar artículos breves y enlaces editoriales, eliminar controles y navegación antes de medir el cuerpo, rechazar páginas sin texto editorial y seleccionar el parcial útil anterior.
- Validación: regresión con proveedor simulado, tipos, Biome incremental, pruebas, build e integración HTTP aislada.

## 35 — Unificar las acciones de lectura y edición

- Estado: `validated`.
- Aceptación: las dos fichas recorren el mismo ciclo de lectura, el editor permite salir sin guardar y las acciones de borrado y limpieza usan iconos accesibles.

## 36 — Borrar topics vacíos

- Estado: `validated`.
- Aceptación: papelera junto a (0), confirmación y protección de referencias concurrentes.

## 37 — Recordar filtros de Library y Topics

- Estado: `validated`.
- Aceptación: restaurar filtros por cuenta y navegador, combinar selecciones del mismo campo con OR y permitir filtrar por estado e idioma desde las tarjetas.

## 38 — Restaurar filtros antes de mostrar resultados

- Estado: `validated`.
- Aceptación: Library y Topics recuperan su selección antes de consultar resultados; la migración mantiene las preferencias de navegador existentes.

## 39 — Compactar los filtros y organizar las tarjetas

- Estado: `validated`.
- Aceptación: Library pliega los filtros activos en móvil y organiza fuente, estado, topics y referencias en filas; los enlaces de filtro conservan la selección.

## 40 — Mostrar los enlaces mencionados en el artículo

- Estado: `validated`.
- Objetivo: [issue #4](https://github.com/martincalvodaniel/damaca-vercel-apps/issues/4). Recopilar referencias editoriales en capturas nuevas y mostrarlas junto a los artículos relacionados por topic.
- Rutas: `src/features/articles`, `src/features/sharing/shared-link.ts`, `src/lib/db/articles.ts`, pruebas y `plan/`.
- Dependencias: contrato MCP y proveedores existentes.
- Aceptación: deduplicar URLs sin tracking, conservar títulos y destinos funcionales, mostrar referencias externas por separado y preservar los enlaces existentes al recapturar.
- Validación: Biome incremental, tipos, pruebas, build, integración HTTP y ficha responsiva.

## 41 — Confirmar la recuperación externa en ChatGPT

- Estado: `validated`.
- Objetivo: ofrecer recuperación de URLs públicas fuera de la lista tras una confirmación por enlace.
- Rutas: configuración, recuperación MCP, contadores MongoDB, prompt de Capture y pruebas de Digest.
- Dependencias: OAuth, controles de recuperación, clave de firma y TTL de MongoDB existentes.
- Aceptación: contrato retrocompatible, envío autorizado de un solo uso y flag apagado por defecto.
- Validación: Biome, tipos, fixtures, build e integración HTTP aislada.

## 42 — Aclarar el contrato MCP para agentes

- Estado: `validated` (verificación local del contrato).
- Objetivo: [#22](https://github.com/martincalvodaniel/damaca-vercel-apps/issues/22), dentro del mapa [#21](https://github.com/martincalvodaniel/damaca-vercel-apps/issues/21).
- Rutas: declaraciones de herramientas MCP y esquemas de Digest.
- Aceptación: las siete descripciones orientan la selección y detallan las restricciones que afectan a las llamadas, conservando el comportamiento.
- Validación: Biome, tipos, pruebas, build y revisión de metadatos MCP.

## 43 — Consultar temas con permiso de lectura

- Estado: `validated`.
- Rutas: servidor MCP, ruta de integración y pruebas del contrato.
- Validación: Biome, tipos, pruebas de permisos y build.
- Objetivo: [#23](https://github.com/martincalvodaniel/damaca-vercel-apps/issues/23).
- Aceptación: permitir lectura o captura y verificar aislamiento y denegación.

## 44 — Verificar respuestas MCP en clientes de solo texto

- Estado: `validated`.
- Objetivo: [#24](https://github.com/martincalvodaniel/damaca-vercel-apps/issues/24).
- Aceptación: comprobar recuperación y consentimiento en ambos formatos con datos simulados.

## 45 — Medir el coste del catálogo MCP

- Estado: `validated`.
- Objetivo: [#25](https://github.com/martincalvodaniel/damaca-vercel-apps/issues/25).
- Aceptación: medir con datos sintéticos y optimizar si se justifica, conservando alias y temas históricos.
