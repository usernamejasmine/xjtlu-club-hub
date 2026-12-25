import { useSearchParams } from 'react-router-dom'
import { EventCard, PageHeader } from '../components/Cards'
import { categories } from '../data/categories'
import { clubs } from '../data/clubs'
import { filterEvents, todayIso } from '../services/search'

export default function Events() {
  const [params, setParams] = useSearchParams()
  const club = params.get('club') ?? ''
  const category = params.get('category') ?? ''
  const all = filterEvents(club, category)
  // Upcoming first, past events at the end
  const list = [...all.filter((e) => e.date >= todayIso()), ...all.filter((e) => e.date < todayIso())]

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  return (
    <>
      <PageHeader eyebrow="Demonstration content" title="Events">Everything the five demo clubs are planning, in one place. All events are fictional.</PageHeader>
      <div className="wrap">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="eyebrow">Club
            <select className="field mt-2 font-normal tracking-normal text-ink normal-case" value={club} onChange={(e) => update('club', e.target.value)}>
              <option value="">All clubs</option>
              {clubs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label className="eyebrow">Category
            <select className="field mt-2 font-normal tracking-normal text-ink normal-case" value={category} onChange={(e) => update('category', e.target.value)}>
              <option value="">All categories</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-6 mb-5 flex justify-between gap-3 border-b border-line pb-3 text-sm">
          <p aria-live="polite" data-testid="count">{list.length} {list.length === 1 ? 'event' : 'events'}</p>
          {(club || category) && <button className="cursor-pointer font-semibold underline underline-offset-4" onClick={() => setParams({}, { replace: true })}>Reset filters</button>}
        </div>
        {list.length ? (
          <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((e) => <EventCard key={e.id} event={e} />)}</div>
        ) : <p className="card p-8 text-center text-muted">No events match both filters.</p>}
      </div>
    </>
  )
}
