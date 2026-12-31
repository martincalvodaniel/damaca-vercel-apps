import { currentStreak } from "@/features/game/lib/rules"
import type { Player } from "@/schemas/game"
import { playerColors, scorePanel } from "./score-style"

type StandingsProps = {
  players: Player[]
  progress: number[][]
  message: string
}

const columns =
  "grid grid-cols-[minmax(0,1fr)_6.5rem_2.5rem] items-center gap-2 px-2 sm:grid-cols-[minmax(0,1fr)_6.5rem_3.25rem]"

export function Standings({ players, progress, message }: StandingsProps) {
  const totals = progress[progress.length - 1]
  const ranking = players
    .map((player, index) => ({
      player,
      score: totals[index],
      color: playerColors[index],
      streak: currentStreak(progress, index),
    }))
    .sort((a, b) => b.score - a.score)

  return (
    <section className={`${scorePanel} p-3`}>
      <div className="flex flex-wrap items-center justify-between gap-1">
        <h2 className="flex items-center gap-2 font-semibold">
          <span className="size-2 rounded-full bg-emerald-300" />
          Clasificación
        </h2>
        <span role="status" className="text-sm text-emerald-100">
          {message}
        </span>
      </div>
      <div
        className={`${columns} mt-2 mb-1 text-right text-xs text-emerald-100`}
      >
        <span className="col-start-2 text-center">Racha</span>
        <span>Total</span>
      </div>
      <ol className="grid gap-1 tabular-nums">
        {ranking.map(({ player, score, color, streak }, index) => {
          const positive = streak.points > 0
          const signedPoints = positive
            ? `+${streak.points}`
            : String(streak.points)
          return (
            <li
              key={player.id}
              className={`${columns} min-h-10 rounded-lg bg-white/5 py-1`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="text-sm text-zinc-300">{index + 1}.</span>
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="min-w-0 break-words text-sm font-medium">
                  {player.name}
                </span>
              </div>
              {streak.rounds > 0 ? (
                <span
                  className={`justify-self-center whitespace-nowrap rounded-full px-2 py-1 text-sm font-semibold ${positive ? "bg-emerald-400/10 text-emerald-300" : "bg-red-400/10 text-red-300"}`}
                >
                  <span className="sr-only">
                    Racha de {streak.rounds}{" "}
                    {streak.rounds === 1 ? "ronda" : "rondas"}, {signedPoints}{" "}
                    puntos
                  </span>
                  <span aria-hidden="true">
                    {positive ? "↗" : "↘"} {streak.rounds} · {signedPoints}
                  </span>
                </span>
              ) : (
                <span className="text-center text-zinc-400">—</span>
              )}
              <strong className="text-right text-lg" style={{ color }}>
                {score}
              </strong>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
