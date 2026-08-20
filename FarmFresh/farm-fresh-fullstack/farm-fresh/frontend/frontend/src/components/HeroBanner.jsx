export default function HeroBanner() {
  return (
    <div className="px-4 mb-2">
      <div className="page-container rounded-soft bg-forest-700 text-cream px-5 py-6 md:px-10 md:py-10 relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-forest-600/60" />
        <div className="absolute right-8 -top-8 w-16 h-16 rounded-full bg-harvest-400/30" />
        <p className="relative text-xs uppercase tracking-widest text-harvest-300 font-semibold mb-1">
          Straight from the village
        </p>
        <h1 className="relative font-display text-2xl md:text-4xl leading-snug mb-2 md:max-w-xl">
          Farm-fresh milk, meat &amp; fish, delivered today
        </h1>
        <p className="relative text-sm md:text-base text-forest-100 md:max-w-md">
          No middlemen. Just honest produce from farmers you can trust.
        </p>
      </div>
    </div>
  )
}
