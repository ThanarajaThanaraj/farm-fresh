import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import api from '../api/axios'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'

export default function CategoryPage() {
  const { id } = useParams()
  const [category, setCategory] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const { data } = await api.get(`/categories/${id}/products`)
        setCategory(data.category)
        setProducts(data.products)
      } catch (err) {
        setError('Could not load this category.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  return (
    <div>
      <Header />
      <div className="page-container px-4 py-3 flex items-center gap-2">
        <Link to="/" className="text-forest-700">
          <ChevronLeft size={20} />
        </Link>
        <h1 className="font-display text-xl text-forest-800">{category?.category_name || 'Category'}</h1>
      </div>

      {loading && <Loader label="Loading products..." />}
      {error && <p className="px-4 py-6 text-sm text-clay">{error}</p>}

      {!loading && !error && (
        <div className="page-container grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 px-4 pb-4">
          {products.length === 0 && (
            <p className="col-span-full text-sm text-forest-500 py-8 text-center">No products in this category yet.</p>
          )}
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
      <Footer />
    </div>
  )
}
