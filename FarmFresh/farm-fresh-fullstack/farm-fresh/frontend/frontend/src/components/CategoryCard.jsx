import { Link } from 'react-router-dom'

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/category/${category.id}`}
      className="card flex flex-col items-center gap-2 p-3 text-center shrink-0 w-24"
    >
      <img
        src={category.category_image}
        alt={category.category_name}
        className="w-14 h-14 rounded-full object-cover bg-forest-50"
        loading="lazy"
      />
      <div>
        <p className="text-xs font-semibold text-charcoal leading-tight">{category.category_name}</p>
        <p className="text-[10px] text-forest-500">{category.product_count ?? 0} items</p>
      </div>
    </Link>
  )
}
