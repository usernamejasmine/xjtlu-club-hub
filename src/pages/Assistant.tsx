import { AlertCircle, ArrowRight, RotateCcw, Send, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { getClub } from '../data/clubs'
import { AI_MODE, askAssistant } from '../services/aiService'
import type { ChatMessage } from '../types'

const welcome = "Hi! I'm your XJTLU Club Assistant. Tell me what you enjoy, and I'll help you discover communities that match your interests."
const suggestions = [
  'I enjoy sports. Which clubs can I join?',
  "I'm interested in creative activities.",
  'I want to meet international students.',
  'Help me choose a club based on my interests.',
]

export default function Assistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const area = useRef<HTMLDivElement>(null)

  useEffect(() => {
    area.current?.scrollTo({ top: area.current.scrollHeight, behavior: 'smooth' })
  }, [messages, loading, error])

  async function run(history: ChatMessage[]) {
    setMessages(history)
    setLoading(true)
    setError(false)
    try {
      const reply = await askAssistant(history)
      setMessages([...history, { role: 'assistant', ...reply }])
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  function send(text: string) {
    if (!text.trim() || loading) return
    setInput('')
    void run([...messages, { role: 'user', text: text.trim() }])
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    send(input)
  }

  return (
    <div className="wrap grid gap-8 py-8 lg:grid-cols-[18rem_1fr] lg:py-14">
      <div>
        <p className="eyebrow flex items-center gap-2"><Sparkles size={15} className="text-accent" /> Club matching</p>
        <h1 className="title-lg mt-3">AI Assistant</h1>
        <p className="mt-3 hidden text-sm leading-relaxed text-muted sm:block">Ask about interests, costs, schedules or joining rules, or compare two clubs.</p>
        {AI_MODE === 'demo' && (
          <p className="mt-4 rounded-sm border border-accent/30 bg-accent/10 p-3 text-xs sm:text-sm"><strong>Demo mode.</strong> Answers come from simple keyword rules and the demo club data. No AI model is connected yet.</p>
        )}
      </div>

      <div className="card flex h-[calc(100dvh-17rem)] min-h-[24rem] lg:h-[70dvh] min-w-0 flex-col">
        <div ref={area} className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6" role="log" aria-live="polite">
          <div className="max-w-[90%] rounded-sm bg-accent/10 p-4 text-sm leading-relaxed">{welcome}</div>
          {messages.map((m, i) => (
            <div key={i} data-role={m.role} className={m.role === 'user' ? 'ml-auto w-fit max-w-[85%] rounded-sm bg-ink p-4 text-sm text-white' : 'max-w-[90%]'}>
              <p className={`text-sm leading-relaxed whitespace-pre-line ${m.role === 'assistant' ? 'rounded-sm bg-accent/10 p-4' : ''}`}>{m.text}</p>
              {!!m.clubIds?.length && (
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {m.clubIds.map((id) => getClub(id)).filter((c) => !!c).map((c) => (
                    <li key={c.id}>
                      <Link to={`/clubs/${c.id}`} className="card group flex items-center gap-3 p-2 hover:border-ink">
                        <img src={c.image} alt="" className="size-12 shrink-0 object-cover" />
                        <span className="min-w-0 flex-1 text-sm font-semibold">{c.name}</span>
                        <ArrowRight size={15} className="shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {loading && <p className="w-fit animate-pulse rounded-sm bg-accent/10 p-4 text-sm text-muted" role="status">Thinking…</p>}
          {error && (
            <div role="alert" className="flex flex-wrap items-center gap-3 rounded-sm border border-line p-4 text-sm">
              <AlertCircle size={18} /> The assistant could not respond.
              <button className="btn-light" onClick={() => void run(messages)}><RotateCcw size={15} /> Try again</button>
            </div>
          )}
        </div>
        <div className="border-t border-line p-3 sm:p-4">
          <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
            {suggestions.map((s) => <button key={s} className="chip shrink-0" disabled={loading} onClick={() => send(s)}>{s}</button>)}
          </div>
          <form onSubmit={submit} className="flex gap-2">
            <input className="field" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Tell me what you enjoy…" aria-label="Message" maxLength={1000} />
            <button className="btn-dark" disabled={loading || !input.trim()} aria-label="Send"><Send size={17} /><span className="hidden sm:inline">Send</span></button>
          </form>
        </div>
      </div>
    </div>
  )
}
