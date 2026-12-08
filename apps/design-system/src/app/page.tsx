import { useId } from "react"
import { ButtonPlayground } from "@/components/button-playground"
import { CatalogFrame } from "@/components/catalog-frame"
import { catalogSections } from "@/config/catalog-sections"

const colorTokens = [
  ["bg", "Fondo"],
  ["surface", "Superficie"],
  ["text", "Texto"],
  ["action", "Acción"],
  ["danger", "Peligro"],
  ["focus", "Foco"],
] as const

export default function CatalogPage() {
  const usageId = useId()

  return (
    <CatalogFrame>
      <section
        aria-labelledby={catalogSections.button}
        className="component-section"
      >
        <div className="section-intro">
          <p className="section-category">Componentes / Acciones</p>
          <h1 id={catalogSections.button}>Button</h1>
          <p>
            Ejecuta una acción en la pantalla, como guardar cambios o eliminar
            un elemento.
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
      <section
        aria-labelledby={catalogSections.foundations}
        className="foundations"
      >
        <div className="section-intro">
          <h2 id={catalogSections.foundations}>Fundamentos</h2>
          <p>
            Los tokens tienen el mismo nombre en ambos temas. Cambia el tema
            para ver sus valores en uso.
          </p>
        </div>
        <ul className="palette">
          {colorTokens.map(([token, name]) => (
            <li className="panel" key={token}>
              <span aria-hidden="true" className={`swatch swatch-${token}`} />
              <strong>{name}</strong>
              <code>--damaca-{token}</code>
            </li>
          ))}
        </ul>
        <div className="foundation-notes panel">
          <div>
            <h3>Tipografía</h3>
            <p>
              <code>--damaca-font</code> y <code>--damaca-mono</code>
            </p>
          </div>
          <div>
            <h3>Espaciado</h3>
            <p>
              <code>--damaca-space-1</code> a <code>--damaca-space-4</code>, en
              pasos de 0,25 rem.
            </p>
          </div>
        </div>
      </section>
    </CatalogFrame>
  )
}
