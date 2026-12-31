// biome-ignore-all lint/performance/noJsxPropsBind: These handlers update this screen directly and are not passed to memoized children.
"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"
import { RoundPreview } from "@/features/game/components/round-preview"
import { RoundTable } from "@/features/game/components/round-table"
import {
  playerColors,
  scorePanel,
} from "@/features/game/components/score-style"
import { Standings } from "@/features/game/components/standings"
import {
  biddingOrder,
  createRound,
  createSchedule,
  defaultMaximumByPlayers,
  isGameComplete,
  leaders,
  possibleScore,
  scoreProgress,
  validateBids,
  validateTricks,
} from "@/features/game/lib/rules"
import { GameRow } from "@/features/home/components/game-row"
import { NumberStepper } from "@/features/home/components/number-stepper"
import {
  createGame,
  deleteGame,
  exportGames,
  GameConflictError,
  importGames,
  listGames,
  parseGameBackup,
  readGame,
  saveGame,
} from "@/lib/storage/games"
import type { PochaGame, PochaRound } from "@/schemas/game"

type Screen = "home" | "create" | "history"
const panel = `${scorePanel} p-1.5 sm:p-2`
const primary =
  "inline-flex min-h-9 items-center justify-center rounded-lg bg-emerald-300 px-3 py-1 font-semibold text-emerald-950 hover:bg-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 disabled:opacity-45"
const secondary =
  "inline-flex min-h-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
const field =
  "min-h-9 min-w-0 rounded-lg border border-white/15 bg-black/20 px-2 text-base text-white [color-scheme:dark] focus-visible:outline-2 focus-visible:outline-emerald-300"
const dialogStyle = `${scorePanel} m-auto max-h-[90dvh] w-[min(96vw,28rem)] p-2 shadow-xl backdrop:bg-zinc-950/60`
const dateLabel = (date: string) =>
  new Intl.DateTimeFormat("es-ES", { dateStyle: "medium" }).format(
    new Date(date)
  )
const dateTimeLabel = (date: string) =>
  new Intl.DateTimeFormat("es-ES", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date))

function roundHint(round: PochaRound, playerCount: number) {
  if (round.status === "bidding") {
    if (round.bids.includes(null))
      return "Completa las pedidas de todos los jugadores."
    const otherBids = round.bids.reduce<number>(
      (sum, bid, index) =>
        index === round.dealerIndex ? sum : sum + (bid ?? 0),
      0
    )
    const forbidden = round.cards - otherBids
    const dealerHint =
      forbidden >= 0 ? ` · Repartidor, evita el ${forbidden}` : ""
    return `Suma distinta de ${round.cards}${dealerHint}`
  }
  if (validateBids(round, playerCount))
    return "Revisa las pedidas antes de cerrar la ronda."
  if (round.tricks.includes(null))
    return "Completa las conseguidas de todos los jugadores."
  return `Deben sumar ${round.cards}`
}

export function HomeScreen() {
  const [screen, setScreen] = useState<Screen>("home")
  const [games, setGames] = useState<PochaGame[]>([])
  const [game, setGame] = useState<PochaGame | null>(null)
  const gameRef = useRef<PochaGame | null>(null)
  const revisionsRef = useRef<Record<string, number>>({})
  const queueRef = useRef(Promise.resolve())
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const deleteDialog = useRef<HTMLDialogElement>(null)
  const deleteTitle = useId()
  const [deleteTarget, setDeleteTarget] = useState<PochaGame | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const correctionDialog = useRef<HTMLDialogElement>(null)
  const correctionTitle = useId()
  const [savingCorrection, setSavingCorrection] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [draft, setDraft] = useState<PochaRound | null>(null)
  const bidTitle = useId()
  const bidDialog = useRef<HTMLDialogElement>(null)
  const [bidDraft, setBidDraft] = useState<PochaRound | null>(null)
  const [savingBids, setSavingBids] = useState(false)
  const [names, setNames] = useState([
    "Jugador 1",
    "Jugador 2",
    "Jugador 3",
    "Jugador 4",
  ])
  const [playerKeys, setPlayerKeys] = useState(() =>
    Array.from({ length: 4 }, () => crypto.randomUUID())
  )
  const [dealerIndex, setDealerIndex] = useState(0)
  const [maximum, setMaximum] = useState(10)
  const [openingRepeats, setOpeningRepeats] = useState(4)
  const [maximumRepeats, setMaximumRepeats] = useState(4)
  const [closingRepeats, setClosingRepeats] = useState(4)
  const [preview, setPreview] = useState<number[] | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError("")
    try {
      setGames(await listGames())
    } catch {
      setError(
        "No se pudieron leer las partidas. Comprueba el almacenamiento del navegador e inténtalo de nuevo."
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  useEffect(() => {
    function returnToHome() {
      setGame(null)
      gameRef.current = null
      setScreen("home")
      setMessage("")
      setError("")
      window.scrollTo(0, 0)
    }
    window.addEventListener("pocha:home", returnToHome)
    return () => window.removeEventListener("pocha:home", returnToHome)
  }, [])

  const openGame = useCallback(async (id: string) => {
    try {
      const result = await readGame(id)
      if (!result) throw new Error("Missing game")
      gameRef.current = result
      revisionsRef.current[result.id] = result.revision
      setGame(result)
      window.scrollTo(0, 0)
      setScreen("home")
      setMessage("")
      setError("")
    } catch {
      setError("No se pudo abrir la partida.")
    }
  }, [])

  const persist = useCallback(
    (
      candidate: PochaGame,
      successMessage = "Guardado",
      onSaved?: () => void
    ) => {
      if (!onSaved) {
        gameRef.current = candidate
        setGame(candidate)
      }
      setMessage("Guardando…")
      setError("")
      queueRef.current = queueRef.current
        .then(async () => {
          const expectedRevision =
            revisionsRef.current[candidate.id] ?? candidate.revision
          const saved = await saveGame(candidate, expectedRevision)
          revisionsRef.current[saved.id] = saved.revision
          if (gameRef.current?.id === saved.id) {
            const current = {
              ...(onSaved ? saved : gameRef.current),
              revision: saved.revision,
              updatedAt: saved.updatedAt,
            }
            gameRef.current = current
            setGame(current)
          }
          setGames((items) =>
            items.map((item) => (item.id === saved.id ? saved : item))
          )
          setMessage(successMessage)
          onSaved?.()
        })
        .catch((reason: unknown) => {
          setMessage("")
          setError(
            reason instanceof GameConflictError
              ? "La partida cambió en otra pestaña. Recárgala para conservar los datos más recientes."
              : "No se pudo guardar. Comprueba el espacio disponible e inténtalo de nuevo."
          )
        })
      return queueRef.current
    },
    []
  )

  const currentRoundIndex =
    game?.rounds.findIndex((round) => round.status !== "complete") ?? -1
  const currentRound =
    game && currentRoundIndex >= 0 ? game.rounds[currentRoundIndex] : null
  const playerCount = game?.players.length ?? 0
  const canAdvance =
    currentRound !== null &&
    !validateBids(currentRound, playerCount) &&
    (currentRound.status === "bidding" ||
      !validateTricks(currentRound, playerCount))
  const canSaveBids =
    bidDraft !== null && !savingBids && !validateBids(bidDraft, playerCount)
  const canSaveCorrection =
    !savingCorrection &&
    draft !== null &&
    !validateBids(draft, playerCount) &&
    !validateTricks(draft, playerCount)
  const progress = game ? scoreProgress(game) : []
  const totals = progress[progress.length - 1] ?? []
  const leadersList = game ? leaders(game) : []
  const activeGames = games.filter((item) => item.status === "active")
  const finishedGames = games.filter((item) => item.status === "finished")

  function updateRound(
    index: number,
    change: (round: PochaRound) => PochaRound
  ) {
    const current = gameRef.current
    if (!current) return
    const next = {
      ...current,
      rounds: current.rounds.map((round, itemIndex) =>
        itemIndex === index ? change(round) : round
      ),
    }
    persist(next)
  }

  async function saveBids() {
    if (!game || !bidDraft || !canSaveBids) return
    setSavingBids(true)
    const next = {
      ...game,
      rounds: game.rounds.map((round) =>
        round.id === bidDraft.id ? { ...round, bids: bidDraft.bids } : round
      ),
    }
    await persist(next, "Pedidas actualizadas", () =>
      bidDialog.current?.close()
    )
    setSavingBids(false)
  }

  async function submitConfiguration(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalized = names.map((name) => name.trim())
    if (normalized.some((name) => !name))
      return setError("Escribe el nombre de cada jugador.")
    if (
      new Set(normalized.map((name) => name.toLocaleLowerCase("es"))).size !==
      normalized.length
    )
      return setError("Cada jugador necesita un nombre distinto.")
    let schedule: number[]
    try {
      schedule = createSchedule(
        normalized.length,
        maximum,
        openingRepeats,
        maximumRepeats,
        closingRepeats
      )
    } catch {
      return setError("Revisa el máximo de cartas y las repeticiones.")
    }
    setBusy(true)
    const now = new Date().toISOString()
    const created: PochaGame = {
      id: crypto.randomUUID(),
      revision: 0,
      createdAt: now,
      startedAt: now,
      updatedAt: now,
      players: normalized.map((name) => ({ id: crypto.randomUUID(), name })),
      schedule,
      rounds: [createRound(schedule[0], dealerIndex, normalized.length)],
      status: "active",
      tieResolution: null,
    }
    try {
      await createGame(created)
      setGames((items) => [created, ...items])
      gameRef.current = created
      revisionsRef.current[created.id] = 0
      setGame(created)
      window.scrollTo(0, 0)
      setScreen("home")
      setPreview(null)
      setMessage("Partida creada")
    } catch {
      setError(
        "No se pudo crear la partida. Comprueba el almacenamiento del navegador."
      )
    } finally {
      setBusy(false)
    }
  }

  async function advanceRound() {
    if (!game || !currentRound || !canAdvance) return
    setError("")
    if (currentRound.status === "bidding") {
      updateRound(currentRoundIndex, (round) => ({
        ...round,
        status: "playing",
      }))
      return
    }
    const next: PochaGame = {
      ...game,
      rounds: game.rounds.map((round, index) =>
        index === currentRoundIndex ? { ...round, status: "complete" } : round
      ),
    }
    if (next.rounds.length < next.schedule.length) {
      const nextDealer = (currentRound.dealerIndex + 1) % game.players.length
      next.rounds = [
        ...next.rounds,
        createRound(
          next.schedule[next.rounds.length],
          nextDealer,
          game.players.length
        ),
      ]
    } else if (leaders(next).length === 1) next.status = "finished"
    await persist(
      next,
      next.status === "finished" ? "Partida terminada" : "Ronda guardada"
    )
  }

  async function resolveTie(choice: "shared" | "extra") {
    if (!game) return
    if (choice === "shared") {
      await persist(
        { ...game, status: "finished", tieResolution: "shared" },
        "Partida terminada con victoria compartida"
      )
      return
    }
    const dealer =
      ((game.rounds.at(-1)?.dealerIndex ?? dealerIndex) + 1) %
      game.players.length
    await persist(
      {
        ...game,
        schedule: [...game.schedule, 1],
        rounds: [...game.rounds, createRound(1, dealer, game.players.length)],
        status: "active",
        tieResolution: "extra",
      },
      "Ronda de desempate añadida"
    )
  }

  function changeEntry(
    playerIndex: number,
    field: "bids" | "tricks",
    raw: string
  ) {
    if (!currentRound) return
    const value = raw === "" ? null : Number(raw)
    if (
      value !== null &&
      (!Number.isInteger(value) || value < 0 || value > currentRound.cards)
    )
      return
    updateRound(currentRoundIndex, (round) => {
      const values = [...round[field]]
      values[playerIndex] = value
      return { ...round, [field]: values }
    })
  }

  function editRound(index: number) {
    if (!game) return
    const round = game.rounds[index]
    if (round.status !== "complete") return
    setEditingIndex(index)
    setDraft(round)
    setError("")
    correctionDialog.current?.showModal()
  }

  async function saveCorrection() {
    if (!game || editingIndex === null || !draft || !canSaveCorrection) return
    const next: PochaGame = {
      ...game,
      rounds: game.rounds.map((round, index) =>
        index === editingIndex ? { ...draft, status: "complete" } : round
      ),
      status: "active",
      tieResolution: null,
    }
    if (isGameComplete(next) && leaders(next).length === 1)
      next.status = "finished"
    setSavingCorrection(true)
    await persist(next, "Corrección guardada", () =>
      correctionDialog.current?.close()
    )
    setSavingCorrection(false)
  }

  function requestDeletion(target: PochaGame) {
    setError("")
    setMessage("")
    setDeleteTarget(target)
    deleteDialog.current?.showModal()
  }

  async function removeGame() {
    if (!deleteTarget || deleting) return
    setDeleting(true)
    setError("")
    try {
      await queueRef.current
      await deleteGame(deleteTarget.id, deleteTarget.revision)
      setGames((items) => items.filter((item) => item.id !== deleteTarget.id))
      setMessage("Partida eliminada")
      deleteDialog.current?.close()
    } catch (reason) {
      setError(
        reason instanceof GameConflictError
          ? "La partida cambió en otra pestaña. Cierra el diálogo y recarga la lista."
          : "No se pudo eliminar la partida. Inténtalo de nuevo."
      )
    } finally {
      setDeleting(false)
    }
  }

  async function exportBackup() {
    setError("")
    try {
      const content = exportGames(await listGames())
      const url = URL.createObjectURL(
        new Blob([content], { type: "application/json" })
      )
      const link = document.createElement("a")
      link.href = url
      link.download = `pocha-score-${new Date().toISOString().slice(0, 10)}.json`
      link.click()
      URL.revokeObjectURL(url)
      setMessage("Copia exportada")
    } catch {
      setError("No se pudo preparar la copia de seguridad.")
    }
  }

  async function importBackup(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return
    try {
      const backup = parseGameBackup(await file.text())
      if (
        !window.confirm(
          "El archivo contiene " +
            backup.games.length +
            " partidas. Se añadirán como copias nuevas; repetir una importación crea duplicados. ¿Continuar?"
        )
      )
        return
      const copies = await importGames(backup.games)
      setGames((items) => [...copies, ...items])
      setMessage(`${copies.length} partidas importadas`)
    } catch {
      setError(
        "El archivo no es una copia válida de Pocha Score. No se importó ninguna partida."
      )
    }
  }

  let title = "Pocha Score"
  if (screen === "create") title = "Nueva partida"
  else if (screen === "history") title = "Historial"
  else if (game) title = "Marcador"

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-1 p-1 sm:p-1.5">
      <h1 className="sr-only">{title}</h1>
      {error ? (
        <div
          role="alert"
          className="rounded-xl border border-rose-300 bg-rose-50 p-1.5 text-sm text-rose-900 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-100"
        >
          {error}
          <button
            type="button"
            className="ml-3 underline"
            onClick={() => {
              setError("")
              if (game) void openGame(game.id)
              else void refresh()
            }}
          >
            Reintentar / recargar
          </button>
        </div>
      ) : null}
      {message && !game && !deleteTarget ? (
        <p role="status" className="text-sm text-zinc-600 dark:text-zinc-400">
          {message}
        </p>
      ) : null}

      <dialog
        ref={deleteDialog}
        className={dialogStyle}
        aria-labelledby={deleteTitle}
        onClose={() => setDeleteTarget(null)}
        onCancel={(event) => {
          if (deleting) event.preventDefault()
        }}
      >
        <h2 id={deleteTitle} className="font-semibold">
          ¿Eliminar partida?
        </h2>
        {deleteTarget !== null && (
          <p className="my-1 break-words text-sm text-emerald-100">
            {deleteTarget.players.map((player) => player.name).join(" · ")}
            <span className="block text-xs">
              Inicio {dateTimeLabel(deleteTarget.startedAt)}
            </span>
          </p>
        )}
        <p className="text-sm">Esta acción no se puede deshacer.</p>
        <div className="mt-2 flex flex-wrap items-center gap-1">
          <button
            type="button"
            className={`${secondary} px-1 text-xs sm:text-sm`}
            disabled={deleting}
            onClick={() => deleteDialog.current?.close()}
          >
            Cancelar
          </button>
          <button
            type="button"
            className={`${secondary} px-1 text-xs sm:text-sm`}
            disabled={deleting}
            onClick={() => void exportBackup()}
          >
            Exportar copia
          </button>
          <button
            type="button"
            className="min-h-9 rounded-lg bg-red-300 px-2 text-sm font-semibold text-red-950 hover:bg-red-200 focus-visible:outline-2 focus-visible:outline-red-300 disabled:opacity-50"
            disabled={deleting}
            onClick={() => void removeGame()}
          >
            Eliminar
          </button>
        </div>
        {deleteTarget && error ? (
          <p role="alert" className="mt-1 text-sm text-red-300">
            {error}
          </p>
        ) : null}
        {deleteTarget && message ? (
          <p role="status" className="mt-1 text-sm text-emerald-300">
            {message}
          </p>
        ) : null}
      </dialog>

      {screen === "create" ? (
        <form onSubmit={submitConfiguration} className="flex flex-col gap-1">
          <section className={panel}>
            <h2 className="text-sm font-semibold">
              Jugadores en orden de juego
            </h2>
            <div className="mt-1 grid grid-cols-2 gap-1 sm:grid-cols-3">
              {names.map((name, index) => (
                <label
                  key={playerKeys[index]}
                  className="flex min-w-0 flex-col gap-0.5 text-sm font-medium"
                >
                  <span className="sr-only">Jugador {index + 1}</span>
                  <input
                    placeholder={`Jugador ${index + 1}`}
                    required
                    maxLength={32}
                    value={name}
                    onChange={(event) =>
                      setNames((items) =>
                        items.map((item, i) =>
                          i === index ? event.target.value : item
                        )
                      )
                    }
                    className={field}
                  />
                </label>
              ))}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-1">
              {names.length < 6 ? (
                <button
                  type="button"
                  className={secondary}
                  onClick={() => {
                    const count = names.length + 1
                    setNames((items) => [...items, `Jugador ${count}`])
                    setPlayerKeys((items) => [...items, crypto.randomUUID()])
                    setOpeningRepeats(count)
                    setMaximumRepeats(count)
                    setClosingRepeats(count)
                    setMaximum(defaultMaximumByPlayers[count])
                  }}
                >
                  Añadir jugador
                </button>
              ) : null}
              {names.length > 3 ? (
                <button
                  type="button"
                  className={secondary}
                  onClick={() => {
                    setNames((items) => items.slice(0, -1))
                    setPlayerKeys((items) => items.slice(0, -1))
                    setOpeningRepeats(names.length - 1)
                    setMaximumRepeats(names.length - 1)
                    setClosingRepeats(names.length - 1)
                    setMaximum(defaultMaximumByPlayers[names.length - 1])
                    setDealerIndex((index) => Math.min(index, names.length - 2))
                  }}
                >
                  Quitar último
                </button>
              ) : null}
              <label className="flex min-w-0 flex-1 basis-56 items-center gap-1 text-sm font-medium">
                <span className="shrink-0">Primer repartidor</span>
                <select
                  value={dealerIndex}
                  onChange={(event) =>
                    setDealerIndex(Number(event.target.value))
                  }
                  className={`${field} flex-1`}
                >
                  {names.map((name, index) => (
                    <option key={playerKeys[index]} value={index}>
                      {name.trim() || `Jugador ${index + 1}`}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>
          <section className={panel}>
            <div className="flex items-center justify-between gap-1 text-sm">
              <h2 className="font-semibold">Secuencia de rondas</h2>
              <span className="text-xs text-emerald-100/85">
                40 cartas{names.length === 3 ? ", sin doses" : ""}
              </span>
            </div>
            <div className="mt-1 grid gap-1 sm:grid-cols-2 sm:gap-x-4">
              <label className="flex min-w-0 items-center justify-between gap-1 text-sm font-medium">
                Máximo de cartas
                <select
                  value={maximum}
                  onChange={(event) => setMaximum(Number(event.target.value))}
                  className={`${field} w-28`}
                >
                  {Array.from(
                    { length: defaultMaximumByPlayers[names.length] },
                    (_, i) => i + 1
                  )
                    .reverse()
                    .map((value) => (
                      <option key={value}>{value}</option>
                    ))}
                </select>
              </label>
              {[
                ["Inicio · 1 carta", openingRepeats, setOpeningRepeats],
                ["Máximo · repeticiones", maximumRepeats, setMaximumRepeats],
                ["Final · 1 carta", closingRepeats, setClosingRepeats],
              ].map(([label, value, setter]) => (
                <div
                  key={String(label)}
                  className="flex min-w-0 items-center justify-between gap-1 text-sm font-medium"
                >
                  <span>{String(label)}</span>
                  <NumberStepper
                    label={String(label)}
                    value={Number(value)}
                    min={1}
                    max={20}
                    onChange={(next) => {
                      if (next !== null)
                        (setter as (value: number) => void)(next)
                    }}
                  />
                </div>
              ))}
            </div>
            <button
              type="button"
              className={`${secondary} mt-1`}
              onClick={() => {
                try {
                  setPreview(
                    createSchedule(
                      names.length,
                      maximum,
                      openingRepeats,
                      maximumRepeats,
                      closingRepeats
                    )
                  )
                  setError("")
                } catch {
                  setError("Las repeticiones deben estar entre uno y veinte.")
                }
              }}
            >
              Previsualizar secuencia
            </button>
            {preview ? (
              <p className="mt-1 rounded-lg bg-white/5 p-2 text-sm leading-5 text-emerald-100">
                {preview.length} rondas · {preview.join(" · ")} bazas
              </p>
            ) : null}
          </section>
          <button disabled={busy} type="submit" className={primary}>
            Crear partida
          </button>
        </form>
      ) : null}

      {screen === "home" && !game ? (
        <>
          <section className={panel}>
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-semibold">
                <span className="size-2 rounded-full bg-emerald-300" />
                En curso
              </h2>
              <button
                type="button"
                className={`${primary} text-sm`}
                onClick={() => {
                  setNames(["Jugador 1", "Jugador 2", "Jugador 3", "Jugador 4"])
                  setPlayerKeys(
                    Array.from({ length: 4 }, () => crypto.randomUUID())
                  )
                  setDealerIndex(0)
                  setMaximum(10)
                  setOpeningRepeats(4)
                  setMaximumRepeats(4)
                  setClosingRepeats(4)
                  setPreview(null)
                  setScreen("create")
                }}
              >
                Crear partida
              </button>
            </div>
            {loading ? (
              <p role="status" className="mt-2 text-sm">
                Cargando partidas…
              </p>
            ) : null}
            {activeGames.length === 0 && !loading ? (
              <p className="mt-2 text-sm text-emerald-100/85">
                Todavía no hay partidas en curso.
              </p>
            ) : (
              <div className="mt-1 grid gap-1 sm:grid-cols-2">
                {activeGames.map((item) => (
                  <GameRow
                    key={item.id}
                    game={item}
                    started={dateTimeLabel(item.startedAt)}
                    finished={dateLabel(item.updatedAt)}
                    onOpen={openGame}
                    onDelete={requestDeletion}
                  />
                ))}
              </div>
            )}
          </section>
          <div className={`${panel} grid grid-cols-3 gap-1`}>
            <button
              type="button"
              className={`${secondary} px-1 text-xs sm:text-sm`}
              onClick={() => setScreen("history")}
            >
              Historial ({finishedGames.length})
            </button>
            <button
              type="button"
              className={`${secondary} px-1 text-xs sm:text-sm`}
              onClick={() => void exportBackup()}
            >
              Exportar copia
            </button>
            <button
              type="button"
              className={`${secondary} px-1 text-xs sm:text-sm`}
              onClick={() => fileRef.current?.click()}
            >
              Importar copia
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              onChange={(event) => void importBackup(event)}
              className="sr-only"
              aria-label="Seleccionar copia de seguridad"
            />
          </div>
          <p className="px-1 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
            Las partidas se guardan en este navegador. Exporta una copia antes
            de borrar los datos del sitio.
          </p>
        </>
      ) : null}

      {screen === "history" ? (
        <section className="flex flex-col gap-1">
          {finishedGames.length === 0 ? (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Las partidas terminadas aparecerán aquí.
            </p>
          ) : (
            <div className={`${panel} grid gap-1 sm:grid-cols-2`}>
              {finishedGames.map((item) => (
                <GameRow
                  key={item.id}
                  game={item}
                  started={dateTimeLabel(item.startedAt)}
                  finished={dateLabel(item.updatedAt)}
                  onOpen={openGame}
                  onDelete={requestDeletion}
                />
              ))}
            </div>
          )}
        </section>
      ) : null}

      {screen === "home" && game ? (
        <>
          <div
            className={`grid gap-1 ${currentRound ? "lg:grid-cols-2 lg:items-start" : ""}`}
          >
            {currentRound ? (
              <section className={panel}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <h2 className="flex items-center gap-1.5 text-sm font-semibold">
                    <span className="size-2 rounded-full bg-emerald-300" />
                    Ronda {currentRoundIndex + 1}/{game.schedule.length}
                    <span className="text-emerald-300">
                      {currentRound.cards}{" "}
                      {currentRound.cards === 1 ? "baza" : "bazas"}
                    </span>
                  </h2>
                  <span className="min-w-0 break-words text-sm text-emerald-100/85">
                    Reparte {game.players[currentRound.dealerIndex].name}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-1">
                  <h2 className="text-sm font-semibold">
                    {currentRound.status === "bidding"
                      ? "Bazas pedidas"
                      : "Bazas conseguidas"}
                    <span className="ml-1.5 rounded-full bg-white/10 px-1.5 py-0.5 tabular-nums text-emerald-100">
                      {(currentRound.status === "bidding"
                        ? currentRound.bids
                        : currentRound.tricks
                      ).reduce<number>((sum, value) => sum + (value ?? 0), 0)}
                      /{currentRound.cards}
                    </span>
                  </h2>
                  {currentRound.status === "playing" && (
                    <button
                      type="button"
                      className={`${secondary} shrink-0 text-xs sm:text-sm`}
                      onClick={() => {
                        setBidDraft(currentRound)
                        bidDialog.current?.showModal()
                      }}
                    >
                      Editar pedidas
                    </button>
                  )}
                </div>
                <p className="mb-1 text-xs text-emerald-100/85">
                  {roundHint(currentRound, playerCount)}
                  {currentRound.status === "playing" &&
                    " · Puntos provisionales"}
                </p>
                <div className="flex flex-col gap-0.5">
                  {biddingOrder(
                    currentRound.dealerIndex,
                    game.players.length
                  ).map((playerIndex) => {
                    const player = game.players[playerIndex]
                    const score = possibleScore(currentRound, playerIndex)
                    const values =
                      currentRound.status === "bidding"
                        ? currentRound.bids
                        : currentRound.tricks
                    return (
                      <div
                        key={player.id}
                        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1 rounded-lg bg-white/5 px-1.5 py-0.5"
                      >
                        <span className="flex min-w-0 flex-wrap items-center gap-x-1.5 text-sm font-medium leading-4">
                          <span className="min-w-0 break-words">
                            <span
                              className="mr-1 inline-block size-2 rounded-full"
                              style={{
                                backgroundColor: playerColors[playerIndex],
                              }}
                            />
                            {player.name}
                          </span>
                          {currentRound.status === "playing" && (
                            <span className="whitespace-nowrap text-xs text-emerald-100/85">
                              Pidió {currentRound.bids[playerIndex] ?? "—"}
                              <span
                                className={`ml-1 font-semibold tabular-nums ${score !== null && score < 0 ? "text-red-300" : "text-emerald-300"}`}
                              >
                                {score !== null && score > 0 ? "+" : ""}
                                {score ?? "—"} pts
                              </span>
                            </span>
                          )}
                          {currentRound.status === "bidding" &&
                            playerIndex ===
                              (currentRound.dealerIndex + 1) % playerCount && (
                              <span className="text-xs text-emerald-100/85">
                                primero
                              </span>
                            )}
                        </span>
                        <NumberStepper
                          label={`${player.name}: ${currentRound.status === "bidding" ? "bazas pedidas" : "bazas conseguidas"}`}
                          value={values[playerIndex]}
                          min={0}
                          max={currentRound.cards}
                          onChange={(value) =>
                            changeEntry(
                              playerIndex,
                              currentRound.status === "bidding"
                                ? "bids"
                                : "tricks",
                              value === null ? "" : String(value)
                            )
                          }
                        />
                      </div>
                    )
                  })}
                </div>
                <button
                  type="button"
                  className={`${primary} mt-1 w-full`}
                  disabled={!canAdvance}
                  onClick={() => void advanceRound()}
                >
                  {currentRound.status === "bidding"
                    ? "Guardar pedidas"
                    : "Cerrar ronda"}
                </button>
                <dialog
                  ref={bidDialog}
                  aria-labelledby={bidTitle}
                  className={dialogStyle}
                  onClose={() => setBidDraft(null)}
                  onCancel={(event) => {
                    if (savingBids) event.preventDefault()
                  }}
                >
                  <h2 id={bidTitle} className="font-semibold">
                    Pedidas · Ronda {currentRoundIndex + 1}
                  </h2>
                  {bidDraft !== null && (
                    <fieldset disabled={savingBids} className="grid gap-1">
                      <p className="text-sm text-emerald-100/85">
                        {bidDraft.bids.includes(null)
                          ? "Completa las pedidas de todos los jugadores."
                          : `La suma debe ser distinta de ${bidDraft.cards}.`}
                      </p>
                      {biddingOrder(
                        bidDraft.dealerIndex,
                        game.players.length
                      ).map((index) => (
                        <div
                          key={game.players[index].id}
                          className="flex items-center justify-between gap-2"
                        >
                          <span className="min-w-0 break-words font-medium">
                            {game.players[index].name}
                          </span>
                          <NumberStepper
                            label={`${game.players[index].name}: bazas pedidas`}
                            value={bidDraft.bids[index]}
                            min={0}
                            max={bidDraft.cards}
                            onChange={(value) => {
                              setBidDraft({
                                ...bidDraft,
                                bids: bidDraft.bids.map((bid, i) =>
                                  i === index ? value : bid
                                ),
                              })
                            }}
                          />
                        </div>
                      ))}
                      {Boolean(error) && (
                        <p role="alert" className="text-sm text-rose-300">
                          {error}
                        </p>
                      )}
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          className={secondary}
                          onClick={() => bidDialog.current?.close()}
                        >
                          Cancelar
                        </button>
                        <button
                          type="button"
                          className={primary}
                          disabled={!canSaveBids}
                          onClick={() => void saveBids()}
                        >
                          Guardar pedidas
                        </button>
                      </div>
                    </fieldset>
                  )}
                </dialog>
              </section>
            ) : null}
            <div className="grid min-w-0 gap-1">
              <Standings
                key={game.id}
                players={game.players}
                progress={progress}
                message={message}
              />
              <RoundTable key={game.id} game={game} onEdit={editRound} />
            </div>
          </div>
          <dialog
            ref={correctionDialog}
            aria-labelledby={correctionTitle}
            className={dialogStyle}
            onCancel={(event) => {
              if (savingCorrection) event.preventDefault()
            }}
            onClose={() => {
              setEditingIndex(null)
              setDraft(null)
            }}
          >
            {editingIndex !== null && draft ? (
              <fieldset disabled={savingCorrection} className="grid gap-1">
                <h2 id={correctionTitle} className="font-semibold">
                  Corregir ronda {editingIndex + 1} · {draft.cards}{" "}
                  {draft.cards === 1 ? "baza" : "bazas"}
                </h2>
                <RoundPreview round={draft} playerCount={playerCount} />
                <div className="grid gap-1">
                  {game.players.map((player, index) => {
                    const score = possibleScore(draft, index)
                    const hit = score !== null && score > 0
                    return (
                      <div
                        key={player.id}
                        className="grid grid-cols-[auto_auto] items-center justify-between gap-1 rounded-lg bg-white/5 px-1.5 py-1 sm:grid-cols-[minmax(0,1fr)_auto_auto]"
                      >
                        <div className="col-span-2 flex min-w-0 items-center justify-between gap-1 sm:col-span-1 sm:flex-col sm:items-start sm:gap-0">
                          <span className="min-w-0 break-words text-sm font-medium">
                            {player.name}
                          </span>
                          <span
                            className={`shrink-0 text-xs font-semibold tabular-nums ${score === null ? "text-zinc-300" : hit ? "text-emerald-300" : "text-red-300"}`}
                          >
                            {score === null
                              ? "Pendiente"
                              : `${hit ? "Acierto +" : "Fallo "}${score} pts`}
                          </span>
                        </div>
                        {(["bids", "tricks"] as const).map((field) => (
                          <NumberStepper
                            key={field}
                            label={`${player.name}${field === "bids" ? ": pedidas" : ": conseguidas"}`}
                            value={draft[field][index]}
                            min={0}
                            max={draft.cards}
                            onChange={(value) => {
                              setDraft({
                                ...draft,
                                [field]: draft[field].map((item, i) =>
                                  i === index ? value : item
                                ),
                              })
                            }}
                          />
                        ))}
                      </div>
                    )
                  })}
                </div>
                {error ? (
                  <p role="alert" className="text-sm text-red-300">
                    {error}
                  </p>
                ) : null}
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    className={primary}
                    disabled={!canSaveCorrection}
                    onClick={() => void saveCorrection()}
                  >
                    Guardar corrección
                  </button>
                  <button
                    type="button"
                    className={secondary}
                    onClick={() => {
                      correctionDialog.current?.close()
                      setError("")
                    }}
                  >
                    Cancelar
                  </button>
                </div>
              </fieldset>
            ) : null}
          </dialog>
          {isGameComplete(game) &&
          leadersList.length > 1 &&
          game.status === "active" ? (
            <section className={`${panel} border-amber-400`}>
              <h2 className="font-semibold">
                Empate entre{" "}
                {leadersList
                  .map((index) => game.players[index].name)
                  .join(", ")}
              </h2>
              <p className="mt-0.5 text-sm text-emerald-100/85">
                Comparte la victoria o juega una ronda de desempate con una
                carta.
              </p>
              <div className="mt-0.5 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  className={primary}
                  onClick={() => void resolveTie("shared")}
                >
                  Victoria compartida
                </button>
                <button
                  type="button"
                  className={secondary}
                  onClick={() => void resolveTie("extra")}
                >
                  Jugar desempate
                </button>
              </div>
            </section>
          ) : null}
          {game.status === "finished" ? (
            <section className={`${panel} border-emerald-500`}>
              <p className="text-sm">
                <strong>Partida terminada · </strong>
                {leadersList
                  .map((index) => game.players[index].name)
                  .join(", ")}{" "}
                {leadersList.length > 1
                  ? "comparten la victoria"
                  : "gana la partida"}{" "}
                con {Math.max(...totals)} puntos.
              </p>
            </section>
          ) : null}
        </>
      ) : null}
    </main>
  )
}
