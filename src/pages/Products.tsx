export default function Products() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Products</h1>

      <input
        type="search"
        placeholder="Search products (system, public, and your own)…"
        className="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm"
      />

      <p className="text-sm text-neutral-400">
        No results yet — wire this up to GET /api/products?q=. Falls back to a
        live USDA FoodData Central lookup when nothing matches locally.
      </p>

      <button type="button" className="text-sm border border-neutral-300 rounded-md px-3 py-1.5 hover:bg-neutral-50">
        + Add product manually
      </button>
    </div>
  )
}
