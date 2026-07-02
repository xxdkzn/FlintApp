import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

const features = [
  {
    icon: '🎯',
    title: 'Персональный путь',
    desc:  'После онбординга платформа строит индивидуальный план — под твой уровень, цель и темп.',
  },
  {
    icon: '💻',
    title: 'IDE прямо в браузере',
    desc:  'Monaco Editor с подсветкой синтаксиса, автодополнением и мгновенной проверкой кода.',
  },
  {
    icon: '🧩',
    title: 'Мини-игры',
    desc:  'Code Puzzle, Detective Debugging — нестандартные задания которых нет в учебниках.',
  },
  {
    icon: '🇬🇧',
    title: 'English Track',
    desc:  'Полноценный курс с A1 до B2+. Словарные карточки с алгоритмом интервального повторения SM-2.',
  },
  {
    icon: '📊',
    title: 'Аналитика прогресса',
    desc:  'Календарь активности, графики XP, история уроков — видишь свой рост каждый день.',
  },
  {
    icon: '🏆',
    title: 'Лиги и соревнования',
    desc:  'Bronze → Diamond. Еженедельные лиги с реальными соперниками твоего уровня.',
  },
]

const tracks = [
  { icon: '🐍', name: 'Python',     lessons: 8,  color: 'from-yellow-500/20 to-amber-500/10 border-yellow-500/20'  },
  { icon: '⚡', name: 'JavaScript', lessons: 5,  color: 'from-blue-500/20 to-cyan-500/10 border-blue-500/20'        },
  { icon: '🌐', name: 'HTML / CSS', lessons: 3,  color: 'from-orange-500/20 to-red-500/10 border-orange-500/20'     },
  { icon: '🦀', name: 'Rust',       lessons: '∞', color: 'from-orange-600/20 to-red-600/10 border-orange-600/20', soon: true },
  { icon: '⚙️', name: 'C++',        lessons: '∞', color: 'from-pink-500/20 to-rose-500/10 border-pink-500/20',    soon: true },
  { icon: '🎮', name: 'C#',         lessons: '∞', color: 'from-violet-500/20 to-purple-500/10 border-violet-500/20', soon: true },
]

const testimonials = [
  { name: 'Азиз К.',    role: 'Frontend-разработчик',  text: 'Прошёл весь Python-трек за 3 недели. Никогда не думал что буду учиться каждый день — стрик не даёт остановиться!',     avatar: 'А', xp: 1240 },
  { name: 'Диана М.',   role: 'Студентка IT',           text: 'English Track + Coding одновременно — это гениально. Теперь читаю документацию на английском без переводчика.',          avatar: 'Д', xp: 890  },
  { name: 'Тимур Р.',   role: 'Начинающий разработчик', text: 'Code Puzzle и Detective Debugging — лучший способ понять как работает код. Намного интереснее обычных задачников.',       avatar: 'Т', xp: 2100 },
]

const faqs = [
  { q: 'Это бесплатно?',                    a: 'Да, базовые функции полностью бесплатны. Pro-план добавит расширенную аналитику и приоритетные уроки.' },
  { q: 'Нужен ли опыт программирования?',   a: 'Нет. Онбординг определит твой уровень — от полного нуля до опытного разработчика, который хочет освоить новый язык.' },
  { q: 'Сколько времени нужно в день?',      a: 'От 10 до 60 минут — выбираешь сам при регистрации. Платформа подстраивает длину уроков под твой темп.' },
  { q: 'Чем Flint отличается от Duolingo?',  a: 'Flint — про программирование и английский одновременно. Встроенная IDE, реальные задачи и мини-игры которых нет в языковых приложениях.' },
  { q: 'Можно ли учить несколько языков?',   a: 'Да. После прохождения одного трека следующий разблокируется. Explorer-путь позволяет попробовать всё сразу.' },
]

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0)

  useEffect(() => {
    const step = target / 60
    let cur = 0
    const t = setInterval(() => {
      cur = Math.min(cur + step, target)
      setVal(Math.floor(cur))
      if (cur >= target) clearInterval(t)
    }, 16)
    return () => clearInterval(t)
  }, [target])

  return <>{val.toLocaleString()}{suffix}</>
}

export default function LandingPage() {
  const navigate   = useNavigate()
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-[#0F0E17] text-white overflow-x-hidden">

      {/* ── Nav ────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 border-b border-white/5 bg-[#0F0E17]/80 backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-brand-violet flex items-center justify-center text-base font-bold">
            ⚡
          </div>
          <span className="text-lg font-bold tracking-tight">Flint</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-white/50">
          {[['#features', 'Возможности'], ['#tracks', 'Курсы'], ['#faq', 'FAQ']].map(([href, label]) => (
            <a key={href} href={href} className="hover:text-white transition-colors">{label}</a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/auth')}
            className="text-sm text-white/60 hover:text-white transition-colors px-4 py-2"
          >
            Войти
          </button>
          <button
            onClick={() => navigate('/auth')}
            className="text-sm font-semibold bg-brand-violet hover:bg-violet-500 px-5 py-2.5 rounded-xl transition-all active:scale-95"
          >
            Начать бесплатно
          </button>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-24 px-6 text-center overflow-hidden">

        {/* Фон */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-violet/12 rounded-full blur-3xl" />
          <div className="absolute top-40 left-1/4 w-64 h-64 bg-brand-pink/8 rounded-full blur-3xl" />
          <div className="absolute top-40 right-1/4 w-64 h-64 bg-blue-500/8 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Бейдж */}
          <div className="inline-flex items-center gap-2 bg-brand-violet/15 border border-brand-violet/25 text-brand-violet text-xs font-medium px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 bg-brand-violet rounded-full animate-pulse" />
            Бесплатно · Без рекламы · Открытая платформа
          </div>

          {/* Заголовок */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ letterSpacing: '-0.03em' }}>
            Учись кодить.
            <br />
            <span className="bg-gradient-to-r from-brand-violet via-brand-pink to-blue-400 bg-clip-text text-transparent">
              Не сдавайся.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
            Платформа для обучения программированию и английскому языку.
            Геймификация, встроенная IDE, лиги и ежедневные стрики.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/auth')}
              className="w-full sm:w-auto bg-brand-violet hover:bg-violet-500 text-white font-semibold px-8 py-4 rounded-2xl text-base transition-all active:scale-95 shadow-xl shadow-brand-violet/25"
            >
              Начать бесплатно →
            </button>
            <button
              onClick={() => navigate('/auth')}
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium px-8 py-4 rounded-2xl text-base transition-all"
            >
              Войти в аккаунт
            </button>
          </div>

          <p className="text-white/25 text-sm mt-4">
            Регистрация за 30 секунд · Без карты
          </p>
        </div>

        {/* Превью UI */}
        <div className="relative max-w-5xl mx-auto mt-20">
          <div className="bg-white/3 border border-white/8 rounded-3xl p-1.5 shadow-2xl">
            <div className="bg-[#0D0C1A] rounded-2xl overflow-hidden">

              {/* Шапка */}
              <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60"    />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60"  />
                </div>
                <span className="text-white/20 text-xs ml-2">flint-app.vercel.app/dashboard</span>
              </div>

              {/* Контент */}
              <div className="flex" style={{ height: '340px' }}>

                {/* Sidebar */}
                <div className="w-48 border-r border-white/5 p-4 flex flex-col gap-1 flex-shrink-0">
                  <div className="flex items-center gap-2 px-3 mb-4">
                    <div className="w-6 h-6 rounded-lg bg-brand-violet flex items-center justify-center text-xs">⚡</div>
                    <span className="text-sm font-bold">Flint</span>
                  </div>
                  {[
                    { icon: '🏠', label: 'Главная',   active: true  },
                    { icon: '🎯', label: 'Coding',    active: false },
                    { icon: '🇬🇧', label: 'English',  active: false },
                    { icon: '🧩', label: 'Мини-игры', active: false },
                    { icon: '📊', label: 'Прогресс',  active: false },
                    { icon: '🏆', label: 'Лиги',      active: false },
                  ].map(item => (
                    <div key={item.label} className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs ${
                      item.active ? 'bg-brand-violet/20 text-white' : 'text-white/30'
                    }`}>
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>

                {/* Main */}
                <div className="flex-1 p-6 space-y-4 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/30 text-xs mb-1">Добро пожаловать обратно</p>
                      <p className="font-bold text-lg">Привет, Азиз 👋</p>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-white/40">
                      <span>🔥 7 дней</span>
                      <span>⭐ 456 XP</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {/* Уровень */}
                    <div className="bg-white/5 rounded-xl p-4 col-span-1">
                      <p className="text-white/30 text-xs mb-2">Уровень</p>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">🔥</span>
                        <div>
                          <p className="text-sm font-bold">Flame</p>
                          <p className="text-white/30 text-xs">456 / 500 XP</p>
                        </div>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-[91%] bg-gradient-to-r from-brand-violet to-brand-pink rounded-full" />
                      </div>
                    </div>

                    {/* Путь */}
                    <div className="bg-gradient-to-br from-yellow-500/20 to-amber-500/10 border border-yellow-500/20 rounded-xl p-4 col-span-1">
                      <p className="text-white/30 text-xs mb-2">Твой путь</p>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🤖</span>
                        <p className="text-sm font-bold">Python Dev</p>
                      </div>
                    </div>

                    {/* Стат */}
                    <div className="bg-white/5 rounded-xl p-4 col-span-1">
                      <p className="text-white/30 text-xs mb-2">Стрик</p>
                      <div className="flex items-end gap-1">
                        <span className="text-2xl font-bold text-orange-400">7</span>
                        <span className="text-white/30 text-xs mb-0.5">дней 🔥</span>
                      </div>
                    </div>
                  </div>

                  {/* CTA урок */}
                  <div className="bg-brand-violet rounded-xl p-4 flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-xl">🐍</div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">Python — Урок 3</p>
                      <p className="text-white/60 text-xs mt-0.5">Циклы for и while · 60 XP</p>
                    </div>
                    <span className="text-white/60 text-sm">→</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div className="absolute -left-8 top-16 bg-[#1a1830] border border-white/10 rounded-2xl px-4 py-3 shadow-xl hidden lg:flex items-center gap-3">
            <span className="text-2xl">🔥</span>
            <div>
              <p className="text-xs font-semibold">7-дневный стрик!</p>
              <p className="text-white/40 text-xs">Продолжай в том же духе</p>
            </div>
          </div>
          <div className="absolute -right-8 top-24 bg-[#1a1830] border border-white/10 rounded-2xl px-4 py-3 shadow-xl hidden lg:flex items-center gap-3">
            <span className="text-2xl">⭐</span>
            <div>
              <p className="text-xs font-semibold">+60 XP</p>
              <p className="text-white/40 text-xs">Урок завершён!</p>
            </div>
          </div>
          <div className="absolute -left-4 bottom-8 bg-[#1a1830] border border-white/10 rounded-2xl px-4 py-3 shadow-xl hidden lg:flex items-center gap-3">
            <span className="text-2xl">🏆</span>
            <div>
              <p className="text-xs font-semibold">Лига Silver</p>
              <p className="text-white/40 text-xs">Повышение!</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ──────────────────────────────────────────────────── */}
      <section className="py-16 px-6 border-y border-white/5">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: 16,   suffix: '+',  label: 'уроков'         },
            { num: 7,    suffix: '',   label: 'языков'          },
            { num: 100,  suffix: '%',  label: 'бесплатно'      },
            { num: 0,    suffix: '₽',  label: 'без подписки'   },
          ].map(s => (
            <div key={s.label}>
              <p className="text-4xl font-bold mb-1 text-brand-violet">
                <Counter target={s.num} suffix={s.suffix} />
              </p>
              <p className="text-white/40 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────────────── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-medium tracking-widest uppercase text-brand-violet mb-3">Возможности</p>
            <h2 className="text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Всё что нужно для обучения
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              От теории до практики — в одном месте
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="bg-white/3 border border-white/8 rounded-2xl p-6 hover:border-white/15 hover:bg-white/5 transition-all group"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span className="text-3xl block mb-4">{f.icon}</span>
                <h3 className="font-semibold text-base mb-2">{f.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tracks ─────────────────────────────────────────────────── */}
      <section id="tracks" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-medium tracking-widest uppercase text-brand-violet mb-3">Курсы</p>
            <h2 className="text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Языки программирования
            </h2>
            <p className="text-white/40 text-lg">
              Начни с одного — освой несколько
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
            {tracks.map(t => (
              <div
                key={t.name}
                className={`bg-gradient-to-br ${t.color} border rounded-2xl p-6 relative ${
                  t.soon ? 'opacity-50' : ''
                }`}
              >
                {t.soon && (
                  <span className="absolute top-3 right-3 text-xs bg-white/10 text-white/50 px-2 py-0.5 rounded-full">
                    Скоро
                  </span>
                )}
                <span className="text-3xl block mb-3">{t.icon}</span>
                <p className="font-semibold mb-1">{t.name}</p>
                <p className="text-white/40 text-sm">
                  {typeof t.lessons === 'number' ? `${t.lessons} уроков` : 'В разработке'}
                </p>
              </div>
            ))}
          </div>

          {/* English отдельно */}
          <div className="bg-gradient-to-br from-brand-mint/15 to-teal-500/10 border border-brand-mint/20 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6">
            <div className="text-5xl">🇬🇧</div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold mb-2">Full English Track</h3>
              <p className="text-white/50 leading-relaxed">
                Не технический English — полноценный курс от A1 до B2+.
                Словарные карточки с алгоритмом SM-2, диалог-симулятор и аудирование.
              </p>
            </div>
            <button
              onClick={() => navigate('/auth')}
              className="flex-shrink-0 bg-brand-mint/20 hover:bg-brand-mint/30 border border-brand-mint/30 text-brand-mint font-semibold px-6 py-3 rounded-xl transition-all"
            >
              Начать →
            </button>
          </div>
        </div>
      </section>

      {/* ── Gamification ───────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-brand-violet mb-3">
                Геймификация
              </p>
              <h2 className="text-4xl font-bold mb-5" style={{ letterSpacing: '-0.02em' }}>
                Учёба как игра.
                <br />
                <span className="text-white/40">Только по-настоящему.</span>
              </h2>
              <p className="text-white/50 text-lg leading-relaxed mb-8">
                XP, стрики, лиги и магазин достижений — всё работает на одну цель:
                сделать обучение привычкой которую хочется продолжать.
              </p>

              <div className="space-y-4">
                {[
                  { icon: '🔥', title: 'Ежедневные стрики',   desc: 'Не пропускай день — стрик мотивирует лучше любого расписания'   },
                  { icon: '🏆', title: 'Лиги Bronze → Diamond', desc: 'Соревнуйся с игроками своего уровня каждую неделю'              },
                  { icon: '🪙', title: 'Магазин достижений',   desc: 'Трать заработанные монеты на бусты, скины и защиту стрика'      },
                ].map(item => (
                  <div key={item.title} className="flex gap-4">
                    <span className="text-2xl flex-shrink-0">{item.icon}</span>
                    <div>
                      <p className="font-semibold text-sm mb-0.5">{item.title}</p>
                      <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Карточки геймификации */}
            <div className="space-y-3">
              {/* Стрик */}
              <div className="bg-gradient-to-br from-orange-500/15 to-red-500/10 border border-orange-500/20 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-white/40 text-xs uppercase tracking-wider">Стрик</p>
                  <span className="text-xs text-orange-400 font-medium">🔥 Рекорд: 30 дней</span>
                </div>
                <div className="flex gap-1.5">
                  {['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map((d, i) => (
                    <div key={d} className="flex-1 flex flex-col items-center gap-1">
                      <div className={`w-full aspect-square rounded-lg flex items-center justify-center text-xs ${
                        i < 5 ? 'bg-orange-500/40' : 'bg-white/5'
                      }`}>
                        {i < 5 ? '🔥' : '·'}
                      </div>
                      <span className="text-white/20 text-xs">{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Уровень */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">💎</span>
                  <div>
                    <p className="font-bold">Crystal</p>
                    <p className="text-white/40 text-xs">Уровень 4 · 7 842 XP</p>
                  </div>
                  <span className="ml-auto text-xs text-brand-violet bg-brand-violet/10 px-2 py-1 rounded-lg">
                    89% до Nova
                  </span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[89%] bg-gradient-to-r from-brand-violet to-brand-pink rounded-full" />
                </div>
              </div>

              {/* Лига */}
              <div className="grid grid-cols-4 gap-2">
                {[
                  { icon: '🪨', name: 'Bronze',  active: false },
                  { icon: '🥈', name: 'Silver',  active: false },
                  { icon: '🥇', name: 'Gold',    active: true  },
                  { icon: '💎', name: 'Diamond', active: false },
                ].map(l => (
                  <div
                    key={l.name}
                    className={`rounded-xl p-3 text-center border ${
                      l.active
                        ? 'bg-yellow-500/15 border-yellow-500/30'
                        : 'bg-white/3 border-white/5 opacity-50'
                    }`}
                  >
                    <span className="text-xl block mb-1">{l.icon}</span>
                    <p className="text-xs text-white/50">{l.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-medium tracking-widest uppercase text-brand-violet mb-3">Отзывы</p>
            <h2 className="text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>
              Что говорят пользователи
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map(t => (
              <div
                key={t.name}
                className="bg-white/3 border border-white/8 rounded-2xl p-6 hover:border-white/15 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-violet to-brand-pink flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-white/35 text-xs">{t.role}</p>
                  </div>
                  <span className="ml-auto text-xs text-brand-amber font-medium">
                    ⭐ {t.xp} XP
                  </span>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">"{t.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────── */}
      <section id="faq" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-medium tracking-widest uppercase text-brand-violet mb-3">FAQ</p>
            <h2 className="text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>
              Частые вопросы
            </h2>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-white/3 transition-colors"
                >
                  <span className="font-medium text-sm">{faq.q}</span>
                  <span className={`text-white/30 text-lg transition-transform flex-shrink-0 ml-4 ${
                    openFaq === i ? 'rotate-45' : ''
                  }`}>
                    +
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-white/50 text-sm leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ──────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative bg-gradient-to-br from-brand-violet/20 via-brand-pink/10 to-transparent border border-brand-violet/20 rounded-3xl px-8 py-16 overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-violet/10 rounded-full blur-3xl" />
            </div>
            <div className="relative">
              <span className="text-5xl block mb-6">⚡</span>
              <h2 className="text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
                Начни сегодня
              </h2>
              <p className="text-white/50 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
                Первый урок займёт 10 минут. Через месяц ты не узнаешь себя.
              </p>
              <button
                onClick={() => navigate('/auth')}
                className="bg-brand-violet hover:bg-violet-500 text-white font-bold px-10 py-4 rounded-2xl text-lg transition-all active:scale-95 shadow-2xl shadow-brand-violet/30"
              >
                Создать аккаунт бесплатно →
              </button>
              <p className="text-white/25 text-sm mt-4">
                Без карты · Без обязательств · Навсегда бесплатно
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-brand-violet flex items-center justify-center text-sm font-bold">⚡</div>
            <span className="font-bold">Flint</span>
          </div>
          <p className="text-white/25 text-sm text-center">
            Платформа для обучения программированию и английскому языку
          </p>
          <div className="flex items-center gap-6 text-sm text-white/30">
            <a href="#features" className="hover:text-white/60 transition-colors">Возможности</a>
            <a href="#tracks"   className="hover:text-white/60 transition-colors">Курсы</a>
            <a href="#faq"      className="hover:text-white/60 transition-colors">FAQ</a>
          </div>
        </div>
      </footer>

    </div>
  )
}