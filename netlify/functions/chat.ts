// Server endpoint for a real model (xAI Grok). Inactive until the environment variables are set.
// The API key lives only here, on the server. It is never sent to the browser.
import { clubs } from '../../src/data/clubs'
import { events } from '../../src/data/events'

declare const process: { env: Record<string, string | undefined> }

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

export default async (req: Request) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)
  const key = process.env.XAI_API_KEY
  const model = process.env.XAI_MODEL
  if (!key || !model) return json({ error: 'The AI service is not configured.' }, 503)

  let messages: { role: 'user' | 'assistant'; content: string }[]
  try {
    const body = await req.json()
    messages = body.messages.slice(-10).map((m: { role: string; text: unknown }) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.text).slice(0, 1000),
    }))
  } catch {
    return json({ error: 'Invalid request' }, 400)
  }

  const system = [
    'You are the XJTLU Club Assistant on an independent student demo site. Reply in English, briefly.',
    'Use only the data below. All of it is fictional demonstration content. If something is not in it, say so.',
    'Answer with JSON: {"text": string, "clubIds": string[]} where clubIds are ids of clubs you mention.',
    JSON.stringify({ clubs, events }),
  ].join('\n')

  const res = await fetch('https://api.x.ai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages: [{ role: 'system', content: system }, ...messages] }),
  })
  if (!res.ok) {
    // Keys and account ids are masked before anything is shown
    const detail = (await res.text())
      .replace(/xai-[\w*.-]+/g, '[key]')
      .replace(/[0-9a-f]{8}-[0-9a-f-]{27}/gi, '[id]')
      .slice(0, 300)
    console.error('xAI error', res.status, detail)
    return json({ error: 'The AI service returned an error.', upstreamStatus: res.status, detail }, 502)
  }

  const content: string = (await res.json()).choices?.[0]?.message?.content ?? ''
  if (!content) return json({ error: 'Empty response from the AI service.' }, 502)
  try {
    const parsed = JSON.parse(content.replace(/^```(?:json)?\s*|\s*```$/g, ''))
    const ids = Array.isArray(parsed.clubIds) ? parsed.clubIds : []
    return json({ text: String(parsed.text), clubIds: ids.filter((id: string) => clubs.some((c) => c.id === id)) })
  } catch {
    return json({ text: content, clubIds: [] })
  }
}

// At most 10 requests per minute from one visitor
export const config = { path: '/api/chat', rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] } }
