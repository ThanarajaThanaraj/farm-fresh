import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SearchBar from '../components/SearchBar'
import HeroBanner from '../components/HeroBanner'
import CategoryCard from '../components/CategoryCard'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'

export default function Home() {
  const [categories, setCategories] = useState([])
  const [featured, setFeatured] = useState([])
  const [popular, setPopular] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const [catRes, featRes, popRes] = await Promise.all([
          api.get('/categories'),
          api.get('/products/featured'),
          api.get('/products/popular'),
        ])
        setCategories(catRes.data)
        setFeatured(featRes.data)
        setPopular(popRes.data)
      } catch (err) {
        setError('Could not load the storefront. Is the backend running?')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleSearch = (query) => {
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <div>
      <Header />
      <SearchBar value={search} onChange={setSearch} onSubmit={handleSearch} />
      <HeroBanner />

      {loading && <Loader label="Fetching fresh produce..." />}
      {error && <p className="px-4 py-6 text-sm text-clay">{error}</p>}

      {!loading && !error && (
        <>
          <section className="mt-2">
            <h2 className="font-display text-lg md:text-xl px-4 mb-2 text-forest-800 page-container">Shop by Category</h2>
            <div className="page-container flex gap-3 overflow-x-auto px-4 pb-2">
              {categories.map((c) => (
                <CategoryCard key={c.id} category={c} />
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h2 className="font-display text-lg md:text-xl px-4 mb-2 text-forest-800 page-container">Featured Products</h2>
            <div className="page-container grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 px-4">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h2 className="font-display text-lg md:text-xl px-4 mb-2 text-forest-800 page-container">Popular Products</h2>
            <div className="page-container grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 px-4">
              {popular.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        </>
      )}

      <Footer />
    </div>
  )
}
