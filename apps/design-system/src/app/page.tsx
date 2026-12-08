import Link from "next/link"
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
  return (
    <>
      <section className="component-section">
        <div className="section-intro">
          <h1>Componentes</h1>
          <p>
            Prueba los componentes React de Damaca Apps y copia sus ejemplos.
          </p>
        </div>
        <div className="component-links">
          <Link
            className="panel"
            href={catalogSections.buttonPath}
            id={catalogSections.button}
          >
            <strong>Button</strong>
            <span>Acciones principales, secundarias y destructivas.</span>
          </Link>
          <Link className="panel" href={catalogSections.textFieldPath}>
            <strong>TextField</strong>
            <span>Campos de texto con etiqueta, ayuda y error.</span>
          </Link>
        </div>
      </section>
      <section className="component-section">
        <div className="section-intro">
          <h2>Ejemplos</h2>
        </div>
        <div className="component-links">
          <Link className="panel" href={catalogSections.subscriptionPath}>
            <strong>Suscripción a avisos</strong>
            <span>Prueba un formulario con TextField y Button.</span>
          </Link>
        </div>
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
    </>
  )
}
