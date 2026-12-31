import "server-only"

import type { z } from "zod"
import { planAppearanceRange } from "@/features/plans/plan-agenda-rows"
import { addCivilDays, todayInTimeZone } from "@/lib/calendar/civil-date"
import { createPlanAppearanceReader } from "@/lib/calendar/plan-appearance-page"
import { planOccurrencesPage } from "@/lib/calendar/plan-occurrences"
import { planDueDate, planStartDate } from "@/lib/calendar/plan-selection"
import { RemoteItemViewRepository } from "@/lib/db/remote-item-views"
import { RemoteItemRepository } from "@/lib/db/remote-items"
import { RemotePlanOccurrenceRepository } from "@/lib/db/remote-plan-occurrences"
import { RemoteTagRepository } from "@/lib/db/remote-tags"
import { RemoteUserSettingsRepository } from "@/lib/db/remote-user-settings"
import type {
  listMcpTasksSchema,
  taskPageCursorSchema,
} from "@/schemas/mcp-tasks"
import {
  civilDateSchema,
  entityIdSchema,
  localDateTimeSchema,
} from "@/schemas/primitives"
import type { Plan } from "@/types/plan-item"
import type { PlanOccurrence } from "@/types/plan-occurrence"

type TaskCursor = z.infer<typeof taskPageCursorSchema>
type Query = z.infer<typeof listMcpTasksSchema>

function isTask(item: {
  kind: string
  variant?: string
  deletedAt: string | null
}): item is Plan {
  return item.kind === "plan" && item.variant === "task" && !item.deletedAt
}

async function taskCategories(actor: string) {
  const [tags, views] = await Promise.all([
    RemoteTagRepository.open(actor).then((repository) => repository.catalog()),
    RemoteItemViewRepository.open(actor).then((repository) =>
      repository.catalog()
    ),
  ])
  const names = new Map(
    tags.filter((tag) => !tag.deletedAt).map((tag) => [tag.id, tag.name])
  )
  return new Map(
    views
      .filter((view) => !view.deletedAt)
      .map((view) => [view.itemId, names.get(view.primaryTagId ?? "") ?? null])
  )
}

function taskSummary(
  plan: Plan,
  categories: ReadonlyMap<string, string | null>,
  today: string,
  appearance?: PlanOccurrence
) {
  const projected = appearance
    ? { ...plan, schedule: appearance.schedule }
    : plan
  const date = projected.schedule ? planStartDate(projected) : null
  const dueDate = projected.schedule ? planDueDate(projected) : null
  const section =
    date === null
      ? "undated"
      : dueDate && dueDate < today
        ? "overdue"
        : date <= today
          ? "today"
          : "upcoming"
  return {
    id: appearance?.id ?? plan.id,
    title: appearance?.content?.title ?? plan.title,
    status: appearance?.status ?? plan.status,
    date,
    dueDate,
    category: categories.get(plan.id) ?? null,
    section,
  }
}

export async function listMcpTasks(actor: string, query: Query) {
  const [items, occurrences, categories, settings] = await Promise.all([
    RemoteItemRepository.open(actor),
    RemotePlanOccurrenceRepository.open(actor),
    taskCategories(actor),
    RemoteUserSettingsRepository.open(actor).then((repository) =>
      repository.read()
    ),
  ])
  const timeZone = settings?.deletedAt ? null : (settings?.timeZone ?? null)
  const today = query.cursor?.today ?? todayInTimeZone(timeZone ?? "UTC")
  const endDate = query.endDate ?? query.startDate ?? addCivilDays(today, 30)
  const affected = query.title?.toLocaleLowerCase("es")
  const report: ReturnType<typeof taskSummary>[] = []
  const recurrenceIssues: string[] = []
  let nextCursor: TaskCursor | null = null

  function include(task: ReturnType<typeof taskSummary>) {
    return (
      task.status !== "completed" &&
      (!affected || task.title.toLocaleLowerCase("es").includes(affected)) &&
      (query.startDate
        ? task.date !== null &&
          task.dueDate !== null &&
          task.date <= endDate &&
          task.dueDate >= query.startDate
        : task.date === null || task.date <= endDate)
    )
  }

  const plans = (await items.catalog()).filter(isTask)
  if (query.cursor?.phase !== "appearances") {
    const after = query.cursor?.after
    const matching = plans
      .filter((plan) => !plan.recurrence && (!after || plan.id > after))
      .map((plan) => taskSummary(plan, categories, today))
      .filter(include)
    report.push(...matching.slice(0, query.limit))
    const last = report.at(-1)
    if (matching.length > query.limit && last) {
      nextCursor = { phase: "tasks", after: last.id, today }
    }
  }

  if (!nextCursor) {
    const series = plans.filter((plan) => plan.recurrence)
    const seriesById = new Map(series.map((plan) => [plan.id, plan]))
    if (series.length > 0) {
      const exceptions = await occurrences.catalog()
      const past = planAppearanceRange(
        series,
        exceptions,
        { kind: "overdue", date: today },
        endDate
      )
      const startDate = query.startDate ?? past?.startDate ?? today
      const readPage = createPlanAppearanceReader(series, exceptions, actor)
      const canReadAppearances = report.length < query.limit
      let after =
        query.cursor?.phase === "appearances" ? query.cursor.after : null
      if (after?.phase === "generated" && !seriesById.has(after.seriesId)) {
        return {
          status: "restart_required",
          today,
          timeZone,
          tasks: [],
          nextCursor: null,
        }
      }

      // Bound the work per call. Continue with the same projection cursor even
      // when a page contains only completed or non-matching appearances.
      for (let page = 0; page < 8 && report.length < query.limit; page++) {
        const result = readPage(
          {
            startDate,
            endDate,
            includeCompleted: false,
            limit: query.limit - report.length,
          },
          after
        )
        for (const view of result.views) {
          const parent = seriesById.get(view.seriesId)
          if (!parent) continue
          const summary = taskSummary(
            parent,
            categories,
            today,
            view.occurrence
          )
          if (include(summary)) report.push(summary)
        }
        recurrenceIssues.push(...result.issues.map((issue) => issue.id))
        after = result.nextCursor
        if (!after) break
      }

      if (after || !canReadAppearances) {
        nextCursor = { phase: "appearances", after, today }
      }
    }
  }

  return {
    status:
      nextCursor || recurrenceIssues.length > 0
        ? "partial"
        : report.length > 0
          ? "ok"
          : "empty",
    today,
    timeZone,
    endDate,
    tasks: report,
    recurrenceIssues,
    nextCursor,
  }
}

export async function getMcpTask(actor: string, id: string) {
  const [planId, ...slot] = id.split(":")
  if (!entityIdSchema.safeParse(planId).success) return null
  const item = await (await RemoteItemRepository.open(actor)).read(planId)
  if (!item || !isTask(item)) return null

  const slotKey = slot.join(":")
  let appearance: PlanOccurrence | undefined
  if (slotKey) {
    const slotDate = civilDateSchema.safeParse(slotKey.slice(0, 10))
    if (
      !item.recurrence ||
      !slotDate.success ||
      (slotKey !== slotDate.data &&
        !localDateTimeSchema.safeParse(slotKey).success)
    )
      return null
    const repository = await RemotePlanOccurrenceRepository.open(actor)
    const stored = await repository.read({ seriesId: planId, id })
    appearance =
      stored ??
      planOccurrencesPage(item, {
        startDate: slotDate.data,
        endDate: slotDate.data,
        limit: 1,
      }).occurrences.find((candidate) => candidate.id === id)
    if (!appearance || appearance.cancelled || appearance.deletedAt) return null
  } else if (item.recurrence) return null

  if ((appearance?.status ?? item.status) === "completed") return null
  const [categories, settings] = await Promise.all([
    taskCategories(actor),
    RemoteUserSettingsRepository.open(actor).then((repository) =>
      repository.read()
    ),
  ])
  return {
    ...taskSummary(
      item,
      categories,
      todayInTimeZone(
        settings?.deletedAt ? "UTC" : (settings?.timeZone ?? "UTC")
      ),
      appearance
    ),
    description: appearance?.content?.description ?? item.description,
    steps: (appearance?.checklist ?? item.checklist).map(
      ({ text, completed }) => ({ text, completed })
    ),
  }
}
