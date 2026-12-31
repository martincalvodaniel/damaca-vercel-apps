import { useCallback, useId, useState } from "react"
import { possibleScore } from "@/features/game/lib/rules"
import type { PochaGame } from "@/schemas/game"
import { playerColors, scorePanel } from "./score-style"

type RoundTableProps = {
  game: PochaGame
  onEdit: (index: number) => void
}

export function RoundTable({ game, onEdit }: RoundTableProps) {
  const [expanded, setExpanded] = useState(false)
  const rowsId = useId()
  const rounds = game.rounds
    .map((round, index) => ({ round, index }))
    .filter(({ round }) => round.status === "complete")
    .reverse()
  const toggle = useCallback(() => setExpanded((open) => !open), [])
  const edit = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      onEdit(Number(event.currentTarget.value))
    },
    [onEdit]
  )

  if (rounds.length === 0) return null
  const previous = rounds.length - 1
  const visible = expanded ? rounds : rounds.slice(0, 1)
  return (
    <section className={`${scorePanel} px-1.5 py-1`}>
      <div className="flex items-center justify-between gap-1 px-1">
        <h2 className="flex items-center gap-1.5 text-sm font-semibold">
          <span className="size-2 rounded-full bg-emerald-300" />
          Rondas anotadas
        </h2>
        {previous > 0 && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={rowsId}
            onClick={toggle}
            className="flex min-h-9 items-center gap-2 rounded-lg px-1.5 text-sm font-semibold text-emerald-300 hover:bg-white/10 focus-visible:outline-2"
          >
            {expanded ? "Plegar" : `Anteriores (${previous})`}
            <span
              aria-hidden="true"
              className={`size-2 border-r-2 border-b-2 ${expanded ? "rotate-225" : "rotate-45"}`}
            />
          </button>
        )}
      </div>
      <table className="w-full table-fixed border-separate border-spacing-y-0.5 text-center text-sm tabular-nums">
        <caption className="sr-only">Pedidas / conseguidas · Puntos</caption>
        <thead>
          <tr className="text-xs">
            <th scope="col" className="w-14 text-emerald-100 sm:w-20">
              Ronda
            </th>
            {game.players.map((player, index) => (
              <th
                key={player.id}
                scope="col"
                className="break-words px-0.5 py-0.5"
                style={{ color: playerColors[index] }}
              >
                {player.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody id={rowsId}>
          {visible.map(({ round, index }) => {
            return (
              <tr
                key={round.id}
                className="relative bg-white/5 hover:bg-white/10 focus-within:bg-white/10"
              >
                <th scope="row" className="rounded-l-lg py-0.5 leading-4">
                  <button
                    type="button"
                    className="absolute inset-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-emerald-300"
                    aria-label={`Editar ronda ${index + 1}`}
                    value={index}
                    onClick={edit}
                  />
                  {index + 1}
                  <span className="block text-xs font-normal text-zinc-300">
                    {round.cards} {round.cards === 1 ? "baza" : "bazas"}
                  </span>
                </th>
                {game.players.map((player, playerIndex) => {
                  const score = possibleScore(round, playerIndex)
                  return (
                    <td
                      key={player.id}
                      className="py-0.5 leading-4 last:rounded-r-lg"
                    >
                      <span className="block text-xs text-zinc-300">
                        {round.bids[playerIndex] ?? "—"}/
                        {round.tricks[playerIndex] ?? "—"}
                      </span>
                      {score !== null ? (
                        <strong
                          className={
                            score > 0 ? "text-emerald-300" : "text-red-300"
                          }
                        >
                          {score > 0 ? "+" : ""}
                          {score}
                        </strong>
                      ) : (
                        <span className="text-xs text-emerald-100">—</span>
                      )}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}
