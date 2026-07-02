import { useState, useEffect }       from 'react'
import { useNotifications }          from '../hooks/useNotifications'
import { useReminderScheduler }      from '../hooks/useReminderScheduler'
import { useUserStore }              from '../store/userStore'

export default function NotificationsPage() {
  const { profile }                                           = useUserStore()
  const { supported, permission, requestPermission,
          notifyStreak, notifyAchievement }                   = useNotifications()
  const { setReminderTime, getReminderTime }                  = useReminderScheduler()

  const [hour,      setHour]      = useState(20)
  const [minute,    setMinute]    = useState(0)
  const [testSent,  setTestSent]  = useState(false)
  const [saved,     setSaved]     = useState(false)

  useEffect(() => {
    const t = getReminderTime()
    if (t) { setHour(t.hour); setMinute(t.minute) }
  }, [getReminderTime])

  const handleEnable = async () => {
    const granted = await requestPermission()
    if (granted) {
      setReminderTime(hour, minute)
      notifyAchievement('Уведомления включены!', 10)
    }
  }

  const handleSave = () => {
    setReminderTime(hour, minute)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleTest = () => {
    notifyStreak()
    setTestSent(true)
    setTimeout(() => setTestSent(false), 3000)
  }

  const permColor = { granted: 'text-brand-mint', denied: 'text-red-400', default: 'text-white/40' }[permission]
  const permLabel = { granted: '✓ Разрешены', denied: '✗ Заблокированы', default: '— Не настроены' }[permission]

  return (
    <div className="max-w-2xl mx-auto space-y-8">

      <div>
        <h1 className="text-3xl font-bold mb-1">Уведомления</h1>
        <p className="text-white/40">Настрой напоминания чтобы не терять стрик</p>
      </div>

      {/* Push уведомления */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="font-semibold mb-1">Браузерные push-уведомления</p>
            <p className="text-white/40 text-sm">Появляются прямо на экране</p>
          </div>
          <span className={`text-sm font-medium ${permColor}`}>{permLabel}</span>
        </div>

        {!supported && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-sm text-red-400">
            ⚠️ Браузер не поддерживает push-уведомления
          </div>
        )}

        {supported && permission === 'denied' && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-sm text-red-400">
            🚫 Заблокированы в настройках браузера. Разблокируй через иконку 🔒 в адресной строке.
          </div>
        )}

        {supported && permission !== 'denied' && permission !== 'granted' && (
          <button
            onClick={handleEnable}
            className="w-full py-3 bg-brand-violet hover:bg-violet-500 rounded-xl font-semibold text-sm transition-all active:scale-95"
          >
            🔔 Включить уведомления
          </button>
        )}

        {supported && permission === 'granted' && (
          <div className="space-y-5">

            {/* Время */}
            <div>
              <p className="text-sm text-white/50 mb-3">Время ежедневного напоминания</p>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5">
                  <input
                    type="number" min={0} max={23}
                    value={hour}
                    onChange={e => setHour(Math.max(0, Math.min(23, Number(e.target.value))))}
                    className="w-10 bg-transparent text-center text-lg font-bold outline-none"
                  />
                  <span className="text-white/40 text-lg">:</span>
                  <input
                    type="number" min={0} max={59} step={5}
                    value={String(minute).padStart(2,'0')}
                    onChange={e => setMinute(Math.max(0, Math.min(59, Number(e.target.value))))}
                    className="w-10 bg-transparent text-center text-lg font-bold outline-none"
                  />
                </div>
                <button
                  onClick={handleSave}
                  className="px-4 py-2.5 bg-brand-violet/20 hover:bg-brand-violet/30 border border-brand-violet/30 rounded-xl text-sm font-medium text-brand-violet transition-all"
                >
                  {saved ? '✓ Сохранено!' : 'Сохранить'}
                </button>
              </div>
              <p className="text-xs text-white/25 mt-2">
                Напоминание в {String(hour).padStart(2,'0')}:{String(minute).padStart(2,'0')} если не учился сегодня
              </p>
            </div>

            {/* Пресеты */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: '☀️ 08:00', h: 8,  m: 0 },
                { label: '☕ 12:00', h: 12, m: 0 },
                { label: '🌆 19:00', h: 19, m: 0 },
                { label: '🌙 21:00', h: 21, m: 0 },
              ].map(p => (
                <button
                  key={p.label}
                  onClick={() => { setHour(p.h); setMinute(p.m) }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                    hour === p.h && minute === p.m
                      ? 'bg-brand-violet/20 border-brand-violet/40 text-brand-violet'
                      : 'bg-white/5 border-white/10 text-white/50 hover:border-white/20'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Тест */}
            <div className="pt-4 border-t border-white/5 flex items-center gap-3">
              <button
                onClick={handleTest}
                className="px-4 py-2 rounded-xl border border-white/10 text-sm text-white/50 hover:text-white hover:border-white/20 transition-all"
              >
                {testSent ? '✓ Уведомление отправлено!' : '🔔 Тест уведомления'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Типы */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <p className="font-semibold mb-4">Что приходит</p>
        <div className="space-y-0">
          {[
            { icon: '🔥', title: 'Напоминание о стрике',  desc: 'Каждый день в выбранное время',     on: permission === 'granted' },
            { icon: '🏆', title: 'Новое достижение',       desc: 'При разблокировке',                  on: permission === 'granted' },
            { icon: '⭐', title: 'Новый уровень',          desc: 'При повышении уровня',               on: permission === 'granted' },
            { icon: '📧', title: 'Email-уведомления',      desc: 'Скоро — настройка через Resend',     on: false                    },
          ].map((item, i, arr) => (
            <div
              key={item.title}
              className={`flex items-center gap-4 py-4 ${i < arr.length - 1 ? 'border-b border-white/5' : ''}`}
            >
              <span className="text-2xl flex-shrink-0">{item.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-white/35 mt-0.5">{item.desc}</p>
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                item.on
                  ? 'bg-brand-mint/15 text-brand-mint'
                  : 'bg-white/5 text-white/20'
              }`}>
                {item.on ? 'Вкл' : 'Выкл'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Стрик */}
      <div className="bg-gradient-to-br from-orange-500/15 to-red-500/10 border border-orange-500/20 rounded-2xl p-6 flex items-center gap-4">
        <span className="text-4xl">🔥</span>
        <div>
          <p className="font-semibold text-lg">Стрик: {profile?.streak_current ?? 0} дней</p>
          <p className="text-white/50 text-sm mt-0.5">
            {(profile?.streak_current ?? 0) === 0
              ? 'Пройди первый урок сегодня!'
              : (profile?.streak_current ?? 0) >= 7
              ? 'Отличный результат! 💪'
              : 'Продолжай — до 7 дней уже близко'}
          </p>
        </div>
      </div>

    </div>
  )
}