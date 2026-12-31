import { useCallback } from "react"
import { possibleScore } from "@/features/game/lib/rules"
import type { PochaGame } from "@/schemas/game"
import { playerColors, scorePanel } from "./score-style"

type RoundTableProps = {
  game: PochaGame
  onEdit: (index: number) => void
}

export function RoundTable({ game, onEdit }: RoundTableProps) {
  const edit = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      onEdit(Number(event.currentTarget.value))
    },
    [onEdit]
  )

  return (
    <section className={`${scorePanel} p-2 sm:p-3`}>
      <div className="flex flex-wrap items-center justify-between gap-1 px-1">
        <h2 className="flex items-center gap-2 font-semibold">
          <span className="size-2 rounded-full bg-emerald-300" />
          Rondas anotadas
        </h2>
        <span className="text-xs text-emerald-100">
          Pedidas / conseguidas · Puntos
        </span>
      </div>
      <table className="w-full table-fixed border-separate border-spacing-y-1 text-center text-sm tabular-nums">
        <thead>
          <tr className="text-xs">
            <th scope="col" className="w-14 text-emerald-100 sm:w-20">
              Ronda
            </th>
            {game.players.map((player, index) => (
              <th
                key={player.id}
                scope="col"
                className="break-words px-0.5 py-1"
                style={{ color: playerColors[index] }}
              >
                {player.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {game.rounds.map((round, index) => {
            const complete = round.status === "complete"
            return (
              <tr
                key={round.id}
                className="relative bg-white/5 hover:bg-white/10 focus-within:bg-white/10"
              >
                <th scope="row" className="rounded-l-lg py-1.5">
                  <button
                    type="button"
                    className="absolute inset-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-emerald-300"
                    aria-label={`Editar ronda ${index + 1}`}
                    value={index}
                    onClick={edit}
                  />
                  {index + 1}
                  <span className="block text-xs font-normal text-zinc-300">
                    {complete
                      ? `${round.cards} ${round.cards === 1 ? "baza" : "bazas"}`
                      : "En curso"}
                  </span>
                </th>
                {game.players.map((player, playerIndex) => {
                  const score = possibleScore(round, playerIndex)
                  return (
                    <td key={player.id} className="py-1.5 last:rounded-r-lg">
                      <span className="block text-xs text-zinc-300">
                        {round.bids[playerIndex] ?? "—"}/
                        {round.status === "bidding"
                          ? "—"
                          : (round.tricks[playerIndex] ?? "—")}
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
