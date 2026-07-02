import {
  AreaChart, Area,
  BarChart, Bar,
  XAxis, YAxis, Tooltip,
  ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'
import { useAnalytics }      from '../hooks/useAnalytics'
import { useUserStore }      from '../store/userStore'
import ActivityCalendar      from '../components/ui/ActivityCalendar'

const COLORS = ['#7C3AED', '#10B981', '#F59E0B', '#EC4899']

const levelNames      = ['Spark', 'Flame', 'Bolt', 'Crystal', 'Nova']
const levelThresholds = [0, 500, 2000, 5000, 12000]

function getLevel(xp: number) {
  let level = 0
  for (let i = levelThresholds.length - 1; i >= 0; i--) {
    if (xp >= levelThresholds[i]) { level = i; break }
  }
  const nextXP  = levelThresholds[level + 1] ?? levelThresholds[level] * 2
  const prevXP  = levelThresholds[level]
  const progress = Math.round(((xp - prevXP) / (nextXP - prevXP)) * 100)
  return { level, name: levelNames[level], progress, nextXP, prevXP }
}

// Кастомный тултип для графиков
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[#1a1830] border border-white/10 rounded-xl px-3 py-2 text-xs">
      <p className="text-white/50 mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }} className="font-medium">
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  )
}

export default function AnalyticsPage() {
  const { profile }                            = useUserStore()
  const { activity, trackStats, loading, puzzlesDone, debugsDone } = useAnalytics()

  const xp       = profile?.xp_total ?? 0
  const { name, progress, nextXP, prevXP } = getLevel(xp)

  // Данные для графика XP — последние 14 дней
  const xpChartData = activity.slice(-14).map(a => ({
    date:   new Date(a.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }),
    XP:     a.xp,
    Уроки: a.lessons,
  }))

  // Данные для пирога треков
  const pieData = trackStats.length > 0
    ? trackStats.map(t => ({
        name:  t.track === 'coding' ? 'Coding' : 'English',
        value: t.completed,
      }))
    : [{ name: 'Нет данных', value: 1 }]

  // Итоги
  const totalLessons  = trackStats.reduce((s, t) => s + t.completed, 0)
  const totalXpEarned = trackStats.reduce((s, t) => s + t.xp, 0)
  const activeDays    = activity.filter(a => a.xp > 0).length
  const bestDay       = activity.reduce((best, a) => a.xp > best.xp ? a : best, activity[0] ?? { date: '—', xp: 0 })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-white/30 animate-pulse">Загружаем аналитику...</div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Заголовок */}
      <div>
        <h1 className="text-3xl font-bold mb-1">Аналитика</h1>
        <p className="text-white/40">Твой прогресс за 30 дней</p>
      </div>

      {/* Топ-статы */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Уроков пройдено', value: totalLessons,  icon: '📖', color: 'text-brand-violet' },
          { label: 'XP заработано',   value: totalXpEarned, icon: '⭐', color: 'text-brand-amber'  },
          { label: 'Активных дней',   value: activeDays,    icon: '📅', color: 'text-brand-mint'   },
          { label: 'Макс. стрик',     value: `${profile?.streak_max ?? 0}д`, icon: '🔥', color: 'text-orange-400' },
        ].map(stat => (
          <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <p className="text-white/40 text-xs mb-3 uppercase tracking-wider">{stat.label}</p>
            <div className="flex items-end gap-2">
              <span className="text-xl">{stat.icon}</span>
              <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* График XP по дням */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h2 className="font-semibold mb-1">XP по дням</h2>
        <p className="text-white/40 text-sm mb-5">Последние 14 дней</p>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={xpChartData}>
            <defs>
              <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#7C3AED" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}   />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="date"
              tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              interval={1}
            />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={30}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="XP"
              stroke="#7C3AED"
              strokeWidth={2}
              fill="url(#xpGrad)"
              dot={false}
              activeDot={{ r: 4, fill: '#7C3AED' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* График уроков + круговая диаграмма */}
      <div className="grid grid-cols-3 gap-5">

        {/* Уроки по дням */}
        <div className="col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="font-semibold mb-1">Уроки по дням</h2>
          <p className="text-white/40 text-sm mb-5">Последние 14 дней</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={xpChartData} barSize={16}>
              <XAxis
                dataKey="date"
                tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                interval={1}
              />
              <YAxis
                tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={20}
                allowDecimals={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="Уроки"
                fill="#7C3AED"
                radius={[4, 4, 0, 0]}
                opacity={0.8}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Разбивка по трекам */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="font-semibold mb-1">Треки</h2>
          <p className="text-white/40 text-sm mb-4">Уроков по категориям</p>
          <ResponsiveContainer width="100%" height={120}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={35}
                outerRadius={55}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {pieData.map((entry, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: COLORS[i % COLORS.length] }}
                  />
                  <span className="text-white/60">{entry.name}</span>
                </div>
                <span className="font-medium">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Уровень — детальный прогресс */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-semibold">Уровень: {name}</h2>
            <p className="text-white/40 text-sm mt-0.5">
              {xp - prevXP} / {nextXP - prevXP} XP до следующего уровня
            </p>
          </div>
          <span className="text-3xl">
            {['🌱','🔥','⚡','💎','🌟'][getLevel(xp).level]}
          </span>
        </div>
        <div className="h-3 bg-white/10 rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-gradient-to-r from-brand-violet to-brand-pink rounded-full transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-white/30">
          <span>{prevXP} XP</span>
          <span className="text-brand-violet font-medium">{progress}%</span>
          <span>{nextXP} XP</span>
        </div>
      </div>

      {/* Календарь активности */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-semibold">Календарь активности</h2>
            <p className="text-white/40 text-sm mt-0.5">30 дней · каждая клетка = день</p>
          </div>
          {bestDay.xp > 0 && (
            <div className="text-right">
              <p className="text-white/40 text-xs">Лучший день</p>
              <p className="font-semibold text-brand-amber">
                {new Date(bestDay.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })} · {bestDay.xp} XP
              </p>
            </div>
          )}
        </div>
        <ActivityCalendar activity={activity} />
      </div>

      {/* Достижения-карточки */}
      <div>
        <h2 className="font-semibold mb-4">Достижения</h2>
        <div className="grid grid-cols-4 gap-4">
          {[
            {
              icon:   '🎯',
              title:  'Первый урок',
              desc:   'Пройден первый урок',
              done:   totalLessons >= 1,
            },
            {
              icon:   '🔥',
              title:  '7-дневный стрик',
              desc:   '7 дней подряд',
              done:   (profile?.streak_max ?? 0) >= 7,
            },
            {
              icon:   '⭐',
              title:  '100 XP',
              desc:   'Набери 100 XP',
              done:   xp >= 100,
            },
            {
              icon:   '🃏',
              title:  'Слова учим',
              desc:   'Пройди сессию карточек',
              done:   false,
            },
            {
              icon:   '🧩',
              title:  'Пазл собран',
              desc:   'Реши Code Puzzle',
              done:   puzzlesDone >= 1,
            },
            {
              icon:   '🔍',
              title:  'Детектив',
              desc:   'Найди все баги в деле',
              done:   debugsDone >= 1,
            },
            {
              icon:   '💎',
              title:  '500 XP',
              desc:   'Набери 500 XP',
              done:   xp >= 500,
            },
            {
              icon:   '🏆',
              title:  'Лига Silver',
              desc:   'Войди в Silver лигу',
              done:   ['silver','gold','diamond'].includes(profile?.league ?? ''),
            },
          ].map(ach => (
            <div
              key={ach.title}
              className={`rounded-2xl p-4 border text-center transition-all ${
                ach.done
                  ? 'bg-brand-violet/10 border-brand-violet/30'
                  : 'bg-white/3 border-white/5 opacity-50'
              }`}
            >
              <span className={`text-3xl block mb-2 ${ach.done ? '' : 'grayscale'}`}>
                {ach.icon}
              </span>
              <p className="text-sm font-medium mb-0.5">{ach.title}</p>
              <p className="text-white/40 text-xs">{ach.desc}</p>
              {ach.done && (
                <span className="text-xs text-brand-mint mt-2 block">✓ Получено</span>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}