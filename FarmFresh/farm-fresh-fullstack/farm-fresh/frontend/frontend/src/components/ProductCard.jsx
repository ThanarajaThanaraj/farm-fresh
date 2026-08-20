import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    await addToCart(product.id, 1)
  }

  return (
    <Link to={`/product/${product.id}`} className="card overflow-hidden flex flex-col">
      <img
        src={product.product_image}
        alt={product.product_name}
        className="w-full h-28 object-cover bg-forest-50"
        loading="lazy"
      />
      <div className="p-2.5 flex flex-col gap-1 flex-1">
        <p className="text-xs font-semibold text-charcoal line-clamp-1">{product.product_name}</p>
        <p className="text-[11px] text-forest-500 line-clamp-1">{product.description}</p>
        <div className="mt-auto flex items-center justify-between pt-1">
          <div>
            <p className="text-sm font-bold text-forest-700">₹{product.price}</p>
            <p className="text-[10px] text-forest-400">/ {product.unit}</p>
          </div>
          <button
            onClick={handleAdd}
            disabled={product.stock <= 0}
            className="bg-harvest-400 disabled:bg-forest-100 disabled:text-forest-300 text-forest-900 rounded-full w-7 h-7 flex items-center justify-center active:scale-90 transition-transform"
            aria-label="Add to cart"
          >
            <Plus size={20} />
          </button>
        </div>
        {product.stock <= 0 && <p className="text-[10px] text-clay">Out of stock</p>}
      </div>
    </Link>
  )
}
