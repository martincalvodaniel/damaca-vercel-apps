# Registro del catálogo

> Historical reference. Check the [current workflow](../../../plan/workflow.md) for tracking and delivery.

El [registro transversal de AGW-32](../../../plan/iteration-log.md#agw-32--esqueleto-del-sistema-de-diseño) reúne la evidencia del catálogo y del paquete compartido.

[Plan](master.md) · [Iteraciones](iterations.md)

## DS-02 — Publicación manual en Vercel

[Aceptación](iterations.md#ds-02--publicación-manual-en-vercel). El catálogo se configura con raíz en su workspace y exportación estática. Se versiona `git.deploymentEnabled: false` para aplicar la política de despliegue manual del monorepo.

El build local con `VERCEL_GIT_COMMIT_REF=main` y el filtro del catálogo completó la exportación. El manifiesto de salida declaró el nombre `design-system` y el modo `standalone`.

- Git promovió `int` a `main` en `3564e6b230757baad35e6a50b84113ee23d837c7`. El SHA remoto se comprobó antes del despliegue.
- El primer intento completó la compilación, pero el preset Next.js buscó el manifiesto de rutas en `out/` y Vercel devolvió `NEXT_NO_ROUTES_MANIFEST`. Se cambió el preset del proyecto a Other para servir `out/` como salida estática y se repitió el despliegue del mismo SHA.
- Vercel confirmó `READY` en Production y la asignación del dominio estable al despliegue `dpl_Evk6m182LrbxrLRUCN5Qd3WANEqW`. Se comprobó HTTP 200 para la portada, el manifiesto, los dos iconos y siete recursos CSS/JS. [Catálogo](https://design-system-one-umber.vercel.app/).

La [evidencia transversal de AGW-33](../../../plan/iteration-log.md#agw-33--textfield-y-enlaces-del-catálogo) recoge el campo compartido, las fichas enlazables y la copia de ejemplos.

## DS-03 — Formulario de suscripción de ejemplo

[Aceptación](iterations.md#ds-03--formulario-de-suscripción-de-ejemplo).

- La portada enlaza a `/examples/subscription/`. El ejemplo utiliza dos campos `TextField` y el botón de envío de `@damaca/ui`. La validación y la confirmación ocurren en el navegador.
- Pasaron Biome, la comprobación de tipos, las cuatro pruebas del paquete y el build estático para `int`.
- Chrome verificó el enlace desde la portada, la ruta directa, Enter, el foco en el primer campo inválido, las descripciones asociadas, la corrección del correo y la confirmación sin petición de envío. Inspección visual a 320 px en oscuro y 1440 px en claro.

## DS-04 — Código copiable del formulario de suscripción

[Aceptación](iterations.md#ds-04--código-copiable-del-formulario-de-suscripción).

- «Ver código» reutiliza el control de copia del catálogo. La exportación lee el fuente del formulario y añade un punto de entrada con el tema claro. El ejemplo importa la hoja pública y emplea sus tokens para la disposición.
- Pasaron Biome, la comprobación de tipos y el build estático para `int`.
- Chrome verificó el recorrido de validación y la copia con Enter en el ejemplo. El contenido del portapapeles coincidió con el código mostrado. La ficha se comprobó a 320 px y 1440 px. El TSX copiado pasó tipos con las declaraciones CSS de Next.js y Bun generó el JavaScript y la hoja de estilos en un directorio aislado.

## DS-05 — Prueba de navegador de la suscripción

[Aceptación](iterations.md#ds-05--prueba-de-navegador-de-la-suscripción).

- Playwright 1.65.2 construye y sirve el catálogo en localhost y ejecuta dos pruebas a 1440 px y 320 px. Comprueba el foco, las descripciones accesibles, la corrección, la confirmación y el contenido del portapapeles de Chromium.
- Tres paquetes añadidos al lockfile, solo para el runner de navegador del catálogo. Instalación congelada, tipos, Biome, cuatro pruebas del paquete y cuatro de navegador superadas.
- Una réplica temporal sin el movimiento del foco produjo el fallo esperado en `toBeFocused`. Con una copia incompleta, falló la comparación con el texto mostrado. El código de la app en el checkout quedó intacto.
- Ejecución bajo demanda con `bun run --filter @damaca/design-system test:e2e`. [Instalación y uso](../README.md#prueba-de-navegador).

[Registro de AGW-34](../../../plan/iteration-log.md#agw-34--tema-e-idioma-del-catálogo) para la verificación del tema y del selector EN/ES.

[Registro de AGW-35](../../../plan/iteration-log.md#agw-35--controles-compactos-y-combobox) recoge las dimensiones, el teclado y el arranque en modo oscuro.

[Registro de AGW-36](../../../plan/iteration-log.md#agw-36--navegación-y-medidas-compartidas-de-controles) recoge las dimensiones medidas y la navegación.

[Registro de AGW-37](../../../plan/iteration-log.md#agw-37--checkbox-reutilizable-e-índice-del-catálogo) recoge el Checkbox y la navegación probada en móvil y escritorio.

## DS-06 — Demostración interactiva de IconButton

- El índice lleva a un IconButton visible en la ficha de Button. Su acción cambia el tema de la muestra y el código copiable reproduce la interacción.
- Biome, comprobación de tipos y exportación estática correctos. Las 22 pruebas de Chromium pasaron a 320 px y en escritorio. La prueba nueva verifica el ancla desde el índice, el teclado, el ámbito del tema y la etiqueta traducida.

## DS-07 — Galería de variantes de IconButton

- Se conservaron los números y las posiciones del inventario. La galería muestra 72 variantes en 52 grupos con los iconos elegidos, con nombres accesibles en español e inglés. Al pulsarlas se previsualiza su estado activo.
- Los símbolos y las formas SVG coinciden con los del inventario. La marca de ChatGPT se sirve como recurso local adaptado del icono de Damaca Digest. La comparación visual detectó que faltaba el SVG superpuesto de «Copiar y abrir ChatGPT». Se corrigió y la nueva prueba comprueba que se renderiza.
- Pasaron la comprobación de tipos, el build estático para `int` y las 24 pruebas de Chromium con `bun run --filter @damaca/design-system test:e2e`. Se verificaron los temas claro y oscuro, la ausencia de desplazamiento horizontal y el recurso local de ChatGPT a 320 px y 1440 px.
- La [lista de migración](icon-button-migration.md) conserva 94 referencias agrupadas por app con el número de la galería. Las rutas y líneas se comprobaron contra el commit original.

## DS-08 — Fichas de Collapsible y CodeBlock

- El menú lateral, el índice y el buscador enlazan ambas fichas. Se verificaron la navegación y los ejemplos a 320 px y 1440 px. Pasaron los tipos y las 28 pruebas de Chromium.

## DS-09 — Storybook en la app Design System

- Storybook reemplaza la implementación Next.js en el workspace existente. El proyecto Vercel conserva la ruta de la app, el directorio de salida y la identidad de instalación.
- Pasaron Biome, tipos y el build estático para integración. Chromium comprobó las ocho fichas, ambos temas, el portapapeles, el formulario, el manifiesto y las redirecciones de Button e IconButton y de suscripción.
