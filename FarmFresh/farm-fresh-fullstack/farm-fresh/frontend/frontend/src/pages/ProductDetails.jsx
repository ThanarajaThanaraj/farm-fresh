import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ChevronLeft, Minus, Plus, Truck, Leaf } from 'lucide-react'
import api from '../api/axios'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [activeImage, setActiveImage] = useState(0)
  const [qty, setQty] = useState(1)
  const [loading, setLoading] = useState(true)
  const [adding, setAdding] = useState(false)
  const { addToCart } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setQty(1)
      setActiveImage(0)
      try {
        const [prodRes, relRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get(`/products/${id}/related`),
        ])
        setProduct(prodRes.data)
        setRelated(relRes.data)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const handleAdd = async (buyNow = false) => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    setAdding(true)
    try {
      await addToCart(product.id, qty)
      if (buyNow) navigate('/cart')
    } finally {
      setAdding(false)
    }
  }

  if (loading) return <Loader label="Loading product..." />
  if (!product) return <p className="p-6 text-sm text-clay">Product not found.</p>

  const images = product.images?.length ? product.images : [product.product_image]

  return (
    <div>
      <Header />
      <div className="page-container px-4 py-3 flex items-center gap-2">
        <Link to={-1} onClick={(e) => { e.preventDefault(); navigate(-1) }} className="text-forest-700">
          <ChevronLeft size={20} />
        </Link>
        <span className="text-xs text-forest-500">{product.category_name}</span>
      </div>

      <div className="page-container px-4 md:grid md:grid-cols-2 md:gap-8">
        <div>
          <img src={images[activeImage]} alt={product.product_name} className="w-full h-56 md:h-96 object-cover rounded-soft" />
          {images.length > 1 && (
            <div className="flex gap-2 py-2 overflow-x-auto">
              {images.map((img, idx) => (
                <button key={idx} onClick={() => setActiveImage(idx)}>
                  <img
                    src={img}
                    className={`w-14 h-14 rounded-soft object-cover border-2 ${idx === activeImage ? 'border-forest-600' : 'border-transparent'}`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="py-2">
          <h1 className="font-display text-xl md:text-2xl text-forest-800">{product.product_name}</h1>
          <div className="flex items-baseline gap-2 mt-1">
            <p className="text-2xl font-bold text-forest-700">₹{product.price}</p>
            <p className="text-sm text-forest-400">/ {product.unit}</p>
          </div>
          <p className={`text-xs mt-1 ${product.stock > 0 ? 'text-forest-600' : 'text-clay'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>

          <p className="text-sm text-forest-700 mt-3 leading-relaxed">{product.description}</p>

          <div className="flex flex-col gap-2 mt-4 text-xs text-forest-600">
            <p className="flex items-center gap-2"><Leaf size={14} className="text-forest-500" /> {product.freshness_info || 'Sourced fresh from local village farms.'}</p>
            <p className="flex items-center gap-2"><Truck size={14} className="text-forest-500" /> {product.delivery_info || 'Delivered within 24 hours of order.'}</p>
          </div>

          <div className="flex items-center gap-4 mt-5">
            <span className="text-sm font-semibold text-forest-700">Quantity</span>
            <div className="flex items-center gap-3 bg-forest-50 rounded-soft px-3 py-1.5">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">
                <Minus size={16} />
              </button>
              <span className="w-6 text-center text-sm font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))} aria-label="Increase">
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="flex gap-3 mt-5 max-w-sm">
            <button onClick={() => handleAdd(false)} disabled={adding || product.stock <= 0} className="btn-secondary flex-1">
              Add to Cart
            </button>
            <button onClick={() => handleAdd(true)} disabled={adding || product.stock <= 0} className="btn-primary flex-1">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-6">
          <h2 className="font-display text-lg px-4 mb-2 text-forest-800 page-container">Related Products</h2>
          <div className="page-container grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 px-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  )
}
