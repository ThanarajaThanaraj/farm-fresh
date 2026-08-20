import { Link } from 'react-router-dom'
import { LogOut, MapPin, Package, ShoppingBasket, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function CustomerDashboard() {
  const { customer, logout } = useAuth()

  return (
    <div>
      <Header />
      <div className="page-container px-4 py-6 max-w-2xl">
        <div className="card p-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-forest-100 flex items-center justify-center text-forest-700">
              <User size={22} />
            </div>
            <div>
              <p className="font-display text-lg text-forest-800">{customer?.full_name}</p>
              <p className="text-xs text-forest-500">{customer?.customer_id}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs text-forest-600">
            <p><span className="font-semibold">Mobile:</span> {customer?.mobile_number}</p>
            <p><span className="font-semibold">Email:</span> {customer?.email}</p>
            <p className="flex items-center gap-1 col-span-2">
              <MapPin size={13} /> {customer?.village}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Link to="/" className="card p-4 flex flex-col items-center gap-2 text-forest-700">
            <ShoppingBasket size={22} />
            <span className="text-sm font-semibold">Shop Products</span>
          </Link>
          <Link to="/cart" className="card p-4 flex flex-col items-center gap-2 text-forest-700">
            <Package size={22} />
            <span className="text-sm font-semibold">My Cart</span>
          </Link>
        </div>

        <button
          onClick={logout}
          className="btn-secondary w-full mt-6 flex items-center justify-center gap-2"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
      <Footer />
    </div>
  )
}
