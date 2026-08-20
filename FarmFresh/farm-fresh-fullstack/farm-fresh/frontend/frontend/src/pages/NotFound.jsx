import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="font-display text-3xl text-forest-800">404</h1>
      <p className="text-sm text-forest-500">This page wandered off the farm.</p>
      <Link to="/" className="btn-primary px-6">Back to Home</Link>
    </div>
  )
}
