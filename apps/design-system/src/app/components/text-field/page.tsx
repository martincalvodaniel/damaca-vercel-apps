import type { Metadata } from "next"
import { TextFieldPlayground } from "@/components/text-field-playground"

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads metadata from the page module.
export const metadata: Metadata = { title: "TextField · Damaca Design System" }

export default function TextFieldPage() {
  return (
    <div className="component-section">
      <div className="section-intro">
        <p className="section-category">Componentes / Formularios</p>
        <h1>TextField</h1>
        <p>
          Recoge texto de una línea con una etiqueta visible y ayuda contextual.
        </p>
      </div>
      <TextFieldPlayground />
      <section className="usage panel">
        <h2>Cómo usarlo</h2>
        <dl className="usage-grid">
          <div>
            <dt>
              <code>label</code>
            </dt>
            <dd>
              Etiqueta visible que identifica el campo y permite enfocarlo al
              pulsarla.
            </dd>
          </div>
          <div>
            <dt>
              <code>description</code>
            </dt>
            <dd>Ayuda opcional, como el formato esperado o un ejemplo.</dd>
          </div>
          <div>
            <dt>
              <code>error</code>
            </dt>
            <dd>
              Mensaje opcional que explica cómo corregir el valor y marca el
              campo como inválido.
            </dd>
          </div>
        </dl>
        <details className="button-api">
          <summary>API y teclado</summary>
          <dl className="api-list">
            <div>
              <dt>
                <code>type</code>
              </dt>
              <dd>
                <code>text</code> (por defecto), <code>email</code>,{" "}
                <code>password</code>, <code>search</code>, <code>tel</code> o{" "}
                <code>url</code>.
              </dd>
            </div>
            <div>
              <dt>Props nativas</dt>
              <dd>
                Admite <code>name</code>, <code>autoComplete</code>,{" "}
                <code>required</code>, <code>disabled</code>, <code>ref</code> y
                los modos controlado y no controlado.
              </dd>
            </div>
            <div>
              <dt>Accesibilidad</dt>
              <dd>
                Tab muestra el foco. La ayuda y el error se asocian al campo
                mediante <code>aria-describedby</code>.
              </dd>
            </div>
          </dl>
        </details>
      </section>
    </div>
  )
}
