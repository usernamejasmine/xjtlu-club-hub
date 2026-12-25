import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Assistant from './pages/Assistant'
import Categories from './pages/Categories'
import ClubProfile from './pages/ClubProfile'
import Events from './pages/Events'
import Explore from './pages/Explore'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/clubs" element={<Explore />} />
        <Route path="/clubs/:id" element={<ClubProfile />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/events" element={<Events />} />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
