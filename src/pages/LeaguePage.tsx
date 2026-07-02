import { useState, useEffect } from 'react'
import { supabase }            from '../lib/supabase'
import { useUserStore }        from '../store/userStore'

interface LeaderboardEntry {
  username:    string
  xp_total:   number
  league:     string
  streak_current: number
}

const leagueConfig = {
  bronze:  { icon: '🪨', color: 'from-orange-900/30 to-yellow-900/20',  border: 'border-orange-800/30', label: 'Bronze'  },
  silver:  { icon: '🥈', color: 'from-slate-700/30 to-slate-600/20',   border: 'border-slate-600/30',  label: 'Silver'  },
  gold:    { icon: '🥇', color: 'from-yellow-700/30 to-amber-600/20',  border: 'border-yellow-600/30', label: 'Gold'    },
  diamond: { icon: '💎', color: 'from-violet-800/30 to-purple-700/20', border: 'border-violet-600/30', label: 'Diamond' },
}

export default function LeaguePage() {
  const { profile }        = useUserStore()
  const [players, setPlayers] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)

  const myLeague = profile?.league ?? 'bronze'
  const config   = leagueConfig[myLeague as keyof typeof leagueConfig]

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const { data } = await supabase
        .from('profiles')
        .select('username, xp_total, league, streak_current')
        .eq('league', myLeague)
        .order('xp_total', { ascending: false })
        .limit(20)

      setPlayers((data ?? []) as LeaderboardEntry[])
      setLoading(false)
    }
    load()
  }, [myLeague])

  const myRank = players.findIndex(p => p.username === profile?.username) + 1

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Заголовок */}
      <div>
        <h1 className="text-3xl font-bold mb-1">Лиги</h1>
        <p className="text-white/40">Соревнуйся с игроками своего уровня</p>
      </div>

      {/* Моя лига */}
      <div className={`bg-gradient-to-br ${config.color} border ${config.border} rounded-2xl p-6`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-5xl">{config.icon}</span>
            <div>
              <p className="text-2xl font-bold">{config.label} Лига</p>
              <p className="text-white/50 text-sm mt-0.5">
                {myRank > 0 ? `Твоё место: #${myRank}` : 'Ты в этой лиге'} ·{' '}
                {profile?.xp_total ?? 0} XP
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-white/30 text-sm">До повышения</p>
            <p className="font-bold text-lg">Топ-10 →</p>
          </div>
        </div>

        {/* Все лиги */}
        <div className="flex gap-3 mt-5">
          {Object.entries(leagueConfig).map(([key, cfg]) => (
            <div
              key={key}
              className={`flex-1 text-center py-2 rounded-xl border transition-all ${
                key === myLeague
                  ? 'bg-white/10 border-white/20'
                  : 'border-white/5 opacity-40'
              }`}
            >
              <span className="text-xl block">{cfg.icon}</span>
              <p className="text-xs text-white/60 mt-0.5">{cfg.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Как работают лиги */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: '📅', title: 'Еженедельный сброс',  desc: 'Каждый понедельник таблица обнуляется' },
          { icon: '⬆️', title: 'Повышение',           desc: 'Топ-10 переходят в следующую лигу'     },
          { icon: '⬇️', title: 'Понижение',           desc: 'Последние 5 опускаются на лигу ниже'   },
        ].map(item => (
          <div key={item.title} className="bg-white/5 border border-white/10 rounded-xl p-4">
            <span className="text-2xl block mb-2">{item.icon}</span>
            <p className="font-semibold text-sm mb-1">{item.title}</p>
            <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Таблица лидеров */}
      <div>
        <p className="text-white/50 text-sm mb-3 uppercase tracking-wider">
          Таблица лидеров · {config.label}
        </p>

        {loading ? (
          <div className="text-center py-12 text-white/30">Загружаем...</div>
        ) : players.length === 0 ? (
          <div className="text-center py-12 bg-white/5 border border-white/10 rounded-2xl">
            <p className="text-3xl mb-3">🏁</p>
            <p className="font-semibold mb-1">Ты первый в лиге!</p>
            <p className="text-white/40 text-sm">Пока других игроков нет — займи 1 место</p>
          </div>
        ) : (
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            {players.map((player, i) => {
              const isMe = player.username === profile?.username
              const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : null

              return (
                <div
                  key={player.username}
                  className={`flex items-center gap-4 px-5 py-4 transition-colors ${
                    i < players.length - 1 ? 'border-b border-white/5' : ''
                  } ${isMe ? 'bg-brand-violet/10' : 'hover:bg-white/3'}`}
                >
                  {/* Место */}
                  <div className="w-8 text-center flex-shrink-0">
                    {medal
                      ? <span className="text-xl">{medal}</span>
                      : <span className="text-white/30 text-sm font-mono">#{i + 1}</span>
                    }
                  </div>

                  {/* Аватар */}
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                    isMe
                      ? 'bg-brand-violet text-white'
                      : 'bg-white/10 text-white/60'
                  }`}>
                    {player.username?.[0]?.toUpperCase() ?? '?'}
                  </div>

                  {/* Имя */}
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${isMe ? 'text-brand-violet' : ''}`}>
                      {player.username} {isMe && '← ты'}
                    </p>
                    <p className="text-white/30 text-xs">🔥 {player.streak_current} дней стрик</p>
                  </div>

                  {/* XP */}
                  <div className="text-right">
                    <p className="font-bold text-brand-amber">⭐ {player.xp_total}</p>
                    <p className="text-white/30 text-xs">XP</p>
                  </div>

                  {/* Зона вылета */}
                  {i >= players.length - 5 && players.length >= 10 && (
                    <div className="w-2 h-2 rounded-full bg-red-500/60 flex-shrink-0" title="Зона понижения" />
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

    </div>
  )
}