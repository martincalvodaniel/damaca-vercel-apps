import { IconButton } from "@damaca/ui/icon-button"
import { useCallback } from "react"

type NumberStepperProps = {
  label: string
  value: number | null
  min: number
  max: number
  onChange: (value: number | null) => void
}

export function NumberStepper({
  label,
  value,
  min,
  max,
  onChange,
}: NumberStepperProps) {
  const step = useCallback(
    (amount: number) => {
      const next = (value ?? min) + amount
      onChange(Math.min(max, Math.max(min, next)))
    },
    [max, min, onChange, value]
  )
  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.value === "") return onChange(null)
      const next = Number(event.target.value)
      if (Number.isInteger(next) && next >= min && next <= max) onChange(next)
    },
    [max, min, onChange]
  )
  const decrement = useCallback(() => step(-1), [step])
  const increment = useCallback(() => step(1), [step])

  const buttonClass =
    "grid size-9 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/10 text-lg font-semibold leading-none hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-1 disabled:opacity-35"

  return (
    <div className="flex items-center justify-self-center gap-0.5">
      <IconButton
        icon="−"
        className={buttonClass}
        label={`Disminuir ${label}`}
        disabled={value === null ? min === 0 : value <= min}
        onClick={decrement}
      />
      <input
        aria-label={label}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        step={1}
        value={value ?? ""}
        onChange={handleChange}
        className="min-h-9 w-10 rounded-lg bg-black/20 px-0.5 text-center text-lg font-bold tabular-nums focus-visible:outline-2 focus-visible:outline-emerald-300"
      />
      <IconButton
        icon="+"
        className={buttonClass}
        label={`Aumentar ${label}`}
        disabled={value !== null && value >= max}
        onClick={increment}
      />
    </div>
  )
}
