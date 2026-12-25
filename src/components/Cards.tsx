import { ArrowRight, ChevronDown, Clock, MapPin } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { getCategory } from '../data/categories'
import { getClub } from '../data/clubs'
import { formatDate, todayIso } from '../services/search'
import type { Category, Club, ClubEvent } from '../types'

export function Photo({ src, alt = '', className = '' }: { src: string; alt?: string; className?: string }) {
  return (
    <div className={`overflow-hidden bg-line ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
    </div>
  )
}

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children: ReactNode }) {
  return (
    <header className="wrap pt-12 pb-8 sm:pt-20">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="title-xl mt-3">{title}</h1>
      <p className="lead mt-4 max-w-2xl">{children}</p>
    </header>
  )
}

export function ClubCard({ club }: { club: Club }) {
  return (
    <Link to={`/clubs/${club.id}`} className="card group flex flex-col transition-colors hover:border-ink">
      <Photo src={club.image} className="aspect-[4/3]" />
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow">{getCategory(club.category)?.name}</p>
        <h3 className="mt-2 text-xl font-bold">{club.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{club.summary}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold group-hover:text-accent-deep">View Club <ArrowRight size={16} /></span>
      </div>
    </Link>
  )
}

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link to={`/clubs?category=${category.id}`} className="card group flex flex-col transition-colors hover:border-ink">
      <Photo src={category.image} className="aspect-[4/3]" />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-bold">{category.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{category.description}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold group-hover:text-accent-deep">Explore <ArrowRight size={16} /></span>
      </div>
    </Link>
  )
}

export function EventCard({ event }: { event: ClubEvent }) {
  const [open, setOpen] = useState(false)
  const club = getClub(event.clubId)!
  return (
    <article className="card flex flex-col">
      <Photo src={event.image} className="aspect-[16/9]" />
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow">{getCategory(club.category)?.name}{event.date < todayIso() && ' · Past event'}</p>
        <p className="mt-3 text-sm font-semibold text-accent-deep">{formatDate(event.date)}</p>
        <h3 className="mt-1 text-xl font-bold">{event.name}</h3>
        <Link to={`/clubs/${club.id}`} className="mt-1 w-fit text-sm underline decoration-line underline-offset-4 hover:decoration-ink">{club.name}</Link>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted"><Clock size={15} className="shrink-0" />{event.start}–{event.end}</p>
        <p className="mt-1 flex items-start gap-2 text-sm text-muted"><MapPin size={15} className="mt-0.5 shrink-0" />{event.location}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed">{event.summary}</p>
        {open && <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-muted">{event.details} <strong>Demonstration content.</strong></p>}
        <button className="btn-light mt-5" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? 'Hide Details' : 'View Details'} <ChevronDown size={16} className={open ? 'rotate-180' : ''} />
        </button>
      </div>
    </article>
  )
}
