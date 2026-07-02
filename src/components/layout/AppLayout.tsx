import { NavLink, Outlet } from 'react-router-dom'
import { useUserStore }    from '../../store/userStore'
import { supabase }        from '../../lib/supabase'
import { useNavigate }     from 'react-router-dom'

const navItems = [
  { to: '/dashboard',     icon: '🏠', label: 'Главная'   },
  { to: '/learn',         icon: '🎯', label: 'Coding'    },
  { to: '/english',       icon: '🇬🇧', label: 'English'   },
  { to: '/puzzles',       icon: '🧩', label: 'Мини-игры' },
  { to: '/analytics',     icon: '📊', label: 'Прогресс'  },
  { to: '/league',        icon: '🏆', label: 'Лиги'      },
  { to: '/shop',          icon: '🛒', label: 'Магазин'   },
  { to: '/notifications', icon: '🔔', label: 'Уведомления'},
  { to: '/profile',       icon: '👤', label: 'Профиль'   },
]

export default function AppLayout() {
  const { profile } = useUserStore()
  const navigate    = useNavigate()

  const logout = async () => {
    await supabase.auth.signOut()
    navigate('/auth')
  }

  return (
    <div className="min-h-screen flex bg-[#0F0E17]">

      {/* Боковая панель */}
      <aside className="w-64 flex-shrink-0 flex flex-col border-r border-white/5 px-4 py-6">

        {/* Логотип */}
        <div className="flex items-center gap-3 px-3 mb-8">
          <div className="w-9 h-9 rounded-xl bg-brand-violet flex items-center justify-center text-lg">
            ⚡
          </div>
          <span className="text-xl font-bold tracking-tight">Flint</span>
        </div>

        {/* Навигация */}
        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-brand-violet/20 text-white'
                    : 'text-white/40 hover:text-white/70 hover:bg-white/5'
                }`
              }
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Профиль внизу сайдбара */}
        <div className="border-t border-white/5 pt-4 mt-4">
          <div className="flex items-center gap-3 px-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-violet to-brand-pink flex items-center justify-center text-sm font-bold flex-shrink-0">
              {profile?.username?.[0]?.toUpperCase() ?? '?'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{profile?.username}</p>
              <p className="text-xs text-white/30 truncate">⭐ {profile?.xp_total ?? 0} XP</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full text-left px-3 py-2 rounded-xl text-xs text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-colors"
          >
            Выйти
          </button>
        </div>
      </aside>

      {/* Основной контент */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Топ-бар */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-white/5 flex-shrink-0">
          <div />
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-sm">
              <span>🔥</span>
              <span className="text-white/60">{profile?.streak_current ?? 0} дней</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <span>🪙</span>
              <span className="text-white/60">{profile?.flint_coins ?? 0}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <span>⭐</span>
              <span className="text-white/60">{profile?.xp_total ?? 0} XP</span>
            </div>
            <div className="h-5 w-px bg-white/10" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-violet to-brand-pink flex items-center justify-center text-sm font-bold">
                {profile?.username?.[0]?.toUpperCase() ?? '?'}
              </div>
              <span className="text-sm text-white/60">{profile?.username}</span>
            </div>
          </div>
        </header>

        {/* Страница */}
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}