import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { ClubCard, PageHeader } from '../components/Cards'
import { categories } from '../data/categories'
import { searchClubs } from '../services/search'

export default function Explore() {
  // Search and filter live in the URL, so they survive reload and the Back button.
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const category = params.get('category') ?? ''
  const results = searchClubs(query, category)

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  return (
    <>
      <PageHeader eyebrow="Directory" title="Explore Clubs">Search by name, interest or activity, then open a profile for schedules, fees and how to join.</PageHeader>
      <div className="wrap">
        <label className="relative block">
          <span className="sr-only">Search clubs</span>
          <Search size={18} className="absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
          <input type="search" className="field pl-11" placeholder="Try “camera”, “language” or “robot”" value={query} onChange={(e) => update('q', e.target.value)} />
        </label>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button className="chip" aria-pressed={!category} onClick={() => update('category', '')}>All</button>
          {categories.map((c) => (
            <button key={c.id} className="chip" aria-pressed={category === c.id} onClick={() => update('category', c.id)}>{c.name}</button>
          ))}
        </div>
        <div className="mt-6 mb-5 flex items-center justify-between gap-3 border-b border-line pb-3 text-sm">
          <p aria-live="polite" data-testid="count">{results.length} {results.length === 1 ? 'club' : 'clubs'} found</p>
          {(query || category) && <button className="cursor-pointer font-semibold underline underline-offset-4" onClick={() => setParams({}, { replace: true })}>Reset filters</button>}
        </div>
        {results.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{results.map((c) => <ClubCard key={c.id} club={c} />)}</div>
        ) : (
          <div className="card p-10 text-center">
            <p className="font-display text-xl font-bold">No clubs match your search.</p>
            <button className="btn-dark mt-5" onClick={() => setParams({}, { replace: true })}>Show all clubs</button>
          </div>
        )}
      </div>
    </>
  )
}
