import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, Trash2, ChevronLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Loader from '../components/Loader'

const DELIVERY_CHARGE = 30

export default function Cart() {
  const { items, loading, updateQuantity, removeItem } = useCart()
  const navigate = useNavigate()

  const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const grandTotal = items.length ? totalAmount + DELIVERY_CHARGE : 0

  return (
    <div>
      <Header />
      <div className="page-container px-4 py-3 flex items-center gap-2">
        <button onClick={() => navigate(-1)} className="text-forest-700">
          <ChevronLeft size={20} />
        </button>
        <h1 className="font-display text-xl text-forest-800">My Cart</h1>
      </div>

      {loading && <Loader label="Loading your cart..." />}

      {!loading && items.length === 0 && (
        <div className="flex flex-col items-center py-16 px-6 text-center gap-3">
          <p className="text-forest-600 text-sm">Your cart is empty.</p>
          <Link to="/" className="btn-primary px-6">Continue Shopping</Link>
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="page-container px-4 lg:grid lg:grid-cols-3 lg:gap-6 lg:items-start">
          <div className="flex flex-col gap-3 lg:col-span-2">
            {items.map((item) => (
              <div key={item.id} className="card flex gap-3 p-3">
                <img src={item.product_image} alt={item.product_name} className="w-16 h-16 rounded-soft object-cover" />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{item.product_name}</p>
                    <p className="text-xs text-forest-500">₹{item.price} / {item.unit}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 bg-forest-50 rounded-soft px-2 py-1">
                      <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}>
                        <Minus size={14} />
                      </button>
                      <span className="text-xs w-5 text-center font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        <Plus size={14} />
                      </button>
                    </div>
                    <p className="text-sm font-bold text-forest-700">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
                <button onClick={() => removeItem(item.id)} className="text-clay self-start" aria-label="Remove">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            <div className="flex gap-3 mt-2 lg:hidden">
              <Link to="/" className="btn-secondary flex-1 text-center">Continue Shopping</Link>
              <button className="btn-primary flex-1">Proceed to Checkout</button>
            </div>
          </div>

          <div className="lg:sticky lg:top-20">
            <div className="card mt-5 lg:mt-0 p-4 text-sm">
              <h2 className="font-display text-base text-forest-800 mb-2">Order Summary</h2>
              <div className="flex justify-between text-forest-600 mb-1">
                <span>Total Items</span>
                <span>{items.reduce((s, i) => s + i.quantity, 0)}</span>
              </div>
              <div className="flex justify-between text-forest-600 mb-1">
                <span>Total Amount</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-forest-600 mb-2">
                <span>Delivery Charge</span>
                <span>₹{DELIVERY_CHARGE.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-forest-800 border-t border-forest-100 pt-2">
                <span>Grand Total</span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="hidden lg:flex gap-3 mt-4">
              <Link to="/" className="btn-secondary flex-1 text-center">Continue Shopping</Link>
              <button className="btn-primary flex-1">Proceed to Checkout</button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  )
}
