import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../api/axios'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SearchBar from '../components/SearchBar'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'

export default function SearchResults() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const [value, setValue] = useState(q)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const { data } = await api.get('/products/search', { params: { q } })
        setProducts(data)
      } finally {
        setLoading(false)
      }
    }
    if (q) load()
    else setLoading(false)
  }, [q])

  return (
    <div>
      <Header />
      <SearchBar
        value={value}
        onChange={setValue}
        onSubmit={(query) => setParams({ q: query })}
      />
      <h1 className="page-container px-4 text-sm text-forest-500 mb-2">
        {q ? `Results for "${q}"` : 'Type something to search'}
      </h1>

      {loading && <Loader label="Searching..." />}

      {!loading && (
        <div className="page-container grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 px-4 pb-4">
          {products.length === 0 && q && (
            <p className="col-span-full text-sm text-forest-500 py-8 text-center">No products found.</p>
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
