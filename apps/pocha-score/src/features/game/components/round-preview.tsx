import {
  possibleScore,
  validateBids,
  validateTricks,
} from "@/features/game/lib/rules"
import type { PochaRound } from "@/schemas/game"

type RoundPreviewProps = {
  round: PochaRound
  playerCount: number
}

export function RoundPreview({ round, playerCount }: RoundPreviewProps) {
  const scores = round.bids.map((_, index) => possibleScore(round, index))
  const hits = scores.filter((score) => score !== null && score > 0).length
  const misses = scores.filter((score) => score !== null && score < 0).length
  const pending = playerCount - hits - misses
  const bids = round.bids.reduce<number>((sum, bid) => sum + (bid ?? 0), 0)
  const tricks = round.tricks.reduce<number>(
    (sum, trick) => sum + (trick ?? 0),
    0
  )
  const invalidBids = validateBids(round, playerCount)
  const invalidTricks = validateTricks(round, playerCount)

  return (
    <div className="grid gap-1 text-sm tabular-nums">
      <div role="status" className="flex flex-wrap gap-1 font-semibold">
        <span className="rounded-lg bg-emerald-300/10 px-2 py-1 text-emerald-300">
          {hits} {hits === 1 ? "acierto" : "aciertos"}
        </span>
        <span className="rounded-lg bg-red-300/10 px-2 py-1 text-red-300">
          {misses} {misses === 1 ? "fallo" : "fallos"}
        </span>
        {pending > 0 && (
          <span className="px-1 py-1 text-zinc-300">
            {pending} {pending === 1 ? "pendiente" : "pendientes"}
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-1 text-center text-xs sm:ml-auto sm:w-[14.75rem]">
        <span className={invalidBids ? "text-red-300" : "text-emerald-300"}>
          Pedidas <strong>{bids}</strong> · Evita {round.cards}
        </span>
        <span className={invalidTricks ? "text-red-300" : "text-emerald-300"}>
          Conseguidas{" "}
          <strong>
            {tricks}/{round.cards}
          </strong>
        </span>
      </div>
    </div>
  )
}
