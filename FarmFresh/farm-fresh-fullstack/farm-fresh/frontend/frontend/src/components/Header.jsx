import { Link } from 'react-router-dom'
import { ShoppingBasket, Sprout, User } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Header() {
  const { totalItems } = useCart()
  const { isAuthenticated } = useAuth()

  return (
    <header className="sticky top-0 z-20 bg-forest-700 text-cream">
      <div className="page-container px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Sprout size={22} className="text-harvest-300" />
          <span className="font-display font-semibold text-lg tracking-tight">Farm Fresh</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to={isAuthenticated ? '/customer/dashboard' : '/login'} aria-label="Account">
            <User size={22} />
          </Link>
          <Link to="/cart" className="relative" aria-label="Cart">
            <ShoppingBasket size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-harvest-400 text-forest-900 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
