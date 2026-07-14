const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function WeekTemplate() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Week Template</h1>

      <div className="grid grid-cols-7 gap-2">
        {DAYS.map((day) => (
          <div key={day} className="border border-neutral-200 rounded-lg p-2 min-h-32">
            <h3 className="text-xs font-medium text-neutral-500">{day}</h3>
            <p className="text-xs text-neutral-400 mt-2">No slots</p>
          </div>
        ))}
      </div>

      <p className="text-sm text-neutral-400">
        Wire this up to GET /api/week-templates/current, with per-day slots
        (breakfast/lunch/dinner) each pointing at a meal.
      </p>
    </div>
  )
}
