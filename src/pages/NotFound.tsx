import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="title-lg mt-3">Page not found</h1>
      <Link to="/clubs" className="btn-dark mt-8">Explore Clubs</Link>
    </div>
  )
}
