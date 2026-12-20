import { notFound } from "next/navigation"
import { getChatGptClient } from "@/config/env"
import { ChatGptConnectCard } from "@/features/auth/components/chatgpt-connect-card"

export default function ChatGptSignInPage() {
  if (!getChatGptClient()) notFound()
  return <ChatGptConnectCard step="sign-in" />
}
