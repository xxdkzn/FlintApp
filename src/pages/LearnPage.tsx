import { useNavigate }         from 'react-router-dom'
import { useUserStore }        from '../store/userStore'
import { useLessonProgress }   from '../hooks/useLessonProgress'

const tracks = {
  python: {
    icon: '🐍', name: 'Python Track', color: 'brand-violet',
    lessons: [
      { id: 'py-01', title: 'Переменные и типы',    desc: 'str, int, float, bool',     xp: 40 },
      { id: 'py-02', title: 'Условия if / else',     desc: 'Ветвление программы',       xp: 50 },
      { id: 'py-03', title: 'Циклы for и while',     desc: 'Итерации и повторения',     xp: 60 },
      { id: 'py-04', title: 'Функции',               desc: 'def, return, параметры',    xp: 70 },
      { id: 'py-05', title: 'Списки',                desc: 'Массивы данных',            xp: 75 },
      { id: 'py-06', title: 'Словари',               desc: 'Ключ — значение',           xp: 80 },
      { id: 'py-07', title: 'Классы и ООП',          desc: 'Объектно-ориентированный',  xp: 90 },
      { id: 'py-08', title: 'Обработка ошибок',      desc: 'try / except / finally',    xp: 85 },
    ],
  },
  javascript: {
    icon: '⚡', name: 'JavaScript Track', color: 'brand-amber',
    lessons: [
      { id: 'js-01', title: 'Переменные JS',          desc: 'let, const, типы',          xp: 40 },
      { id: 'js-02', title: 'Функции и стрелки',      desc: 'function vs arrow',         xp: 55 },
      { id: 'js-03', title: 'Массивы и методы',       desc: 'map, filter, reduce',       xp: 70 },
      { id: 'js-04', title: 'async / await',          desc: 'Промисы и асинхронность',   xp: 90 },
      { id: 'js-05', title: 'Объекты и деструктура',  desc: 'Spread, rest, деструктура', xp: 65 },
    ],
  },
  frontend: {
    icon: '🌐', name: 'Frontend Track', color: 'brand-mint',
    lessons: [
      { id: 'fe-01', title: 'HTML — структура',  desc: 'Семантические теги',      xp: 40 },
      { id: 'fe-02', title: 'HTML — Формы',      desc: 'input, select, label',    xp: 55 },
      { id: 'fe-03', title: 'CSS — Flexbox',     desc: 'Современная раскладка',   xp: 65 },
    ],
  },
}

type TrackKey = keyof typeof tracks

export default function LearnPage() {
  const navigate              = useNavigate()
  const { profile }           = useUserStore()
  const { isCompleted, isUnlocked, loading } = useLessonProgress()

  const goal = profile?.coding_goal ?? 'explorer'

  const visibleTracks: TrackKey[] = goal === 'frontend'
    ? ['frontend', 'javascript', 'python']
    : ['python', 'javascript', 'frontend']

  return (
    <div className="max-w-5xl mx-auto space-y-10">

      <div>
        <h1 className="text-3xl font-bold mb-1">Учиться</h1>
        <p className="text-white/40">Пройди урок чтобы открыть следующий</p>
      </div>

      {visibleTracks.map(key => {
        const track   = tracks[key]
        const allIds  = track.lessons.map(l => l.id)
        const doneCount = allIds.filter(id => isCompleted(id)).length
        const totalXp   = track.lessons.reduce((s, l) => s + l.xp, 0)
        const earnedXp  = track.lessons
          .filter(l => isCompleted(l.id))
          .reduce((s, l) => s + l.xp, 0)

        return (
          <div key={key}>
            {/* Заголовок трека */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{track.icon}</span>
                <h2 className="text-lg font-semibold">{track.name}</h2>
                <span className="text-xs bg-brand-violet/20 text-brand-violet px-3 py-1 rounded-full">
                  {doneCount} / {track.lessons.length} пройдено
                </span>
              </div>
              <span className="text-xs text-white/30">
                {earnedXp} / {totalXp} XP
              </span>
            </div>

            {/* Прогресс трека */}
            {doneCount > 0 && (
              <div className="h-1 bg-white/5 rounded-full overflow-hidden mb-4">
                <div
                  className="h-full bg-gradient-to-r from-brand-violet to-brand-pink rounded-full transition-all duration-700"
                  style={{ width: `${(doneCount / track.lessons.length) * 100}%` }}
                />
              </div>
            )}

            {/* Уроки */}
            <div className="grid grid-cols-4 gap-3">
              {track.lessons.map((lesson, i) => {
                const done     = isCompleted(lesson.id)
                const unlocked = loading ? i === 0 : isUnlocked(lesson.id, allIds)
                const locked   = !unlocked

                return (
                  <button
                    key={lesson.id}
                    disabled={locked}
                    onClick={() => navigate(`/lesson/${lesson.id}`)}
                    className={`p-4 rounded-2xl border text-left transition-all group relative ${
                      done
                        ? 'border-brand-mint/30 bg-brand-mint/8 hover:bg-brand-mint/12'
                        : locked
                        ? 'border-white/5 bg-white/2 opacity-35 cursor-not-allowed'
                        : 'border-white/10 bg-white/5 hover:border-brand-violet/50 hover:bg-brand-violet/5 active:scale-[0.98]'
                    }`}
                  >
                    {/* Номер / статус */}
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold ${
                        done    ? 'bg-brand-mint/20 text-brand-mint'
                        : locked ? 'bg-white/5 text-white/20'
                        :          'bg-brand-violet/20 text-brand-violet'
                      }`}>
                        {done ? '✓' : locked ? '🔒' : i + 1}
                      </div>
                      <span className={`text-xs font-medium ${
                        done ? 'text-brand-mint' : 'text-brand-amber'
                      }`}>
                        {done ? 'Готово' : `+${lesson.xp}`}
                      </span>
                    </div>

                    <p className="text-sm font-semibold mb-1 leading-tight">
                      {lesson.title}
                    </p>
                    <p className="text-xs text-white/35 leading-relaxed">
                      {lesson.desc}
                    </p>

                    {/* Стрелка на незаблокированных */}
                    {unlocked && !done && (
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-white/30 text-xs">
                        →
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}

      {/* English */}
      {profile?.english_level !== 'skip' && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🇬🇧</span>
            <h2 className="text-lg font-semibold">English Track</h2>
            <span className="text-xs bg-brand-mint/20 text-brand-mint px-3 py-1 rounded-full">
              {profile?.english_level}
            </span>
          </div>
          <button
            onClick={() => navigate('/english')}
            className="w-full bg-white/5 border border-white/10 hover:border-brand-mint/30 hover:bg-brand-mint/5 rounded-2xl p-5 text-left transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 bg-brand-mint/10 rounded-xl flex items-center justify-center text-2xl">
              🃏
            </div>
            <div className="flex-1">
              <p className="font-semibold">Словарные карточки</p>
              <p className="text-white/40 text-sm mt-0.5">
                Интервальное повторение · SM-2 · ~8 XP за слово
              </p>
            </div>
            <span className="text-white/20 group-hover:text-white/50 transition-colors">→</span>
          </button>
        </div>
      )}
    </div>
  )
}