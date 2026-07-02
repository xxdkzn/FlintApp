import { useNavigate }   from 'react-router-dom'
import { useEffect }     from 'react'
import { useStreak }     from '../hooks/useStreak'
import { useUserStore }  from '../store/userStore'
import StreakWidget      from '../components/ui/StreakWidget'

const goalLabels: Record<string, { label: string; icon: string; color: string }> = {
  frontend: { label: 'Frontend Developer', icon: '🌐', color: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30'      },
  python:   { label: 'Python Developer',   icon: '🤖', color: 'from-yellow-500/20 to-amber-500/20 border-yellow-500/30' },
  systems:  { label: 'Systems Developer',  icon: '⚙️', color: 'from-red-500/20 to-pink-500/20 border-red-500/30'        },
  explorer: { label: 'Исследователь',      icon: '🧭', color: 'from-violet-500/20 to-purple-500/20 border-violet-500/30'},
}

const levelNames      = ['Spark', 'Flame', 'Bolt', 'Crystal', 'Nova']
const levelIcons      = ['🌱', '🔥', '⚡', '💎', '🌟']
const levelThresholds = [0, 500, 2000, 5000, 12000]

function getLevel(xp: number) {
  let level = 0
  for (let i = levelThresholds.length - 1; i >= 0; i--) {
    if (xp >= levelThresholds[i]) { level = i; break }
  }
  const nextXP   = levelThresholds[level + 1] ?? levelThresholds[level] * 2
  const prevXP   = levelThresholds[level]
  const progress = Math.round(((xp - prevXP) / (nextXP - prevXP)) * 100)
  const nextName = levelNames[Math.min(level + 1, levelNames.length - 1)]
  return { level, name: levelNames[level], icon: levelIcons[level], progress, nextXP, nextName }
}

const recentActivity = [
  { icon: '📝', text: 'Зарегистрировался на платформе', time: 'Сегодня' },
  { icon: '🎯', text: 'Прошёл онбординг',               time: 'Сегодня' },
]

export default function DashboardPage() {
  const { profile }              = useUserStore()
  const navigate                 = useNavigate()
  const { checkAndUpdateStreak } = useStreak()

  useEffect(() => { checkAndUpdateStreak() }, [checkAndUpdateStreak])

  const goal                                       = goalLabels[profile?.coding_goal ?? 'explorer']
  const { name, icon, progress, nextXP, nextName } = getLevel(profile?.xp_total ?? 0)
  const xp                                         = profile?.xp_total ?? 0

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Заголовок */}
      <div>
        <p className="text-white/40 text-sm mb-1">Добро пожаловать обратно</p>
        <h1 className="text-3xl font-bold">{profile?.username} 👋</h1>
      </div>

      {/* Верхняя строка */}
      <div className="grid grid-cols-3 gap-5">

        {/* Уровень */}
        <div className="col-span-1 bg-white/5 border border-white/10 rounded-2xl p-5">
          <p className="text-white/40 text-xs mb-4 uppercase tracking-wider">Твой уровень</p>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">{icon}</span>
            <div>
              <p className="text-xl font-bold">{name}</p>
              <p className="text-white/40 text-sm">{xp} / {nextXP} XP</p>
            </div>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-violet to-brand-pink rounded-full transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-white/30 text-xs mt-2 text-right">{progress}% до {nextName}</p>
        </div>

        {/* Путь */}
        <div className={`col-span-1 bg-gradient-to-br ${goal.color} border rounded-2xl p-5`}>
          <p className="text-white/40 text-xs mb-4 uppercase tracking-wider">Твой путь</p>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">{goal.icon}</span>
            <p className="text-xl font-bold leading-tight">{goal.label}</p>
          </div>
          <button
            onClick={() => navigate('/learn')}
            className="mt-2 text-xs text-white/50 hover:text-white transition-colors underline underline-offset-2"
          >
            Перейти к урокам →
          </button>
        </div>

        {/* Лига */}
        <div className="col-span-1 bg-white/5 border border-white/10 rounded-2xl p-5">
          <p className="text-white/40 text-xs mb-4 uppercase tracking-wider">Лига</p>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">
              {{ bronze: '🪨', silver: '🥈', gold: '🥇', diamond: '💎' }[profile?.league ?? 'bronze']}
            </span>
            <div>
              <p className="text-xl font-bold capitalize">{profile?.league ?? 'bronze'}</p>
              <p className="text-white/40 text-sm">Лига</p>
            </div>
          </div>
          <p className="text-white/30 text-xs mt-3">Топ-10 на этой неделе повышаются в лиге</p>
        </div>
      </div>

      {/* Средняя строка */}
      <div className="grid grid-cols-4 gap-5">
        {[
          { label: 'XP всего',    value: xp,                                    icon: '⭐', color: 'text-yellow-400'  },
          { label: 'Стрик',       value: `${profile?.streak_current ?? 0} дн`,  icon: '🔥', color: 'text-orange-400'  },
          { label: 'Монеты',      value: profile?.flint_coins ?? 0,             icon: '🪙', color: 'text-amber-400'   },
          { label: 'Макс. стрик', value: `${profile?.streak_max ?? 0} дн`,      icon: '🏆', color: 'text-purple-400'  },
        ].map(stat => (
          <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <p className="text-white/40 text-xs mb-3 uppercase tracking-wider">{stat.label}</p>
            <div className="flex items-end gap-2">
              <span className="text-2xl">{stat.icon}</span>
              <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Нижняя строка */}
      <div className="grid grid-cols-3 gap-5">

        {/* Продолжить обучение */}
        <div className="col-span-2">
          <p className="text-white/50 text-sm mb-3 uppercase tracking-wider">Продолжить обучение</p>
          <button
            onClick={() => navigate('/learn')}
            className="w-full bg-brand-violet hover:bg-violet-500 rounded-2xl p-5 text-left transition-all active:scale-[0.99] flex items-center gap-5 group"
          >
            <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
              🐍
            </div>
            <div className="flex-1">
              <p className="text-lg font-semibold">Python — Урок 1</p>
              <p className="text-white/60 text-sm mt-0.5">Переменные и типы данных · 40 XP</p>
              <div className="h-1.5 bg-white/10 rounded-full mt-3 overflow-hidden">
                <div className="h-full w-0 bg-white/40 rounded-full" />
              </div>
            </div>
            <span className="text-white/40 group-hover:text-white transition-colors text-xl">→</span>
          </button>
        </div>

        {/* Стрик */}
        <div className="col-span-1">
          <p className="text-white/50 text-sm mb-3 uppercase tracking-wider">Твой стрик</p>
          <StreakWidget />
        </div>
      </div>

      {/* Активность */}
      <div>
        <p className="text-white/50 text-sm mb-3 uppercase tracking-wider">Активность</p>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3">
          {recentActivity.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              <div className="flex-1">
                <p className="text-sm text-white/70">{item.text}</p>
                <p className="text-xs text-white/30 mt-0.5">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}