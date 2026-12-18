"use client"

import {
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"
import { Button, type ButtonSize } from "./button"

export type ComboBoxOption<Value extends string = string> = {
  value: Value
  label: string
}

export type ComboBoxProps<Value extends string> = {
  label: string
  options: readonly ComboBoxOption<Value>[]
  value: NoInfer<Value>
  onValueChange: (value: Value) => void
  disabled?: boolean
  size?: ButtonSize
}

export function ComboBox<Value extends string>({
  label,
  options,
  value,
  onValueChange,
  disabled = false,
  size = "medium",
}: ComboBoxProps<Value>) {
  const id = useId()
  const labelId = `${id}-label`
  const listId = `${id}-options`
  const trigger = useRef<HTMLButtonElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const search = useRef({ text: "", time: 0 })
  const [active, setActive] = useState<number | null>(null)
  const [above, setAbove] = useState(false)
  const selected = options.findIndex((option) => option.value === value)
  const isDisabled = disabled || options.length === 0
  const open = active !== null && !isDisabled
  const activeIndex = Math.min(
    active ?? Math.max(selected, 0),
    options.length - 1
  )

  const close = useCallback(() => {
    search.current = { text: "", time: 0 }
    setActive(null)
  }, [])

  const openAt = useCallback(
    (index: number) => {
      const bounds = trigger.current?.getBoundingClientRect()
      if (bounds) {
        const below = window.innerHeight - bounds.bottom
        setAbove(
          below < Math.min(options.length * 38 + 12, 192) && bounds.top > below
        )
      }
      setActive(index)
    },
    [options.length]
  )

  const choose = useCallback(
    (index: number) => {
      const option = options[index]
      close()
      if (option && option.value !== value) onValueChange(option.value)
    },
    [close, onValueChange, options, value]
  )

  useEffect(() => {
    const container = root.current
    if (!open || !container) return

    const outsidePointer = (event: globalThis.PointerEvent) => {
      if (event.target instanceof Node && !container.contains(event.target)) {
        close()
      }
    }

    const outsideFocus = (event: FocusEvent) => {
      if (
        !(event.relatedTarget instanceof Node) ||
        !container.contains(event.relatedTarget)
      ) {
        close()
      }
    }

    document.addEventListener("pointerdown", outsidePointer)
    container.addEventListener("focusout", outsideFocus)
    return () => {
      document.removeEventListener("pointerdown", outsidePointer)
      container.removeEventListener("focusout", outsideFocus)
    }
  }, [close, open])

  useEffect(() => {
    if (open) {
      document.getElementById(`${listId}-${activeIndex}`)?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      })
    }
  }, [activeIndex, listId, open])

  const toggle = useCallback(() => {
    if (open) close()
    else {
      trigger.current?.focus()
      openAt(Math.max(selected, 0))
    }
  }, [close, open, openAt, selected])

  const chooseByPointer = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      choose(Number(event.currentTarget.dataset.index))
      trigger.current?.focus()
    },
    [choose]
  )

  const keepTriggerFocus = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      if (event.pointerType === "mouse") event.preventDefault()
    },
    []
  )

  const handleKey = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return

      switch (event.key) {
        case "ArrowDown":
        case "ArrowUp": {
          event.preventDefault()
          const direction = event.key === "ArrowDown" ? 1 : -1
          if (open)
            setActive(
              Math.min(Math.max(0, activeIndex + direction), options.length - 1)
            )
          else openAt(Math.max(selected, 0))
          return
        }
        case "Home":
        case "End": {
          event.preventDefault()
          openAt(event.key === "Home" ? 0 : options.length - 1)
          return
        }
        case "Enter":
        case " ": {
          event.preventDefault()
          if (open) choose(activeIndex)
          else openAt(Math.max(selected, 0))
          return
        }
        case "Escape":
          if (open) {
            event.preventDefault()
            event.stopPropagation()
            close()
          }
          return
        case "Tab":
          if (open) choose(activeIndex)
          return
      }

      if (event.key.length !== 1) return
      event.preventDefault()
      const time = Date.now()
      const character = event.key.toLocaleLowerCase()
      const previous =
        time - search.current.time < 600 ? search.current.text : ""
      const prefix = previous === character ? character : previous + character
      search.current = { text: prefix, time }
      const start = prefix.length === 1 ? activeIndex + 1 : 0
      const index = options.findIndex((_, offset) =>
        options[(start + offset) % options.length].label
          .toLocaleLowerCase()
          .startsWith(prefix)
      )
      if (index >= 0) openAt((start + index) % options.length)
    },
    [activeIndex, choose, close, open, openAt, options, selected]
  )

  return (
    <div className="damaca-combo-box" ref={root}>
      <label htmlFor={id} id={labelId}>
        {label}
      </label>
      <Button
        aria-activedescendant={open ? `${listId}-${activeIndex}` : undefined}
        aria-controls={listId}
        aria-expanded={open}
        aria-labelledby={labelId}
        className="damaca-combo-trigger"
        disabled={isDisabled}
        id={id}
        onClick={toggle}
        onKeyDown={handleKey}
        ref={trigger}
        role="combobox"
        size={size}
        variant="secondary"
      >
        <span>{options[selected]?.label}</span>
        <span aria-hidden="true" className="damaca-combo-chevron" />
      </Button>
      <div
        aria-labelledby={labelId}
        className="damaca-combo-list"
        data-above={above}
        hidden={!open}
        id={listId}
        role="listbox"
      >
        {options.map((option, index) => (
          <button
            aria-selected={value === option.value}
            data-active={index === activeIndex}
            data-index={index}
            id={`${listId}-${index}`}
            key={option.value}
            onClick={chooseByPointer}
            onPointerDown={keepTriggerFocus}
            role="option"
            tabIndex={-1}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
