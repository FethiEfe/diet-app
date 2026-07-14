export default function Meals() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Meals</h1>
        <button type="button" className="text-sm bg-neutral-900 text-white rounded-md px-3 py-1.5 hover:bg-neutral-800">
          + New meal
        </button>
      </div>

      <p className="text-sm text-neutral-400">
        No meals yet — wire this up to GET /api/meals. A meal is a named list of
        products (meal_ingredients) with live macro summing.
      </p>
    </div>
  )
}
