export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-forest-600">
      <div className="w-8 h-8 border-4 border-forest-100 border-t-forest-600 rounded-full animate-spin" />
      <p className="text-sm">{label}</p>
    </div>
  )
}
