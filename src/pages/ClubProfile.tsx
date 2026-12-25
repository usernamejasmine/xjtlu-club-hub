import { ArrowRight, MapPin, Users } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { useParams } from 'react-router-dom'
import { ClubCard, EventCard, Photo } from '../components/Cards'
import DemoQR from '../components/DemoQR'
import { getCategory } from '../data/categories'
import { clubs, getClub } from '../data/clubs'
import { filterEvents } from '../services/search'
import NotFound from './NotFound'

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="wrap grid scroll-mt-20 gap-6 border-t border-line py-12 lg:grid-cols-[16rem_1fr]">
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="card divide-y divide-line">
      {items.map(([term, value]) => (
        <div key={term} className="grid gap-1 p-4 sm:grid-cols-[13rem_1fr]">
          <dt className="eyebrow pt-0.5">{term}</dt>
          <dd className="text-sm leading-relaxed">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

const List = ({ items }: { items: string[] }) => <ul className="list-disc space-y-1 pl-4">{items.map((x) => <li key={x}>{x}</li>)}</ul>

export default function ClubProfile() {
  const { id = '' } = useParams()
  const club = getClub(id)
  useEffect(() => {
    if (club) document.title = `${club.name} · XJTLU Student Club Hub`
  }, [club])
  if (!club) return <NotFound />

  const events = filterEvents(club.id, '')
  const related = [...clubs.filter((c) => c.id !== club.id)]
    .sort((a, b) => b.keywords.filter((k) => club.keywords.includes(k)).length - a.keywords.filter((k) => club.keywords.includes(k)).length)
    .slice(0, 3)
  const req = club.membershipRequirements
  const anchors = [['about', 'About'], ['membership', 'Membership'], ['schedule', 'Schedule'], ['events', 'Events'], ['wechat', 'WeChat']]

  return (
    <article key={club.id}>
      <header className="wrap pt-8 pb-10">
        <Photo src={club.image} alt={`${club.name} cover illustration`} className="aspect-[4/3] sm:aspect-[21/9]" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_18rem]">
          <div>
            <p className="eyebrow">{getCategory(club.category)?.name}</p>
            <h1 className="title-xl mt-3">{club.name}</h1>
            <p className="lead mt-4 max-w-2xl">{club.summary}</p>
            <p className="mt-4 max-w-2xl leading-relaxed">{club.description}</p>
          </div>
          <aside className="card h-fit p-5">
            <p className="flex items-center gap-2 text-sm"><Users size={16} /><strong>{club.memberCount}</strong> members (demo figure)</p>
            <p className="mt-3 text-sm">Led by <strong>{club.leader.name}</strong>, {club.leader.role}</p>
            <p className="mt-3 text-sm">{club.membershipFee.membership}</p>
            <button className="btn-dark mt-5 w-full" onClick={() => scrollTo('join')}>Join This Club <ArrowRight size={16} /></button>
          </aside>
        </div>
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
          {anchors.map(([a, label]) => <button key={a} className="chip" onClick={() => scrollTo(a)}>{label}</button>)}
        </nav>
      </header>

      <Section id="about" title="About the Club">
        <Facts items={[['Why we exist', club.about.purpose], ['What members do', club.about.members], ['Shared interests', club.about.interests], ['What we offer', club.about.offer]]} />
      </Section>

      <Section id="activities" title="Activities">
        <div className="grid gap-4 sm:grid-cols-2">
          {club.activities.map((a) => (
            <div key={a.title} className="card p-5">
              <p className="eyebrow">{a.type}</p>
              <h3 className="mt-2 font-bold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted">{a.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="membership" title="Membership Information">
        <Facts items={[
          ['Who can join', req.whoCanJoin],
          ['Membership requirements', <List items={req.requirements} />],
          ['Participation rules', <List items={club.participationRules} />],
          ['Attendance requirements', req.attendance],
          ['Beginners', req.beginner],
          ['Membership fee', <strong>{club.membershipFee.membership}</strong>],
          ['Additional costs', club.membershipFee.additional],
          ['Is participation free?', club.membershipFee.isFree ? 'Yes, membership is free. See additional costs for optional or shared expenses.' : 'No. See the fee and additional costs above.'],
        ]} />
      </Section>

      <Section id="schedule" title="Meeting Schedule">
        <ol className="card divide-y divide-line">
          {[...club.schedule].sort((a, b) => days.indexOf(a.day) - days.indexOf(b.day)).map((s) => (
            <li key={s.day + s.start} className="grid gap-1 p-4 sm:grid-cols-[9rem_9rem_1fr] sm:items-center">
              <span className="font-display font-bold">{s.day}</span>
              <span className="text-sm font-semibold text-accent-deep tabular-nums">{s.start}–{s.end}</span>
              <span className="text-sm">{s.activity}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted">Demonstration schedule.</p>
      </Section>

      <Section id="location" title="Location">
        <div className="card p-5">
          <h3 className="flex items-center gap-2 font-bold"><MapPin size={18} className="shrink-0 text-accent" />{club.location.venue}</h3>
          <p className="mt-2 text-sm leading-relaxed">{club.location.description}</p>
          <p className="mt-2 text-sm text-muted">{club.location.address}</p>
        </div>
      </Section>

      <Section id="leadership" title="Club Leadership">
        <div className="card flex gap-4 p-5">
          <span aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-full bg-accent/15 font-display font-bold text-accent-deep">
            {club.leader.name.split(' ').map((w) => w[0]).join('')}
          </span>
          <div>
            <h3 className="font-bold">{club.leader.name}</h3>
            <p className="eyebrow mt-1">{club.leader.role}</p>
            <p className="mt-2 text-sm leading-relaxed">{club.leader.bio}</p>
          </div>
        </div>
      </Section>

      <Section id="events" title="Events">
        {events.length ? (
          <div className="grid items-start gap-5 sm:grid-cols-2">{events.map((e) => <EventCard key={e.id} event={e} />)}</div>
        ) : <p className="text-muted">No demo events yet.</p>}
      </Section>

      <Section id="wechat" title="WeChat Community">
        <div className="grid gap-4">
          <div className="card flex flex-col gap-5 p-5 sm:flex-row">
            <DemoQR seed={`group-${club.id}`} label={`Demo group QR artwork for ${club.name}`} />
            <div>
              <p className="eyebrow">Club WeChat Group</p>
              <h3 className="mt-2 font-bold">{club.wechatGroup.name}</h3>
              <p className="mt-2 text-sm leading-relaxed">Join our WeChat community to connect with members, ask questions and receive club updates.</p>
              <p className="mt-2 text-sm text-muted">{club.wechatGroup.purpose}</p>
              <p className="mt-2 text-sm text-muted">{club.wechatGroup.instructions}</p>
            </div>
          </div>
          <div className="card flex flex-col gap-5 p-5 sm:flex-row">
            <DemoQR seed={`leader-${club.id}`} label={`Demo contact QR artwork for ${club.leader.name}`} />
            <div className="min-w-0">
              <p className="eyebrow">{club.leader.role} contact</p>
              <h3 className="mt-2 font-bold">{club.leader.name}</h3>
              <p className="mt-2 text-sm">Demo WeChat ID: <code className="break-all">{club.founderContact.wechatId}</code></p>
              <p className="mt-2 text-sm text-muted">{club.founderContact.note} You can put questions directly to the club leader.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="join" title="How to Join">
        <ol className="space-y-3">
          {club.joinSteps.map((step, i) => (
            <li key={step} className="card flex gap-4 p-4">
              <span className="font-display font-extrabold text-accent">{i + 1}</span>
              <span className="text-sm leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
        <button className="btn-dark mt-5" onClick={() => scrollTo('wechat')}>Go to WeChat contacts</button>
        <p className="mt-3 text-sm text-muted">This is a demonstration: no application or message is actually sent.</p>
      </Section>

      <Section id="related" title="Related Clubs">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{related.map((c) => <ClubCard key={c.id} club={c} />)}</div>
      </Section>
    </article>
  )
}
