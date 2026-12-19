"use client"

import { Input } from "@ui-sdk/react/input"
import {
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"
import type { ButtonSize } from "./button"
import type { ComboBoxOption } from "./combo-box"
import { IconButton } from "./icon-button"

export type SearchFieldProps = {
  label: string
  clearLabel: string
  value: string
  onValueChange: (value: string) => void
  suggestions?: {
    options: readonly ComboBoxOption[]
    onSelect: (option: ComboBoxOption) => void
  }
  placeholder?: string
  id?: string
  name?: string
  size?: ButtonSize
  disabled?: boolean
}

export function SearchField({
  label,
  clearLabel,
  value,
  onValueChange,
  suggestions,
  placeholder,
  id,
  name,
  size = "medium",
  disabled = false,
}: SearchFieldProps) {
  const instanceId = useId()
  const inputId = id ?? instanceId
  const listId = `${instanceId}-suggestions`
  const input = useRef<HTMLInputElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [above, setAbove] = useState(false)
  const [activeValue, setActiveValue] = useState<string>()
  const hasSuggestions = suggestions !== undefined
  const options = suggestions?.options
  const open = expanded && !disabled && Boolean(value.trim() && options?.length)
  const active =
    options?.findIndex((option) => option.value === activeValue) ?? -1
  const activeId = open && active >= 0 ? `${listId}-${active}` : undefined

  const close = useCallback(() => {
    setExpanded(false)
    setActiveValue(undefined)
  }, [])

  const show = useCallback(() => {
    if (!hasSuggestions) return
    const bounds = input.current?.getBoundingClientRect()
    if (bounds) {
      const below = window.innerHeight - bounds.bottom
      setAbove(below < 192 && bounds.top > below)
    }
    setExpanded(true)
  }, [hasSuggestions])

  const change = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onValueChange(event.currentTarget.value)
      setActiveValue(undefined)
      show()
    },
    [onValueChange, show]
  )

  const clear = useCallback(() => {
    onValueChange("")
    input.current?.focus()
    close()
  }, [close, onValueChange])

  const choose = useCallback(
    (option: ComboBoxOption) => {
      input.current?.focus()
      close()
      onValueChange(option.label)
      suggestions?.onSelect(option)
    },
    [close, onValueChange, suggestions]
  )

  const chooseByPointer = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = options?.[Number(event.currentTarget.dataset.index)]
      if (option) choose(option)
    },
    [choose, options]
  )

  const keepInputFocus = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
  }, [])

  const blur = useCallback(
    (event: FocusEvent<HTMLInputElement>) => {
      const list = document.getElementById(listId)
      if (!list?.contains(event.relatedTarget)) close()
    },
    [close, listId]
  )

  const keyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (
        !options?.length ||
        !value.trim() ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.nativeEvent.isComposing
      ) {
        return
      }

      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault()
        const down = event.key === "ArrowDown"
        const index =
          !open || active < 0
            ? down
              ? 0
              : options.length - 1
            : Math.min(
                Math.max(0, active + (down ? 1 : -1)),
                options.length - 1
              )
        show()
        setActiveValue(options[index]?.value)
      } else if (event.key === "Enter" && open && options[active]) {
        event.preventDefault()
        choose(options[active])
      } else if (event.key === "Escape" && open) {
        event.preventDefault()
        event.stopPropagation()
        close()
      } else if (event.key === "Tab") {
        close()
      }
    },
    [active, choose, close, open, options, show, value]
  )

  useEffect(() => {
    if (activeId) {
      document.getElementById(activeId)?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      })
    }
  }, [activeId])

  return (
    <div className="damaca-search-field">
      <label htmlFor={inputId}>{label}</label>
      <div className="damaca-search-control">
        <Input
          {...(hasSuggestions
            ? {
                role: "combobox",
                "aria-activedescendant": activeId,
                "aria-autocomplete": "list",
                "aria-controls": open ? listId : undefined,
                "aria-expanded": open,
              }
            : {})}
          autoComplete="off"
          className="damaca-text-input"
          data-clearable={value.length > 0}
          data-size={size}
          disabled={disabled}
          id={inputId}
          inputMode="search"
          name={name}
          onBlur={blur}
          onChange={change}
          onFocus={show}
          onKeyDown={keyDown}
          placeholder={placeholder}
          ref={input}
          type={hasSuggestions ? "text" : "search"}
          value={value}
        />
        {value ? (
          <IconButton
            className="damaca-search-clear"
            disabled={disabled}
            icon="✕"
            label={clearLabel}
            onClick={clear}
            onFocus={close}
            size="small"
            title={clearLabel}
            variant="secondary"
          />
        ) : null}
        {open && options ? (
          <div
            aria-label={label}
            className="damaca-combo-list"
            data-above={above}
            id={listId}
            role="listbox"
          >
            {options.map((option, index) => (
              <button
                aria-selected={index === active}
                data-active={index === active}
                data-index={index}
                id={`${listId}-${index}`}
                key={option.value}
                onClick={chooseByPointer}
                onMouseDown={keepInputFocus}
                role="option"
                tabIndex={-1}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}
