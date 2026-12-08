"use client"

import { IconButton } from "@damaca/ui/icon-button"
import { useCallback, useState } from "react"
import { CodeExample } from "@/components/code-example"
import { IconButtonGallery } from "@/components/icon-button-gallery"
import { useCatalogMessages } from "@/config/catalog-locale"
import { catalogSections } from "@/config/catalog-sections"

export function IconButtonDocumentation() {
  const { docs, shell } = useCatalogMessages()
  const [dark, setDark] = useState(false)

  const toggleTheme = useCallback(() => {
    setDark((value) => !value)
  }, [])

  return (
    <section className="panel icon-button-docs" id={catalogSections.iconButton}>
      <div className="panel-title">
        <h2>IconButton</h2>
        <p>{docs.iconButton}</p>
      </div>
      <div className="preview" data-damaca-theme={dark ? "dark" : "light"}>
        <IconButton
          icon={dark ? "☀︎" : "☾"}
          label={dark ? shell.light : shell.dark}
          onClick={toggleTheme}
          variant="secondary"
        />
      </div>
      <CodeExample
        code={`"use client"

import { IconButton } from "@damaca/ui/icon-button"
import "@damaca/ui/styles.css"
import { useCallback, useState } from "react"

export function Example() {
  const [dark, setDark] = useState(false)

  const toggleTheme = useCallback(() => {
    setDark((value) => !value)
  }, [])

  return (
    <div data-damaca-theme={dark ? "dark" : "light"}>
      <IconButton
        icon={dark ? "☀︎" : "☾"}
        label={dark ? ${JSON.stringify(shell.light)} : ${JSON.stringify(shell.dark)}}
        onClick={toggleTheme}
        variant="secondary"
      />
    </div>
  )
}`}
      />
      <IconButtonGallery />
    </section>
  )
}
