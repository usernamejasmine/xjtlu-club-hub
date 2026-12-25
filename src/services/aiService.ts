// The only place the UI talks to an "AI". Swap the provider here without touching the chat screen.
import type { AssistantReply, ChatMessage } from '../types'
import { demoReply } from './demoAssistant'

export const AI_MODE: 'demo' | 'api' = import.meta.env.VITE_AI_MODE === 'api' ? 'api' : 'demo'

export async function askAssistant(messages: ChatMessage[]): Promise<AssistantReply> {
  if (AI_MODE === 'demo') {
    await new Promise((r) => setTimeout(r, 500))
    return demoReply(messages)
  }
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: messages.slice(-10).map(({ role, text }) => ({ role, text })) }),
    signal: AbortSignal.timeout(30000),
  })
  if (!res.ok) throw new Error(`Assistant request failed (${res.status})`)
  return res.json()
}
