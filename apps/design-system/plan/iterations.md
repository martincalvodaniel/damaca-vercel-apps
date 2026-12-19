# Iteraciones del catálogo

> Historical reference. Check the [current workflow](../../../plan/workflow.md) for tracking and delivery.

El primer corte se coordina con el paquete compartido en [AGW-32](../../../plan/iterations.md#agw-32--esqueleto-del-sistema-de-diseño). Esa entrada es la fuente de estado.

[Plan](master.md) · [Registro](iteration-log.md)

## DS-02 — Publicación manual en Vercel

- Estado: `validated`.
- Objetivo: preparar el catálogo para el proyecto Vercel `design-system` y publicar el build de `main` mediante el flujo manual.
- Rutas: `apps/design-system/vercel.json` y planificación de la app. Proyecto Vercel con raíz `apps/design-system` y acceso al workspace compartido.
- Dependencias: Bun, Turbo y acceso al equipo de Vercel y al repositorio GitHub. Capacidad inicial el 8 de diciembre de 2026: 91% de 5 h y 98% de 7 d restantes.
- Aceptación: configuración versionada sin despliegues automáticos por Git, exportación estática válida, producción READY desde el SHA remoto de `main` y dominio estable verificado.
- Validación: Biome, build filtrado, SHA remoto y comprobación del despliegue y su dominio.
- [Evidencia](iteration-log.md#ds-02--publicación-manual-en-vercel).

El paquete compartido y las fichas de Button y TextField se amplían en [AGW-33](../../../plan/iterations.md#agw-33--textfield-y-enlaces-del-catálogo).

## DS-03 — Formulario de suscripción de ejemplo

- Estado: `validated`.
- Objetivo: mostrar la composición de dos `TextField` y un `Button` en una suscripción ficticia.
- Rutas: `apps/design-system/src/**` y planificación de la app.
- Dependencias: API pública de `@damaca/ui`, React y exportación estática. Capacidad inicial el 8 de diciembre de 2026: 74% de 5 h y 95% de 7 d restantes.
- Aceptación: ejemplo enlazado desde la portada, envío por teclado, errores junto a los campos con foco en el primero inválido y confirmación accesible al corregirlos. La simulación se ejecuta en el navegador.
- Validación: Biome, tipos, pruebas del paquete, build estático y recorrido en Chrome a 320 px y en escritorio.
- [Evidencia](iteration-log.md#ds-03--formulario-de-suscripción-de-ejemplo).

## DS-04 — Código copiable del formulario de suscripción

- Estado: `validated`.
- Objetivo: ofrecer un ejemplo TSX completo y copiable de la suscripción que siga el código ejecutado en el catálogo.
- Rutas: `apps/design-system/src/**` y planificación de la app.
- Dependencias: formulario existente, `CodeExample`, API pública de `@damaca/ui` y exportación estática. Capacidad inicial el 8 de diciembre de 2026: 68% de 5 h y 95% de 7 d restantes.
- Aceptación: copiar el código completo con sus imports, tema y validación. Comprobar que se puede montar con el paquete compartido y que el recorrido del catálogo sigue funcionando.
- Validación: Biome, tipos, build estático y Chrome a 320 px y en escritorio. Comprobar que el portapapeles contiene el ejemplo y que el TSX copiado compila.
- [Evidencia](iteration-log.md#ds-04--código-copiable-del-formulario-de-suscripción).

## DS-05 — Prueba de navegador de la suscripción

- Estado: `validated`.
- Objetivo: repetir automáticamente el recorrido de teclado, validación, corrección, confirmación y copia de código.
- Rutas: pruebas, configuración y documentación de `apps/design-system`, catálogo de dependencias y lockfile raíz.
- Dependencias: Bun, Playwright y Chromium. Capacidad inicial el 8 de diciembre de 2026: 63% de 5 h y 94% de 7 d restantes.
- Aceptación: un comando construye y sirve el catálogo estático y ejecuta el recorrido público en escritorio y a 320 px. La prueba comprueba el portapapeles real y es sensible a regresiones de foco y copia.
- Validación: instalación congelada, Biome, tipos, build y pruebas de navegador. Comprobar la sensibilidad con fallos controlados y restaurar el código original.
- [Evidencia](iteration-log.md#ds-05--prueba-de-navegador-de-la-suscripción).

[AGW-34](../../../plan/iterations.md#agw-34--tema-e-idioma-del-catálogo) cubre el nuevo botón de tema y la traducción del catálogo.

[AGW-35](../../../plan/iterations.md#agw-35--controles-compactos-y-combobox) cubre los controles compactos, ComboBox y el tema de la 404.

[AGW-36](../../../plan/iterations.md#agw-36--navegación-y-medidas-compartidas-de-controles) cubre el enlace y los tokens compartidos de los tres controles.

[AGW-37](../../../plan/iterations.md#agw-37--checkbox-reutilizable-e-índice-del-catálogo) cubre el Checkbox compartido y el índice con búsqueda y categorías.

## DS-06 — Demostración interactiva de IconButton

- Estado: `validated`.
- Objetivo: mostrar un IconButton interactivo en su sección del catálogo.
- Rutas: `apps/design-system/src/**`, `apps/design-system/e2e/**` y planificación de la app.
- Dependencias: API pública de `@damaca/ui` y preferencias del catálogo. Capacidad inicial el 8 de diciembre de 2026: 45% de 5 h y 81% de 7 d restantes.
- Aceptación: el enlace del índice lleva a un botón visible y accionable por teclado. Cambia el tema de la muestra y el nombre accesible se traduce.
- Validación: Biome, tipos y pruebas de Chromium en escritorio y a 320 px.
- [Evidencia](iteration-log.md#ds-06--demostración-interactiva-de-iconbutton).

## DS-07 — Galería de variantes de IconButton

- Estado: `validated`.
- Objetivo: incorporar las variantes elegidas de las 52 entradas del inventario de botones de icono.
- Rutas: ficha de Button, recursos locales, estilos, pruebas y planificación de `apps/design-system`.
- Dependencias: inventario anterior, IconButton de `@damaca/ui` y traducciones del catálogo. Capacidad inicial el 8 de diciembre de 2026: 36% de 5 h y 80% de 7 d restantes.
- Aceptación: conservar los números y el orden visual del inventario y mostrar solo las variantes elegidas. Guardar los puntos de uso originales como lista de migración. Probar cada control mediante interacción local con nombres accesibles en español e inglés.
- Validación: cotejar el orden y las variantes con el inventario, ejecutar Biome, tipos y pruebas del catálogo a 320 px y en escritorio. Comprobar los enlaces de la lista de migración contra la revisión original.
- [Evidencia](iteration-log.md#ds-07--galería-de-variantes-de-iconbutton).

## DS-08 — Fichas de Collapsible y CodeBlock

- Estado: `validated`.
- Objetivo: añadir ambos componentes al menú, al índice y a la búsqueda.
- Rutas: catálogo y planificación de la app.
- Aceptación: fichas bilingües con ejemplos funcionales. Capacidad inicial: 10% de 5 h y 75% de 7 d restantes.
- Validación: Biome, tipos y Chromium.
- [Evidencia](iteration-log.md#ds-08--fichas-de-collapsible-y-codeblock).

## DS-09 — Storybook en la app Design System

- Estado: `validated`.
- Objetivo: servir Storybook desde la app y el proyecto Vercel existentes.
- Aceptación: un solo workspace, identidad de instalación conservada y acceso desde los enlaces previos.
- [Evidencia](iteration-log.md#ds-09--storybook-en-la-app-design-system).
