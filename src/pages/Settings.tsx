export default function Settings() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Daily Target</h1>

      <div className="grid grid-cols-2 gap-4 max-w-sm">
        {(['Calories', 'Protein (g)', 'Carbs (g)', 'Fat (g)'] as const).map((label) => (
          <label key={label} className="text-sm text-neutral-600">
            {label}
            <input
              type="number"
              className="mt-1 w-full border border-neutral-300 rounded-md px-2 py-1"
            />
          </label>
        ))}
      </div>

      <button type="button" className="text-sm bg-neutral-900 text-white rounded-md px-3 py-1.5 hover:bg-neutral-800">
        Save
      </button>

      <p className="text-sm text-neutral-400">
        Wire this up to GET/PATCH /api/daily-target — single row, edited in place.
      </p>
    </div>
  )
}
