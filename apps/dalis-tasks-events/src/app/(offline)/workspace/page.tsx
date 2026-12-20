import { getChatGptClient } from "@/config/env"
import { Workspace } from "@/features/workspace/components/workspace"

export default function WorkspacePage() {
  return <Workspace mcpEnabled={getChatGptClient() !== null} />
}
