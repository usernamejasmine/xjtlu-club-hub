import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader, Photo } from '../components/Cards'
import { categories } from '../data/categories'
import { searchClubs } from '../services/search'

export default function Categories() {
  return (
    <>
      <PageHeader eyebrow="Five directions" title="Categories">Start with what you enjoy. Each category opens the directory with its filter already applied.</PageHeader>
      <div className="wrap space-y-5">
        {categories.map((c, i) => (
          <Link key={c.id} to={`/clubs?category=${c.id}`} className="card group grid transition-colors hover:border-ink md:grid-cols-2">
            <Photo src={c.image} className={`aspect-[16/9] md:aspect-auto md:h-72 ${i % 2 ? 'md:order-2' : ''}`} />
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="eyebrow">0{i + 1} · {searchClubs('', c.id).map((x) => x.name).join(', ')}</p>
              <h2 className="title-lg mt-3">{c.name}</h2>
              <p className="lead mt-3">{c.description}</p>
              <span className="btn-light mt-6 w-fit group-hover:border-ink">Explore <ArrowRight size={16} /></span>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
