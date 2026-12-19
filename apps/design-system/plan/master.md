# Damaca Design System

Catálogo independiente para probar y documentar los componentes React de `@damaca/ui`, con ejemplos ficticios. El primer corte de la [issue #28](https://github.com/martincalvodaniel/damaca-vercel-apps/issues/28) cubre los temas claro y oscuro, los tokens semánticos y `Button`.

El catálogo arranca provisionalmente con Next.js y exportación estática. El paquete expone React y CSS por separado para que el catálogo pueda evolucionar sin cambiar el componente. Storybook, los temas específicos por marca y la siguiente tanda de componentes quedan abiertos para el drill. La primera iteración no adopta el paquete en ninguna app existente ni en las plantillas.

El catálogo se publica mediante despliegues manuales de Vercel en el proyecto independiente `design-system`. [Producción](https://design-system-one-umber.vercel.app/) · [DS-02](iterations.md#ds-02--publicación-manual-en-vercel).

El catálogo documenta `Button` y `TextField` en fichas con URL propia, ejemplos interactivos y copia de código. [AGW-33](../../../plan/iterations.md#agw-33--textfield-y-enlaces-del-catálogo).

El ejemplo de suscripción combina dos campos de texto y un botón en un flujo de validación y confirmación local. [DS-03](iterations.md#ds-03--formulario-de-suscripción-de-ejemplo). Se puede copiar el TSX completo desde la ficha. [DS-04](iterations.md#ds-04--código-copiable-del-formulario-de-suscripción).

Playwright cubre el formulario de suscripción y la copia del ejemplo en Chromium de escritorio y a 320 px. [DS-05](iterations.md#ds-05--prueba-de-navegador-de-la-suscripción).

El catálogo está disponible en español e inglés. El idioma y el tema se guardan en el navegador. [AGW-34](../../../plan/iterations.md#agw-34--tema-e-idioma-del-catálogo).

La ficha de Button usa los selectores compactos de ComboBox, que también tiene una ficha propia. El tema se aplica antes de dibujar la página, incluida la 404. [AGW-35](../../../plan/iterations.md#agw-35--controles-compactos-y-combobox).

Button, TextField y ComboBox se comparan con las mismas dimensiones en sus fichas. ComboBox está accesible desde la barra. [AGW-36](../../../plan/iterations.md#agw-36--navegación-y-medidas-compartidas-de-controles).

En móvil la barra mantiene tres destinos fijos: Componentes, Ejemplos y Fundamentos. El índice de componentes combina búsqueda y categorías. En escritorio el lateral también enlaza las fichas. Checkbox está documentado y se reutiliza en las vistas previas de Button y TextField. [AGW-37](../../../plan/iterations.md#agw-37--checkbox-reutilizable-e-índice-del-catálogo).

La sección de IconButton muestra una vista previa de sol y luna con tema local y código copiable en ambos idiomas. [DS-06](iterations.md#ds-06--demostración-interactiva-de-iconbutton).

La galería de IconButton muestra las 72 variantes seleccionadas de las 52 entradas del inventario, con nombres bilingües y estado pulsado de prueba. Los puntos de uso originales se conservan en la [lista de migración](icon-button-migration.md). [DS-07](iterations.md#ds-07--galería-de-variantes-de-iconbutton).

El índice usa SearchField con sugerencias que abren las fichas. IconButton tiene una ruta propia para el ejemplo y la galería. [AGW-38](../../../plan/iterations.md#agw-38--searchfield-reutilizable-y-ficha-de-iconbutton).

Collapsible y CodeBlock tienen fichas propias, accesibles desde el menú lateral y el índice. [DS-08](iterations.md#ds-08--fichas-de-collapsible-y-codeblock).

La [app Storybook](../../design-system-storybook/plan/master.md) documenta los componentes y los temas del Design System. [AGW-42](../../../plan/iterations.md#agw-42--storybook-y-ui-sdk).

- [Iteraciones](iterations.md)
- [Evidencia](iteration-log.md)
- [Plan del monorepo](../../../plan/master.md#sistema-de-diseño-de-damaca-apps)
