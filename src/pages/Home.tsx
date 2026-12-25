import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CategoryCard, ClubCard, EventCard, Photo } from '../components/Cards'
import { categories } from '../data/categories'
import { clubs, getClub } from '../data/clubs'
import { upcomingEvents } from '../services/search'

const featured = ['photography', 'robotics', 'culture'].map((id) => getClub(id)!)

function Heading({ eyebrow, title, to, link }: { eyebrow: string; title: string; to: string; link: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-t border-ink pt-5">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="title-lg mt-2">{title}</h2>
      </div>
      <Link to={to} className="inline-flex items-center gap-2 text-sm font-semibold hover:text-accent-deep">{link} <ArrowRight size={16} /></Link>
    </div>
  )
}

export default function Home() {
  const soon = upcomingEvents(3)
  return (
    <>
      <section className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div>
          <p className="eyebrow">Student life · Suzhou</p>
          <h1 className="title-xl mt-4 lg:text-7xl">Find Your People. <span className="accent-serif block">Discover Your Community.</span></h1>
          <p className="lead mt-6 max-w-md">Explore student clubs, discover new interests, and become part of the XJTLU community.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/clubs" className="btn-dark">Explore Clubs <ArrowRight size={16} /></Link>
            <Link to="/assistant" className="btn-light"><Sparkles size={16} className="text-accent" /> Ask AI Assistant</Link>
          </div>
          <p className="mt-8 text-sm text-muted">{clubs.length} demo clubs across {categories.length} interests</p>
        </div>
        <div className="grid aspect-square grid-cols-5 grid-rows-2 gap-3">
          <Photo src="/images/culture.svg" alt="Illustration of students gathered around a table" className="col-span-3 row-span-2" />
          <Photo src="/images/music-2.svg" className="col-span-2" />
          <Photo src="/images/swimming.svg" className="col-span-2" />
        </div>
      </section>

      <section className="wrap mt-8">
        <Heading eyebrow="Featured" title="Featured Clubs" to="/clubs" link="All clubs" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{featured.map((c) => <ClubCard key={c.id} club={c} />)}</div>
      </section>

      <section className="wrap mt-20">
        <Heading eyebrow="Categories" title="Explore by Interests" to="/categories" link="All categories" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{categories.map((c) => <CategoryCard key={c.id} category={c} />)}</div>
      </section>

      <section className="wrap mt-20">
        <div className="rounded-sm border border-accent/30 bg-accent/10 p-7 sm:p-12">
          <Sparkles className="text-accent-deep" />
          <h2 className="title-lg mt-4 max-w-xl">Not sure which club is right for you?</h2>
          <p className="lead mt-4 max-w-xl">Tell us about your interests and let our AI Club Assistant help you discover communities that match your preferences.</p>
          <Link to="/assistant" className="btn-dark mt-7">Ask Our Assistant <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="wrap mt-20">
        <Heading eyebrow="Demonstration calendar" title="Upcoming Events" to="/events" link="All events" />
        {soon.length ? (
          <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">{soon.map((e) => <EventCard key={e.id} event={e} />)}</div>
        ) : (
          <p className="text-muted">No upcoming demo events. See the Events page for past ones.</p>
        )}
      </section>
    </>
  )
}
