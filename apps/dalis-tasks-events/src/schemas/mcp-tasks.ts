import { z } from "zod"
import { planAppearanceCursorSchema } from "@/schemas/plan-appearance-query"
import {
  civilDateSchema,
  descriptionSchema,
  entityIdSchema,
  occurrenceIdSchema,
  titleSchema,
} from "@/schemas/primitives"

export const taskPageCursorSchema = z.discriminatedUnion("phase", [
  z.strictObject({
    phase: z.literal("tasks"),
    after: entityIdSchema,
    today: civilDateSchema,
  }),
  z.strictObject({
    phase: z.literal("appearances"),
    after: planAppearanceCursorSchema.nullable(),
    today: civilDateSchema,
  }),
])

export const listMcpTasksSchema = z
  .strictObject({
    startDate: civilDateSchema.optional(),
    endDate: civilDateSchema.optional(),
    title: z.string().trim().min(1).max(160).optional(),
    limit: z.number().int().min(1).max(50).default(20),
    cursor: taskPageCursorSchema.optional(),
  })
  .refine(
    ({ startDate, endDate }) =>
      !endDate || Boolean(startDate && startDate <= endDate),
    "End date requires a start date and must not precede it"
  )

export const getMcpTaskSchema = z.strictObject({ id: occurrenceIdSchema })

export const createMcpTaskSchema = z.strictObject({
  requestId: entityIdSchema.describe(
    "A new UUID per explicitly requested task. Reuse this exact UUID and input if retrying the same creation."
  ),
  title: titleSchema,
  description: descriptionSchema.optional(),
  date: civilDateSchema
    .refine(
      (date) => date < "9999-12-31",
      "All-day tasks require an exclusive end date"
    )
    .optional()
    .describe(
      "An explicitly requested date in the user's Dalis time zone, or omit for an undated task."
    ),
})
