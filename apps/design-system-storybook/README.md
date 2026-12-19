# Damaca Design System Storybook

Desde la raíz del monorepo, instala con `bun install --frozen-lockfile` y ejecuta:

```sh
bun run dev --filter=@damaca/design-system-storybook
bun run build --filter=@damaca/design-system-storybook
```

Storybook se sirve en [localhost:6006](http://localhost:6006) y la compilación estática se genera en `apps/design-system-storybook/out`.

El menú incluye los ocho componentes públicos de `@damaca/ui`, la galería de iconos, los colores y el formulario de suscripción. El selector de tema de la barra superior aplica los mismos tokens que el catálogo original.

UI SDK proporciona los comportamientos compartidos del botón, la entrada y la búsqueda por teclado del ComboBox. Checkbox y Collapsible usan los elementos HTML nativos para conservar las interfaces de formulario y despliegue. Los ejemplos importan los componentes de Damaca directamente.
