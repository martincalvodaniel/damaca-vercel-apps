"use client"

import { IconButton } from "@damaca/ui/icon-button"
import {
  type MouseEvent,
  useCallback,
  useContext,
  useId,
  useState,
} from "react"
import {
  type IconButtonGalleryGroup,
  iconButtonGalleryGroups,
} from "@/components/icon-button-gallery-icons"
import { CatalogLanguage, useCatalogMessages } from "@/config/catalog-locale"
import type { CatalogLocale } from "@/config/catalog-messages"

export function IconButtonGallery() {
  const titleId = useId()
  const locale = useContext(CatalogLanguage)
  const { docs } = useCatalogMessages()

  return (
    <section className="icon-gallery" aria-labelledby={titleId}>
      <h3 id={titleId}>{docs.iconButtonGallery.title}</h3>
      <p>{docs.iconButtonGallery.instructions}</p>
      <ol className="icon-gallery-grid">
        {iconButtonGalleryGroups.map((group) => (
          <GalleryGroup key={group.number} group={group} locale={locale} />
        ))}
      </ol>
    </section>
  )
}

function GalleryGroup({
  group,
  locale,
}: {
  group: IconButtonGalleryGroup
  locale: CatalogLocale
}) {
  const [pressed, setPressed] = useState<number>()
  const number = String(group.number).padStart(2, "0")
  const labelId = useId()

  const toggleButton = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    const position = Number(event.currentTarget.dataset.position)
    setPressed((value) => (value === position ? undefined : position))
  }, [])

  return (
    <li className="icon-gallery-card" data-group={number}>
      <div className="icon-gallery-label" id={labelId}>
        <span className="icon-gallery-number">{number}</span>
        {group.label[locale]}
      </div>
      <fieldset className="icon-gallery-buttons" aria-labelledby={labelId}>
        {group.variants.map(({ position, label, icon }) => {
          const action = (label ?? group.label)[locale]
          return (
            <IconButton
              key={position}
              aria-pressed={pressed === position}
              data-position={position}
              icon={icon}
              label={action}
              onClick={toggleButton}
              size="small"
              title={action}
              variant={pressed === position ? "primary" : "secondary"}
            />
          )
        })}
      </fieldset>
    </li>
  )
}
