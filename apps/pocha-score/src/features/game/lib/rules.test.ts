import { expect, it } from "bun:test"
import {
  biddingOrder,
  canCompleteRound,
  createRound,
  createSchedule,
  currentStreak,
  gameTotals,
  leaders,
  possibleScore,
  scoreProgress,
  scoreRound,
  validateBids,
  validateTricks,
} from "@/features/game/lib/rules"

it("creates the 28-round default schedule for four players", () => {
  const schedule = createSchedule(4, 10)
  expect(schedule).toHaveLength(28)
  expect(schedule.slice(0, 4)).toEqual([1, 1, 1, 1])
  expect(schedule.slice(12, 16)).toEqual([10, 10, 10, 10])
  expect(schedule.slice(-4)).toEqual([1, 1, 1, 1])
})

it("uses the expected maxima for three through six players", () => {
  expect(
    [3, 4, 5, 6].map(
      (count) =>
        createSchedule(count, 12).filter(
          (cards) => cards === Math.min(12, Math.floor(40 / count))
        ).length
    )
  ).toEqual([3, 4, 5, 6])
})

it("combines all one-card repetitions when the maximum is one", () => {
  expect(createSchedule(4, 1, 2, 3, 5)).toEqual(Array(10).fill(1))
})

it("scores exact bids and misses on either side", () => {
  expect(scoreRound(0, 0)).toBe(10)
  expect(scoreRound(3, 3)).toBe(25)
  expect(scoreRound(1, 3)).toBe(-10)
  expect(scoreRound(4, 2)).toBe(-10)
})

it("previews points for both new and legacy drafts", () => {
  const round = createRound(3, 0, 3)
  round.bids = [2, 0, 0]
  expect(possibleScore({ ...round, status: "bidding" }, 0)).toBe(-10)
  expect(possibleScore(round, 0)).toBe(-10)
  round.tricks[0] = 2
  expect(possibleScore(round, 0)).toBe(20)
  round.tricks[0] = null
  expect(possibleScore(round, 0)).toBeNull()
  round.tricks[0] = 2
  round.bids[0] = 1
  expect(possibleScore(round, 0)).toBe(-5)
})

it("requires both columns to be valid before closing a round", () => {
  const round = createRound(2, 0, 3)
  expect(canCompleteRound(round, 3)).toBe(false)
  round.tricks = [2, 0, 0]
  expect(canCompleteRound(round, 3)).toBe(true)
  round.bids = [1, 1, 0]
  expect(canCompleteRound(round, 3)).toBe(false)
  round.bids = [1, 0, null]
  expect(canCompleteRound(round, 3)).toBe(false)
  round.bids = [1, 0, 0]
  round.tricks = [2, null, 0]
  expect(canCompleteRound(round, 3)).toBe(false)
})

it("orders bids after the dealer and makes the dealer last", () => {
  expect(biddingOrder(2, 4)).toEqual([3, 0, 1, 2])
})

it("initializes bids and tricks at zero for every player", () => {
  const round = createRound(4, 1, 5)
  expect(round.bids).toEqual([0, 0, 0, 0, 0])
  expect(round.tricks).toEqual([0, 0, 0, 0, 0])
})

it("rejects bids that sum to the tricks and tricks with an incorrect total", () => {
  const round = createRound(3, 0, 3)
  round.bids = [1, 1, 1]
  expect(validateBids(round, 3)).toContain("cannot add up")
  round.bids = [0, 1, 1]
  expect(validateBids(round, 3)).toBeUndefined()
  round.tricks = [1, 2, 0]
  expect(validateTricks(round, 3)).toBeUndefined()
  round.tricks = [1, 1, 0]
  expect(validateTricks(round, 3)).toContain("must add up")
})

it("counts only the latest consecutive gains or losses, even across zero", () => {
  const progress = [
    [0, 0],
    [-5, 10],
    [-10, 5],
    [5, -5],
    [15, -10],
  ]
  expect(currentStreak(progress.slice(0, 1), 0)).toEqual({
    rounds: 0,
    points: 0,
  })
  expect(currentStreak(progress, 0)).toEqual({ rounds: 2, points: 25 })
  expect(currentStreak(progress, 1)).toEqual({ rounds: 3, points: -20 })
  expect(currentStreak(progress.slice(0, 3), 0)).toEqual({
    rounds: 2,
    points: -10,
  })
})

it("recalculates cumulative scores and reports every tied leader", () => {
  const round = createRound(1, 0, 3)
  round.bids = [0, 0, 0]
  round.tricks = [1, 0, 0]
  round.status = "complete"
  const players = ["Ada", "Bea", "Cris"].map((name) => ({
    id: name,
    name,
  }))
  const game = {
    id: "game",
    revision: 0,
    createdAt: "2026-10-24T00:00:00.000Z",
    startedAt: "2026-10-24T00:00:00.000Z",
    updatedAt: "2026-10-24T00:00:00.000Z",
    players,
    schedule: [1],
    rounds: [round],
    status: "finished" as const,
    tieResolution: "shared" as const,
  }
  expect(gameTotals(game)).toEqual([-5, 10, 10])
  expect(leaders(game)).toEqual([1, 2])
  const second = { ...round, tricks: [0, 1, 0] }
  const playing = createRound(1, 1, 3)
  expect(possibleScore(playing, 0)).toBe(10)
  const ongoing = {
    ...game,
    status: "active" as const,
    schedule: [1, 1, 1],
    rounds: [round, second, playing],
  }
  expect(scoreProgress(ongoing)).toEqual([
    [0, 0, 0],
    [-5, 10, 10],
    [5, 5, 20],
  ])
  second.bids = [1, 1, 0]
  expect(gameTotals(ongoing)).toEqual([-10, 25, 20])
  expect(currentStreak(scoreProgress(ongoing), 0)).toEqual({
    rounds: 2,
    points: -10,
  })
})
