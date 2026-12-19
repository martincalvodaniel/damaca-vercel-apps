"use client"

import { IconButton } from "@damaca/ui/icon-button"
import {
  type ChangeEvent,
  type MouseEvent,
  useActionState,
  useCallback,
  useEffect,
  useId,
  useState,
} from "react"
import styles from "@/app/eventos/26-12-30-nochevieja-letux/page.module.css"
import { notifyAction } from "@/features/feedback/actions-client"
import { type PickerState, submitCostume } from "./actions"
import { CharacterCreationControl } from "./character-creation-control"
import {
  canonicalCharacter,
  characterCatalog,
  matchesCharacter,
  normalizeCharacter,
} from "./characters"

const messages = {
  reserved: "¡El Sombrero ha hablado! Tu disfraz está reservado.",
  taken: "Ese personaje ya está reservado.",
  added: "¡El Sombrero ha hablado! Tu disfraz está reservado.",
  locked: "",
  invalid: "Elige un personaje del catálogo o añade un nombre válido.",
  error:
    "El Sombrero se ha quedado en silencio. Recarga para comprobar tu reserva.",
  "signed-out": "Tu sesión ha caducado. Recarga e inicia sesión otra vez.",
}

export function CostumePicker({
  initial,
  canManageCreation,
}: {
  initial: PickerState
  canManageCreation: boolean
}) {
  const [state, submit, pending] = useActionState(
    async (previous: PickerState, form: FormData) => {
      const next = await submitCostume(previous, form)
      if (next.result && next.result !== "locked")
        notifyAction(messages[next.result])
      return next
    },
    initial
  )
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState("")
  useEffect(() => {
    if (state.result === "reserved" && state.current !== null) {
      setSelected("")
    }
  }, [state.result, state.current])
  const inputId = useId()
  const updateQuery = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value)
    setSelected("")
  }, [])
  const selectSuggestion = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const name = event.currentTarget.value
      setSelected(name)
    },
    []
  )
  const selectCreate = useCallback(() => setSelected("__create__"), [])
  const clearQuery = useCallback(() => {
    setQuery("")
    setSelected("")
  }, [])
  const key = normalizeCharacter(canonicalCharacter(query.trim()))
  const names = [...characterCatalog, ...state.added]
  const exact = names.find((name) => normalizeCharacter(name) === key)
  const highlighted = selected || state.current || ""
  const suggestions = key
    ? names.filter((name) => matchesCharacter(name, query)).slice(0, 8)
    : []
  const creating = state.allowAdd && Boolean(key) && !exact
  const selectedKnown = names.find(
    (name) => normalizeCharacter(name) === normalizeCharacter(selected)
  )
  const selectedValue =
    selectedKnown ??
    (selected === "__create__" && creating
      ? canonicalCharacter(query.trim())
      : "")
  return (
    <section className={styles.card}>
      {state.current !== null && (
        <p>
          <strong>Tu disfraz:</strong> {state.current}
        </p>
      )}
      <div className={styles.costumeSearchHeading}>
        <label htmlFor={inputId}>Busca tu personaje</label>
        {canManageCreation ? (
          <CharacterCreationControl enabled={initial.allowAdd} />
        ) : null}
      </div>
      <form action={submit} className={styles.picker}>
        <div className={styles.searchField}>
          <input
            id={inputId}
            value={query}
            onChange={updateQuery}
            placeholder="Ej. Hermione"
            maxLength={80}
            autoComplete="off"
            required
            disabled={pending}
          />
          {query.length > 0 && (
            <IconButton
              type="button"
              className={styles.clearSearch}
              onClick={clearQuery}
              disabled={pending}
              title="Limpiar búsqueda"
              label="Limpiar búsqueda"
              icon={
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path d="m5 5 10 10M15 5 5 15" />
                </svg>
              }
            />
          )}
        </div>
        {(suggestions.length > 0 || creating) && (
          <div className={styles.suggestions}>
            {creating ? (
              <button
                type="button"
                value="__create__"
                className={
                  selected === "__create__"
                    ? styles.createSelected
                    : styles.createOption
                }
                onClick={selectCreate}
                disabled={pending}
              >
                {query.trim()} (Crear)
              </button>
            ) : null}
            {suggestions.map((name) => (
              <button
                key={name}
                type="button"
                value={name}
                className={
                  normalizeCharacter(highlighted) === normalizeCharacter(name)
                    ? styles.selectedSuggestion
                    : undefined
                }
                onClick={selectSuggestion}
                disabled={pending}
              >
                {name}
              </button>
            ))}
          </div>
        )}
        <input type="hidden" name="character" value={selectedValue} />
        <input
          type="hidden"
          name="intent"
          value={selected === "__create__" ? "add-reserve" : "reserve"}
        />
        <button
          type="submit"
          disabled={
            pending ||
            state.result === "locked" ||
            !selectedValue ||
            selectedValue === state.current
          }
        >
          {state.current ? "Cambiar disfraz" : "Reservar disfraz"}
        </button>
        {state.result === "locked" ? (
          <p className={styles.lockedMessage} role="status">
            Qué haces?!
            <br />
            <strong>Te has pasado de list@!</strong>
            <br />
            <strong>
              No estarás intentando averiguar que personajes están reservados
              ya, verdad?
            </strong>
            <br />
            <strong>
              Contacta con el administrador si realmente quieres cambiar de
              personaje para conocer tu castigo 😈
            </strong>
          </p>
        ) : null}
      </form>
    </section>
  )
}
