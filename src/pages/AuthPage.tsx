import { useState }    from 'react'
import { useNavigate } from 'react-router-dom'
import { motion }      from 'framer-motion'
import { supabase }    from '../lib/supabase'

export default function AuthPage() {
  const navigate = useNavigate()
  const [isLogin,  setIsLogin]  = useState(true)
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState<string | null>(null)
  const [loading,  setLoading]  = useState(false)

  const handleSubmit = async () => {
    setError(null)
    setLoading(true)
    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) { setError(error.message); setLoading(false); return }
    } else {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) { setError(error.message); setLoading(false); return }
    }
    navigate('/onboarding')
  }

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--bg-base)' }}
    >
      {/* Left — Brand */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-16 relative overflow-hidden">

        {/* Фоновый градиент */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 30% 50%, rgba(125,106,255,0.08) 0%, transparent 70%)',
          }}
        />

        {/* Горизонтальные линии — тонкие */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full"
              style={{
                top:       `${12.5 * (i + 1)}%`,
                height:    '1px',
                background:'rgba(255,255,255,0.025)',
              }}
            />
          ))}
        </div>

        {/* Лого */}
        <div className="relative flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-bold"
            style={{ background: 'var(--accent)' }}
          >
            ⚡
          </div>
          <span className="font-semibold text-lg" style={{ letterSpacing: '-0.02em' }}>Flint</span>
        </div>

        {/* Центральный контент */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0  }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <p
              className="text-xs font-medium mb-6 tracking-widest uppercase"
              style={{ color: 'var(--accent)' }}
            >
              Образование нового поколения
            </p>
            <h1
              className="text-5xl font-bold mb-6 leading-tight"
              style={{ letterSpacing: '-0.03em' }}
            >
              Код. Язык.
              <br />
              <span style={{ color: 'var(--text-secondary)' }}>Прогресс.</span>
            </h1>
            <p
              className="text-lg leading-relaxed max-w-md"
              style={{ color: 'var(--text-secondary)' }}
            >
              Платформа где обучение программированию и английскому
              становится привычкой, а не обязанностью.
            </p>
          </motion.div>

          {/* Метрики */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex gap-12 mt-12"
          >
            {[
              { num: '7',   label: 'языков программирования' },
              { num: 'A1–B2', label: 'уровни английского'   },
              { num: '∞',   label: 'мотивации'              },
            ].map(m => (
              <div key={m.label}>
                <p
                  className="text-3xl font-bold mb-1"
                  style={{ letterSpacing: '-0.03em' }}
                >
                  {m.num}
                </p>
                <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                  {m.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Цитата внизу */}
        <div
          className="relative text-sm"
          style={{ color: 'var(--text-tertiary)' }}
        >
          "Лучший момент начать учиться — сейчас."
        </div>
      </div>

      {/* Right — Form */}
      <div
        className="flex-1 lg:max-w-[420px] flex items-center justify-center p-10"
        style={{ borderLeft: '1px solid var(--border-subtle)' }}
      >
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0  }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          {/* Заголовок */}
          <div className="mb-8">
            <h2
              className="text-2xl font-semibold mb-2"
              style={{ letterSpacing: '-0.02em' }}
            >
              {isLogin ? 'Добро пожаловать' : 'Создать аккаунт'}
            </h2>
            <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
              {isLogin
                ? 'Войди чтобы продолжить обучение'
                : 'Начни бесплатно — без карты'}
            </p>
          </div>

          {/* Переключатель */}
          <div
            className="flex p-0.5 rounded-xl mb-6"
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
          >
            {[
              { label: 'Войти',       value: true  },
              { label: 'Регистрация', value: false },
            ].map(tab => (
              <button
                key={tab.label}
                onClick={() => { setIsLogin(tab.value); setError(null) }}
                className="relative flex-1 py-2 rounded-[10px] text-sm font-medium transition-all"
                style={{
                  color: isLogin === tab.value ? 'var(--text-primary)' : 'var(--text-tertiary)',
                }}
              >
                {isLogin === tab.value && (
                  <motion.div
                    layoutId="auth-pill"
                    className="absolute inset-0 rounded-[10px]"
                    style={{
                      background: 'var(--bg-overlay)',
                      border:     '1px solid var(--border-default)',
                    }}
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Поля */}
          <div className="space-y-3 mb-4">
            {[
              { placeholder: 'Email',  value: email,    set: setEmail,    type: 'email'    },
              { placeholder: 'Пароль', value: password, set: setPassword, type: 'password' },
            ].map(f => (
              <input
                key={f.placeholder}
                type={f.type}
                placeholder={f.placeholder}
                value={f.value}
                onChange={e => f.set(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all"
                style={{
                  background:  'var(--bg-elevated)',
                  border:      '1px solid var(--border-default)',
                  color:       'var(--text-primary)',
                }}
                onFocus={e => {
                  e.currentTarget.style.borderColor = 'var(--accent)'
                  e.currentTarget.style.boxShadow   = '0 0 0 3px var(--accent-subtle)'
                }}
                onBlur={e => {
                  e.currentTarget.style.borderColor = 'var(--border-default)'
                  e.currentTarget.style.boxShadow   = 'none'
                }}
              />
            ))}
          </div>

          {/* Ошибка */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0   }}
              className="mb-4 px-4 py-2.5 rounded-xl text-xs"
              style={{
                background: 'rgba(248,113,113,0.08)',
                border:     '1px solid rgba(248,113,113,0.2)',
                color:      'var(--red)',
              }}
            >
              {error}
            </motion.div>
          )}

          {/* Кнопка */}
          <button
            onClick={handleSubmit}
            disabled={loading || !email || !password}
            className="btn-accent w-full py-3 rounded-xl text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: 'var(--accent)', color: 'white' }}
          >
            {loading ? 'Входим...' : isLogin ? 'Войти' : 'Создать аккаунт'}
          </button>

          <p
            className="text-center text-xs mt-6"
            style={{ color: 'var(--text-tertiary)' }}
          >
            Бесплатно · Без рекламы · Данные защищены
          </p>
        </motion.div>
      </div>
    </div>
  )
}