import { useUserStore } from '../../store/userStore'

export default function StreakWidget() {
  const { profile } = useUserStore()
  const streak = profile?.streak_current ?? 0

  const days  = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
  const today = new Date().getDay()
  // getDay() возвращает 0=вс, приводим к 0=пн
  const todayIdx = today === 0 ? 6 : today - 1

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-white/40 text-xs uppercase tracking-wider">Стрик</p>
        <div className="flex items-center gap-1.5">
          <span className="text-lg">🔥</span>
          <span className="text-xl font-bold text-brand-amber">{streak}</span>
          <span className="text-white/30 text-sm">дней</span>
        </div>
      </div>

      {/* Дни недели */}
      <div className="flex gap-1.5">
        {days.map((day, i) => {
          const filled = i <= todayIdx && streak > (todayIdx - i)
          return (
            <div key={day} className="flex-1 flex flex-col items-center gap-1">
              <div className={`w-full aspect-square rounded-lg flex items-center justify-center text-xs transition-all ${
                i === todayIdx
                  ? 'bg-brand-amber text-white font-bold'
                  : filled
                  ? 'bg-brand-amber/30 text-brand-amber/70'
                  : 'bg-white/5 text-white/20'
              }`}>
                {filled || i === todayIdx ? '🔥' : '·'}
              </div>
              <span className="text-white/30 text-xs">{day}</span>
            </div>
          )
        })}
      </div>

      {streak === 0 && (
        <p className="text-white/30 text-xs text-center mt-3">
          Пройди первый урок — начни стрик!
        </p>
      )}
      {streak >= 7 && (
        <p className="text-brand-amber/70 text-xs text-center mt-3">
          🏆 Недельный стрик — так держать!
        </p>
      )}
    </div>
  )
}