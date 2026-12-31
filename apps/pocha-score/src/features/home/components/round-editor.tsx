import { playerColors } from "@/features/game/components/score-style"
import {
  biddingOrder,
  possibleScore,
  validateBids,
  validateTricks,
} from "@/features/game/lib/rules"
import { NumberStepper } from "@/features/home/components/number-stepper"
import type { Player, PochaRound } from "@/schemas/game"

type RoundEditorProps = {
  round: PochaRound
  players: Player[]
  onChange: (round: PochaRound) => void
}

export function RoundEditor({ round, players, onChange }: RoundEditorProps) {
  const playerCount = players.length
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

  const order = biddingOrder(round.dealerIndex, playerCount)

  return (
    <div className="grid gap-1 text-sm tabular-nums [&_input]:[appearance:textfield] [&_input::-webkit-inner-spin-button]:appearance-none [&_input::-webkit-outer-spin-button]:appearance-none">
      <div
        role="status"
        className="flex flex-wrap items-center gap-1 font-semibold"
      >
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
        {round.status !== "complete" && (
          <span className="ml-auto text-xs font-normal text-emerald-100/85">
            Provisional
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-1 text-center text-xs sm:ml-auto sm:w-[15.5rem]">
        <span className={invalidBids ? "text-red-300" : "text-emerald-300"}>
          Pedidas <strong>{bids}</strong> ·{" "}
          {round.bids.includes(null) ? "Faltan datos" : `Evita ${round.cards}`}
        </span>
        <span className={invalidTricks ? "text-red-300" : "text-emerald-300"}>
          Conseguidas{" "}
          <strong>
            {tricks}/{round.cards}
          </strong>
          {round.tricks.includes(null) && " · Faltan datos"}
        </span>
      </div>
      {order.map((index) => {
        const player = players[index]
        const score = scores[index]
        const hit = score !== null && score > 0
        return (
          <div
            key={player.id}
            className="grid grid-cols-2 items-center gap-1 rounded-lg bg-white/5 px-1.5 py-1 sm:grid-cols-[minmax(0,1fr)_auto_auto]"
          >
            <div className="col-span-2 flex min-w-0 items-center justify-between gap-1 sm:col-span-1 sm:flex-col sm:items-start sm:gap-0">
              <span className="min-w-0 break-words font-medium">
                <span
                  className="mr-1.5 inline-block size-2 rounded-full"
                  style={{ backgroundColor: playerColors[index] }}
                />
                {player.name}
              </span>
              <span
                className={`shrink-0 text-xs font-semibold ${score === null ? "text-zinc-300" : hit ? "text-emerald-300" : "text-red-300"}`}
              >
                {score === null
                  ? "Pendiente"
                  : `${hit ? "Acierto +" : "Fallo "}${score} pts`}
              </span>
            </div>
            {(["bids", "tricks"] as const).map((field) => (
              <NumberStepper
                key={field}
                label={`${player.name}: ${field === "bids" ? "pedidas" : "conseguidas"}`}
                value={round[field][index]}
                min={0}
                max={round.cards}
                // biome-ignore lint/performance/noJsxPropsBind: Each cell updates a different entry in the round.
                onChange={(value) => {
                  const entries = [...round[field]]
                  entries[index] = value
                  onChange({ ...round, [field]: entries })
                }}
              />
            ))}
          </div>
        )
      })}
    </div>
  )
}
