// Search and filtering logic, kept separate from the UI.
import { getCategory } from '../data/categories'
import { clubs, getClub } from '../data/clubs'
import { events } from '../data/events'

export function searchClubs(query: string, category: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return clubs.filter((club) => {
    if (category && club.category !== category) return false
    const haystack = [club.name, club.summary, getCategory(club.category)?.name, ...club.keywords, ...club.activities.map((a) => a.title)]
      .join(' ')
      .toLowerCase()
    return words.every((w) => haystack.includes(w))
  })
}

export const todayIso = () => {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function filterEvents(clubId: string, category: string) {
  return events
    .filter((e) => (!clubId || e.clubId === clubId) && (!category || getClub(e.clubId)?.category === category))
    .sort((a, b) => a.date.localeCompare(b.date))
}

export const upcomingEvents = (limit: number) => filterEvents('', '').filter((e) => e.date >= todayIso()).slice(0, limit)

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
