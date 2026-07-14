function MacroCard({ title, calories, protein, carb, fat }: {
  title: string
  calories: number
  protein: number
  carb: number
  fat: number
}) {
  return (
    <div className="border border-neutral-200 rounded-lg p-4">
      <h3 className="text-sm font-medium text-neutral-500">{title}</h3>
      <p className="text-2xl font-semibold mt-1">{calories} kcal</p>
      <p className="text-sm text-neutral-500 mt-1">
        {protein}g protein · {carb}g carb · {fat}g fat
      </p>
    </div>
  )
}

export default function Today() {
  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Today</h1>
        <input type="date" defaultValue={today} className="border border-neutral-300 rounded-md px-2 py-1 text-sm" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <MacroCard title="Planned" calories={0} protein={0} carb={0} fat={0} />
        <MacroCard title="Confirmed so far" calories={0} protein={0} carb={0} fat={0} />
      </div>

      <div className="space-y-2">
        <h2 className="text-sm font-medium text-neutral-500">Slots</h2>
        <p className="text-sm text-neutral-400">
          No slots loaded yet — wire this up to GET /api/daily-logs/{'{date}'}.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-sm font-medium text-neutral-500">Extras</h2>
        <button type="button" className="text-sm border border-neutral-300 rounded-md px-3 py-1.5 hover:bg-neutral-50">
          + Add extra
        </button>
      </div>
    </div>
  )
}
