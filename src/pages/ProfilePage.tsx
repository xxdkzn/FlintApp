import { useUserStore } from '../store/userStore'

export default function ProfilePage() {
  const { profile } = useUserStore()

  const rows = [
    { label: 'Стиль обучения', value: profile?.learning_style },
    { label: 'Цель',           value: profile?.coding_goal    },
    { label: 'Английский',     value: profile?.english_level  },
    { label: 'Минут в день',   value: `${profile?.daily_minutes} мин` },
    { label: 'Лига',           value: profile?.league         },
    { label: 'Макс. стрик',   value: `${profile?.streak_max ?? 0} дней` },
  ]

  return (
    <div className="max-w-3xl mx-auto space-y-8">

      <div>
        <h1 className="text-3xl font-bold mb-1">Профиль</h1>
        <p className="text-white/40">Твои настройки и статистика</p>
      </div>

      {/* Аватар */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-8 flex items-center gap-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-violet to-brand-pink flex items-center justify-center text-4xl font-bold flex-shrink-0">
          {profile?.username?.[0]?.toUpperCase() ?? '?'}
        </div>
        <div>
          <p className="text-2xl font-bold">{profile?.username}</p>
          <p className="text-white/40 mt-1">
            ⭐ {profile?.xp_total ?? 0} XP · 🪙 {profile?.flint_coins ?? 0} монет · 🔥 {profile?.streak_current ?? 0} дней стрик
          </p>
        </div>
      </div>

      {/* Настройки */}
      <div>
        <p className="text-white/40 text-sm mb-3 uppercase tracking-wider">Параметры обучения</p>
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          {rows.map((row, i) => (
            <div
              key={row.label}
              className={`flex justify-between items-center px-6 py-4 ${
                i < rows.length - 1 ? 'border-b border-white/5' : ''
              }`}
            >
              <span className="text-white/50 text-sm">{row.label}</span>
              <span className="font-medium text-sm capitalize bg-white/5 px-3 py-1 rounded-lg">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}