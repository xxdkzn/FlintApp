interface Props {
  activity: { date: string; xp: number; lessons: number }[]
}

export default function ActivityCalendar({ activity }: Props) {
  const maxXp = Math.max(...activity.map(a => a.xp), 1)

  const getColor = (xp: number) => {
    if (xp === 0)              return 'bg-white/5'
    const intensity = xp / maxXp
    if (intensity < 0.25)      return 'bg-brand-violet/30'
    if (intensity < 0.5)       return 'bg-brand-violet/50'
    if (intensity < 0.75)      return 'bg-brand-violet/70'
    return 'bg-brand-violet'
  }

  const weeks: typeof activity[] = []
  for (let i = 0; i < activity.length; i += 7) {
    weeks.push(activity.slice(i, i + 7))
  }

  const dayLabels = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
  }

  return (
    <div>
      {/* Метки дней */}
      <div className="flex gap-1 mb-1 ml-0">
        {dayLabels.map(d => (
          <div key={d} className="w-7 text-center text-white/20 text-xs">{d}</div>
        ))}
      </div>

      {/* Сетка недель */}
      <div className="flex gap-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day, di) => (
              <div
                key={di}
                title={`${formatDate(day.date)}: ${day.xp} XP, ${day.lessons} уроков`}
                className={`w-7 h-7 rounded-md transition-all cursor-default hover:scale-110 ${getColor(day.xp)}`}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Легенда */}
      <div className="flex items-center gap-2 mt-3">
        <span className="text-white/30 text-xs">Меньше</span>
        {['bg-white/5', 'bg-brand-violet/30', 'bg-brand-violet/50', 'bg-brand-violet/70', 'bg-brand-violet'].map(c => (
          <div key={c} className={`w-4 h-4 rounded-sm ${c}`} />
        ))}
        <span className="text-white/30 text-xs">Больше</span>
      </div>
    </div>
  )
}