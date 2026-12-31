import { currentStreak } from "@/features/game/lib/rules"
import type { Player } from "@/schemas/game"
import { ScoreChart } from "./score-chart"
import { playerColors, scorePanel } from "./score-style"

type StandingsProps = {
  players: Player[]
  progress: number[][]
  message: string
}

const columns =
  "grid grid-cols-[minmax(0,1fr)_2.5rem_3.25rem_2.5rem] items-center gap-1 px-1.5 sm:grid-cols-[minmax(0,1fr)_3.25rem_4rem_3.25rem]"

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
    <section className={`${scorePanel} px-1.5 pt-1.5`}>
      <div className={`${columns} mb-1 text-xs text-emerald-100`}>
        <div className="flex items-center gap-2">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold text-white">
            <span className="size-2 rounded-full bg-emerald-300" />
            Clasificación
          </h2>
          <span role="status" className="sr-only sm:not-sr-only">
            {message}
          </span>
        </div>
        <span className="text-center">Racha</span>
        <span className="text-right">
          Puntos<span className="sr-only"> de la racha</span>
        </span>
        <span className="text-right">Total</span>
      </div>
      <ol className="grid gap-0.5 tabular-nums">
        {ranking.map(({ player, score, color, streak }, index) => {
          const positive = streak.points > 0
          const streakColor = positive ? "text-emerald-300" : "text-red-300"
          const signedPoints = positive
            ? `+${streak.points}`
            : String(streak.points)
          return (
            <li
              key={player.id}
              className={`${columns} min-h-8 rounded-lg bg-white/5 py-0.5`}
            >
              <div className="flex min-w-0 items-center gap-1.5">
                <span className="text-sm text-zinc-300">{index + 1}.</span>
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="min-w-0 break-words text-sm font-medium">
                  {player.name}
                </span>
              </div>
              {streak.rounds > 0 ? (
                <>
                  <span className="sr-only">
                    Racha de {streak.rounds}{" "}
                    {streak.rounds === 1 ? "ronda" : "rondas"}, {signedPoints}{" "}
                    puntos
                  </span>
                  <span
                    aria-hidden="true"
                    className={`text-center text-sm font-semibold ${streakColor}`}
                  >
                    {streak.rounds}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`text-right text-sm font-semibold ${streakColor}`}
                  >
                    {signedPoints}
                  </span>
                </>
              ) : (
                <span className="col-span-2 text-center text-zinc-400">—</span>
              )}
              <strong className="text-right text-base" style={{ color }}>
                {score}
              </strong>
            </li>
          )
        })}
      </ol>
      <ScoreChart players={players} progress={progress} />
    </section>
  )
}
