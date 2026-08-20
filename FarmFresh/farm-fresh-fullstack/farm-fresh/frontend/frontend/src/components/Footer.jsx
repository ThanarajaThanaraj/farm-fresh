export default function Footer() {
  return (
    <footer className="bg-forest-800 text-forest-100 px-4 py-6 mt-6 text-center text-xs">
      <div className="page-container">
      <p className="font-display text-base text-cream mb-1">Farm Fresh</p>
      <p className="mb-3">Village-sourced dairy, meat, fish &amp; eggs — delivered fresh.</p>
      <p className="text-forest-300">© {new Date().getFullYear()} Farm Fresh. All rights reserved.</p>
      </div>
    </footer>
  )
}
