import { IconButton } from "@damaca/ui/icon-button"
import { useCallback, useEffect, useRef, useState } from "react"
import type { Player } from "@/schemas/game"

const colors = [
  "#5ee8bd",
  "#ffba62",
  "#81bfff",
  "#ff8db6",
  "#c5a5ff",
  "#e2ed7b",
]
const control =
  "grid size-9 place-items-center rounded-lg border border-white/20 text-xl hover:bg-white/10 disabled:opacity-40"

type ScoreChartProps = {
  players: Player[]
  progress: number[][]
}

export function ScoreChart({ players, progress }: ScoreChartProps) {
  const panel = useRef<HTMLDetailsElement>(null)
  const [width, setWidth] = useState(280)
  const [selected, setSelected] = useState<number | null>(null)
  const [zoom, setZoom] = useState(1)

  useEffect(() => {
    if (!panel.current) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setWidth(entry.contentRect.width - 24)
    })
    observer.observe(panel.current)
    return () => observer.disconnect()
  }, [])

  const last = progress.length - 1
  const round = Math.min(selected ?? last, last)
  const span = Math.min(last, Math.max(1, Math.ceil(last / zoom)))
  const start = Math.max(0, Math.min(last - span, round - Math.floor(span / 2)))
  const end = start + span
  const visible = progress.slice(start, end + 1)
  let low = Infinity
  let high = -Infinity
  for (const scores of visible) {
    low = Math.min(low, ...scores)
    high = Math.max(high, ...scores)
  }
  const step = Math.max(5, Math.ceil((high - low) / 20) * 5)
  const bottom = Math.floor(low / step) * step
  const top = Math.max(bottom + step, Math.ceil(high / step) * step)
  const ticks = Array.from(
    { length: (top - bottom) / step + 1 },
    (_, i) => bottom + i * step
  )
  const left = Math.max(String(top).length, String(bottom).length) * 8 + 8
  const right = width - 14
  const x = (index: number) => left + ((index - start) * (right - left)) / span
  const y = (score: number) => 12 + ((top - score) * 154) / (top - bottom)
  const tickCount = Math.min(span, Math.max(1, Math.floor((right - left) / 40)))
  const labels = Array.from(
    { length: tickCount + 1 },
    (_, i) => start + Math.round((i * span) / tickCount)
  )

  const selectPoint = useCallback(
    (event: React.PointerEvent<SVGSVGElement>) => {
      const offset =
        event.clientX - event.currentTarget.getBoundingClientRect().left
      const index =
        start + Math.round(((offset - left) * span) / (right - left))
      setSelected(Math.max(start, Math.min(end, index)))
    },
    [left, right, span, start, end]
  )

  const selectRound = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setSelected(Number(event.target.value))
    },
    []
  )

  const zoomOut = useCallback(() => {
    setZoom((current) => current / 2)
  }, [])

  const zoomIn = useCallback(() => {
    setZoom((current) => current * 2)
  }, [])

  const resetZoom = useCallback(() => {
    setZoom(1)
  }, [])

  return (
    <details
      ref={panel}
      className="group rounded-xl border border-emerald-900/30 bg-linear-to-br from-[#0c302c] to-[#101e2c] text-white shadow-sm"
    >
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-3 font-semibold [&::-webkit-details-marker]:hidden">
        <span className="size-2 rounded-full bg-emerald-300" />
        Progreso por rondas
        <span className="ml-auto text-sm font-normal text-emerald-100">
          Puntos
        </span>
        <span
          aria-hidden="true"
          className="size-2 rotate-45 border-r-2 border-b-2 group-open:rotate-225"
        />
      </summary>
      {last === 0 ? (
        <p className="px-3 pb-3 text-sm text-emerald-100">
          Cierra la primera ronda para ver el progreso.
        </p>
      ) : (
        <div className="px-3 pb-3">
          <div className="flex items-center gap-2">
            <strong className="mr-auto text-sm">
              {round ? `Ronda ${round} de ${last}` : "Inicio"}
            </strong>
            <IconButton
              icon="−"
              label="Alejar gráfico"
              className={control}
              disabled={zoom === 1}
              onClick={zoomOut}
            />
            <button
              type="button"
              className="min-h-9 min-w-9 text-sm tabular-nums"
              aria-label="Restablecer zoom"
              onClick={resetZoom}
            >
              {zoom}×
            </button>
            <IconButton
              icon="+"
              label="Ampliar gráfico"
              className={control}
              disabled={span <= 1}
              onClick={zoomIn}
            />
          </div>
          <svg
            aria-hidden="true"
            className="h-[194px] w-full cursor-crosshair touch-pan-y text-xs tabular-nums"
            onPointerDown={selectPoint}
          >
            {ticks.map((tick) => (
              <g key={tick}>
                <text
                  x={left - 8}
                  y={y(tick) + 4}
                  textAnchor="end"
                  fill="#b9d1cf"
                >
                  {tick}
                </text>
                <line
                  x1={left}
                  x2={right}
                  y1={y(tick)}
                  y2={y(tick)}
                  stroke="white"
                  opacity={tick === 0 ? 0.35 : 0.12}
                />
              </g>
            ))}
            {labels.map((index) => (
              <text
                key={index}
                x={x(index)}
                y={188}
                textAnchor="middle"
                fill="#b9d1cf"
              >
                {index}
              </text>
            ))}
            <line
              x1={x(round)}
              x2={x(round)}
              y1={8}
              y2={170}
              stroke="#fff"
              strokeDasharray="3 4"
              opacity="0.65"
            />
            {players.map((player, index) => (
              <polyline
                key={player.id}
                points={visible
                  .map((row, i) => `${x(start + i)},${y(row[index])}`)
                  .join(" ")}
                fill="none"
                stroke={colors[index]}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
            {players.map((player, index) => (
              <circle
                key={player.id}
                cx={x(round)}
                cy={y(progress[round][index])}
                r={5}
                fill={colors[index]}
                stroke="#102829"
                strokeWidth={2}
              />
            ))}
          </svg>
          <input
            aria-label="Ronda del gráfico"
            aria-valuetext={round ? `Ronda ${round} de ${last}` : "Inicio"}
            className="h-9 w-full cursor-pointer accent-emerald-300"
            type="range"
            min={0}
            max={last}
            value={round}
            onChange={selectRound}
          />
          <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
            {players.map((player, index) => {
              const total = progress[round][index]
              const delta = total - (progress[round - 1]?.[index] ?? 0)
              return (
                <li
                  key={player.id}
                  className="flex items-center gap-2 rounded-lg bg-white/5 px-2 py-1 text-sm tabular-nums"
                >
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: colors[index] }}
                  />
                  <span className="mr-auto min-w-0 break-words">
                    {player.name}
                  </span>
                  {round > 0 && (
                    <span className="text-xs text-zinc-300">
                      ({delta > 0 ? "+" : ""}
                      {delta})
                    </span>
                  )}
                  <strong
                    className="text-base"
                    style={{ color: colors[index] }}
                  >
                    {total}
                  </strong>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </details>
  )
}
