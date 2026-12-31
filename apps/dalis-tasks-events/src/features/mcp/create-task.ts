import "server-only"

import { createHash } from "node:crypto"
import type { z } from "zod"
import { addCivilDays } from "@/lib/calendar/civil-date"
import { planStartDate } from "@/lib/calendar/plan-selection"
import { readSettingsSyncIndexReadiness } from "@/lib/db/mixed-sync-index-readiness"
import { executeRemoteRecurringPlanOperation } from "@/lib/db/remote-item-commands"
import type { createMcpTaskSchema } from "@/schemas/mcp-tasks"

type TaskDraft = z.infer<typeof createMcpTaskSchema>

function taskIdForRequest(actor: string, requestId: string): string {
  const bytes = createHash("sha256")
    .update(JSON.stringify(["dalis-mcp-create-task", actor, requestId]))
    .digest()
  bytes[6] = (bytes[6] & 0x0f) | 0x80
  bytes[8] = (bytes[8] & 0x3f) | 0x80
  const id = bytes.subarray(0, 16).toString("hex")
  return `${id.slice(0, 8)}-${id.slice(8, 12)}-${id.slice(12, 16)}-${id.slice(16, 20)}-${id.slice(20)}`
}

export async function createMcpTask(actor: string, draft: TaskDraft) {
  if (!(await readSettingsSyncIndexReadiness()).ready) {
    return { status: "not_confirmed", requestId: draft.requestId } as const
  }
  const taskId = taskIdForRequest(actor, draft.requestId.toLowerCase())
  const result = await executeRemoteRecurringPlanOperation(actor, {
    operationId: taskId,
    protocolVersion: 1,
    baseRevision: 0,
    command: {
      type: "item.create",
      itemId: taskId,
      input: {
        kind: "plan",
        variant: "task",
        title: draft.title,
        description: draft.description ?? "",
        schedule: draft.date
          ? {
              mode: "all_day",
              startDate: draft.date,
              endDateExclusive: addCivilDays(draft.date, 1),
            }
          : null,
        status: "not_started",
        checklist: [],
        recurrence: null,
      },
    },
  })

  if (
    result.status !== "applied" ||
    result.item.kind !== "plan" ||
    result.item.variant !== "task"
  ) {
    return {
      status:
        result.status === "identity_reuse"
          ? "request_id_reuse"
          : "not_confirmed",
      requestId: draft.requestId,
    } as const
  }

  return {
    status: "created",
    requestId: draft.requestId,
    task: {
      id: result.item.id,
      title: result.item.title,
      date: result.item.schedule ? planStartDate(result.item) : null,
    },
  } as const
}
