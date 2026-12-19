# Damaca Design System

Catálogo de los componentes React de `@damaca/ui`. Cada ejemplo importa el componente desde el paquete compartido. El catálogo incluye fichas interactivas de `Button` y `TextField` con ejemplos copiables y una muestra de los tokens semánticos en modo claro y oscuro.

## Desarrollo

Desde la raíz del monorepo:

```sh
bun install --frozen-lockfile
bun run dev --filter=@damaca/design-system
```

El catálogo se sirve en [localhost:3010](http://localhost:3010). Las fichas están en [Button](http://localhost:3010/components/button/) y [TextField](http://localhost:3010/components/text-field/).

## Build independiente

```sh
bun run build --filter=@damaca/design-system
```

Sirve `apps/design-system/out/` en la raíz de un origen estático. El catálogo se instala como `design-system` o `design-system-int` cuando el build recibe `VERCEL_GIT_COMMIT_REF=int`.

## Importar el componente

Carga la hoja del paquete una vez y envuelve el área que usa los tokens con `data-damaca-theme="light"` o `data-damaca-theme="dark"`.

```tsx
import { Button } from "@damaca/ui/button"
import "@damaca/ui/styles.css"

export function Example() {
  return (
    <div data-damaca-theme="light">
      <Button type="submit">Save changes</Button>
    </div>
  )
}
```

El buscador se importa desde `@damaca/ui/search-field`. Se controla con `value` y `onValueChange`. Para mostrar sugerencias, pasa `suggestions` con las opciones que coinciden con la búsqueda y una función `onSelect`. Omite `suggestions` para usar solo la búsqueda y el borrado.

Consulta el [plan](plan/master.md) para el alcance del primer corte.

## Prueba de navegador

Desde la raíz, instala Chromium una vez y ejecuta la prueba:

```sh
bun run --filter @damaca/design-system test:e2e:install
bun run --filter @damaca/design-system test:e2e
```

Playwright construye y sirve la exportación estática en el puerto 3910. Prueba en Chromium de escritorio y a 320 px el envío con Enter, el foco en el primer error, la corrección y la copia del ejemplo.

## Storybook

El [catálogo Storybook](../design-system-storybook/README.md) ofrece historias interactivas de todos los componentes reutilizables con los temas de Damaca.
