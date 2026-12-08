"use client"

import { Button } from "@damaca/ui/button"
import { TextField } from "@damaca/ui/text-field"
import Link from "next/link"
import { type ChangeEvent, type MouseEvent, useCallback, useState } from "react"
import { useCatalogMessages } from "@/config/catalog-locale"
import { catalogComponents, catalogSections } from "@/config/catalog-sections"

const categories = ["actions", "forms"] as const
const filters = ["all", ...categories] as const
type CategoryFilter = (typeof filters)[number]

function searchable(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
}

export function ComponentIndex() {
  const { home } = useCatalogMessages()
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<CategoryFilter>("all")
  const search = searchable(query.trim())
  const groups = categories.flatMap((group) => {
    if (category !== "all" && category !== group) return []

    const entries = catalogComponents.filter(
      ({ title, category, description }) =>
        category === group &&
        searchable(`${title} ${home[description]}`).includes(search)
    )
    return entries.length ? [{ group, entries }] : []
  })

  const changeQuery = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.currentTarget.value)
  }, [])

  const selectCategory = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    const next = filters.find(
      (filter) => filter === event.currentTarget.dataset.category
    )
    if (next) setCategory(next)
  }, [])

  return (
    <section className="component-section">
      <div className="section-intro">
        <h1 id={catalogSections.components}>{home.title}</h1>
        <p>{home.introduction}</p>
      </div>
      <div className="component-filters">
        <TextField
          label={home.search}
          onChange={changeQuery}
          type="search"
          value={query}
        />
        <fieldset className="component-categories">
          <legend className="visually-hidden">{home.categories}</legend>
          {filters.map((filter) => (
            <Button
              aria-pressed={category === filter}
              data-category={filter}
              key={filter}
              onClick={selectCategory}
              size="small"
              variant={category === filter ? "primary" : "secondary"}
            >
              {home[filter]}
            </Button>
          ))}
        </fieldset>
      </div>
      {groups.length ? (
        groups.map(({ group, entries }) => (
          <section className="component-group" key={group}>
            <h2>{home[group]}</h2>
            <div className="component-links">
              {entries.map(({ description, href, title }) => (
                <Link
                  className="panel"
                  href={href}
                  id={title === "Button" ? catalogSections.button : undefined}
                  key={title}
                >
                  <strong>{title}</strong>
                  <span>{home[description]}</span>
                </Link>
              ))}
            </div>
          </section>
        ))
      ) : (
        <output className="component-empty">{home.noResults}</output>
      )}
    </section>
  )
}
