import type { Metadata } from "next"
import { useId } from "react"
import { ButtonPlayground } from "@/components/button-playground"

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads metadata from the page module.
export const metadata: Metadata = { title: "Button · Damaca Design System" }

export default function ButtonPage() {
  const buttonHeadingId = useId()
  const usageId = useId()

  return (
    <section aria-labelledby={buttonHeadingId} className="component-section">
      <div className="section-intro">
        <p className="section-category">Componentes / Acciones</p>
        <h1 id={buttonHeadingId}>Button</h1>
        <p>
          Ejecuta una acción en la pantalla, como guardar cambios o eliminar un
          elemento.
        </p>
      </div>
      <ButtonPlayground />
      <section aria-labelledby={usageId} className="usage panel">
        <h2 id={usageId}>Cuándo usarlo</h2>
        <dl className="usage-grid">
          <div>
            <dt>
              <code>primary</code>
            </dt>
            <dd>La acción principal de la pantalla o del formulario.</dd>
          </div>
          <div>
            <dt>
              <code>secondary</code>
            </dt>
            <dd>Acciones complementarias, como ver detalles.</dd>
          </div>
          <div>
            <dt>
              <code>danger</code>
            </dt>
            <dd>Acciones destructivas, como eliminar un elemento.</dd>
          </div>
        </dl>
        <details className="button-api">
          <summary>API y teclado</summary>
          <dl className="api-list">
            <div>
              <dt>
                <code>variant</code>
              </dt>
              <dd>
                <code>primary</code>, <code>secondary</code> o{" "}
                <code>danger</code>. Por defecto, <code>primary</code>.
              </dd>
            </div>
            <div>
              <dt>
                <code>size</code>
              </dt>
              <dd>
                <code>small</code> o <code>medium</code>. Por defecto,{" "}
                <code>medium</code>.
              </dd>
            </div>
            <div>
              <dt>Props nativas</dt>
              <dd>
                Incluye <code>disabled</code>, <code>onClick</code>,{" "}
                <code>ref</code> y <code>type</code>. Usa{" "}
                <code>type="submit"</code> para enviar un formulario.
              </dd>
            </div>
            <div>
              <dt>Teclado</dt>
              <dd>Tab muestra el foco y Enter o Espacio activa el botón.</dd>
            </div>
          </dl>
        </details>
      </section>
    </section>
  )
}
