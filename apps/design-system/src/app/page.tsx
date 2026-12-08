"use client"

import Link from "next/link"
import { useCatalogMessages } from "@/config/catalog-locale"
import { catalogSections } from "@/config/catalog-sections"

const colorTokens = [
  "bg",
  "surface",
  "text",
  "action",
  "danger",
  "focus",
] as const

export default function CatalogPage() {
  const { home, shell, subscription } = useCatalogMessages()
  return (
    <>
      <section className="component-section">
        <div className="section-intro">
          <h1>{home.title}</h1>
          <p>{home.introduction}</p>
        </div>
        <div className="component-links">
          <Link
            className="panel"
            href={catalogSections.buttonPath}
            id={catalogSections.button}
          >
            <strong>Button</strong>
            <span>{home.button}</span>
          </Link>
          <Link className="panel" href={catalogSections.textFieldPath}>
            <strong>TextField</strong>
            <span>{home.textField}</span>
          </Link>
          <Link className="panel" href={catalogSections.comboBoxPath}>
            <strong>ComboBox</strong>
            <span>{home.comboBox}</span>
          </Link>
        </div>
      </section>
      <section className="component-section">
        <div className="section-intro">
          <h2>{home.examples}</h2>
        </div>
        <div className="component-links">
          <Link className="panel" href={catalogSections.subscriptionPath}>
            <strong>{subscription.title}</strong>
            <span>{home.subscription}</span>
          </Link>
        </div>
      </section>
      <section
        aria-labelledby={catalogSections.foundations}
        className="foundations"
      >
        <div className="section-intro">
          <h2 id={catalogSections.foundations}>{shell.foundations}</h2>
          <p>{home.foundations}</p>
        </div>
        <ul className="palette">
          {colorTokens.map((token) => (
            <li className="panel" key={token}>
              <span aria-hidden="true" className={`swatch swatch-${token}`} />
              <strong>{home.colors[token]}</strong>
              <code>--damaca-{token}</code>
            </li>
          ))}
        </ul>
        <div className="foundation-notes panel">
          <div>
            <h3>{home.typography}</h3>
            <p>
              <code>--damaca-font</code> {home.and} <code>--damaca-mono</code>
            </p>
          </div>
          <div>
            <h3>{home.spacing}</h3>
            <p>
              <code>--damaca-space-1</code> {home.through}{" "}
              <code>--damaca-space-4</code>, {home.increments}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
