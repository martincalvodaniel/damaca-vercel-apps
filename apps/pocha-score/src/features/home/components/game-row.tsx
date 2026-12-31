import { IconButton } from "@damaca/ui/icon-button"
import { useCallback } from "react"
import { playerColors } from "@/features/game/components/score-style"
import { gameTotals } from "@/features/game/lib/rules"
import type { PochaGame } from "@/schemas/game"

type GameRowProps = {
  game: PochaGame
  started: string
  finished: string
  onOpen: (id: string) => Promise<void>
  onDelete: (game: PochaGame) => void
}

export function GameRow({
  game,
  started,
  finished,
  onOpen,
  onDelete,
}: GameRowProps) {
  const open = useCallback(() => void onOpen(game.id), [onOpen, game.id])
  const requestDeletion = useCallback(() => onDelete(game), [onDelete, game])
  const scores = gameTotals(game)
  const winners = game.players.filter(
    (_, index) => scores[index] === Math.max(...scores)
  )
  return (
    <article className="flex min-w-0 items-center rounded-lg bg-white/5">
      <button
        type="button"
        onClick={open}
        className="min-w-0 flex-1 rounded-lg px-2 py-1 text-left hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-emerald-300"
      >
        <span className="flex flex-wrap gap-x-2 text-sm font-semibold">
          {game.players.map((player, index) => (
            <span
              className="min-w-0 break-words"
              key={player.id}
              style={{ color: playerColors[index] }}
            >
              {player.name}
            </span>
          ))}
        </span>
        <span className="block break-words text-xs text-emerald-100/85">
          {game.status === "active" &&
            `Ronda ${game.rounds.length}/${game.schedule.length} · `}
          Inicio {started}
          {game.status === "finished" && (
            <>
              {" "}
              · Fin {finished} · {winners.length > 1 ? "Ganadores" : "Ganador"}{" "}
              {winners.map((player) => player.name).join(", ")}
            </>
          )}
        </span>
      </button>
      <IconButton
        label={`Eliminar partida de ${game.players.map((player) => player.name).join(", ")} · ${started}`}
        className="mr-1 size-9 shrink-0 rounded-lg text-red-300 hover:bg-red-400/15 focus-visible:outline-2 focus-visible:outline-red-300"
        onClick={requestDeletion}
        icon={
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5"
          >
            <path d="M3 6h18M9 6V3h6v3M5 6l1 14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-14M10 10v7m4-7v7" />
          </svg>
        }
      />
    </article>
  )
}
