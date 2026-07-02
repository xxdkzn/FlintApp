import { useState, useRef, useCallback } from 'react'
import { useParams, useNavigate }         from 'react-router-dom'
import Editor                             from '@monaco-editor/react'
import type * as Monaco                   from 'monaco-editor'
import { lessons }                        from '../lib/lessons'
import { supabase }                       from '../lib/supabase'
import { useUserStore }                   from '../store/userStore'
import { useLessonProgress }              from '../hooks/useLessonProgress'
import { useNotifications }               from '../hooks/useNotifications'
import TheoryBlock                        from '../components/ui/TheoryBlock'
import XpPopup                            from '../components/ui/XpPopup'

type Tab    = 'theory' | 'practice'
type Status = 'idle' | 'running' | 'success' | 'error'

interface TestResult {
  description: string
  passed:      boolean
}

// ─── Умный движок проверки ─────────────────────────────────────────
function check(code: string, id: string): TestResult[] {
  const R: TestResult[] = []

  // Вспомогательные функции
  const has    = (p: RegExp) => p.test(code)
  const count  = (p: RegExp) => (code.match(p) ?? []).length
  const add    = (desc: string, cond: boolean) => R.push({ description: desc, passed: cond })
  const lines  = code.split('\n').map(l => l.trim()).filter(Boolean)
  const noComments = lines.filter(l => !l.startsWith('#') && !l.startsWith('//')).join('\n')

  switch (id) {

    // ── Python ──────────────────────────────────────────────────────

    case 'py-01':
      add('name содержит строку',
        has(/name\s*=\s*["'].+["']/))
      add('age содержит число',
        has(/age\s*=\s*-?\d+/))
      add('is_developer = True или False',
        has(/is_developer\s*=\s*(True|False)/))
      add('Используется print() минимум 3 раза',
        count(/print\s*\(/g) >= 3)
      break

    case 'py-02':
      add('Определена функция classify_number',
        has(/def\s+classify_number\s*\(/))
      add('Возвращает "positive" для положительных',
        has(/return\s+["']positive["']/))
      add('Возвращает "negative" для отрицательных',
        has(/return\s+["']negative["']/))
      add('Возвращает "zero" для нуля',
        has(/return\s+["']zero["']/))
      break

    case 'py-03':
      add('Определена функция sum_list',
        has(/def\s+sum_list\s*\(/))
      add('Есть цикл for или while',
        has(/\bfor\b|\bwhile\b/))
      add('Есть накопление суммы',
        has(/total\s*\+=|total\s*=\s*total\s*\+|result\s*\+=|s\s*\+=/))
      add('Возвращает результат',
        has(/return\s+\w+/))
      break

    case 'py-04':
      add('Определена функция calculate_bmi',
        has(/def\s+calculate_bmi\s*\(/))
      add('Вычисляется BMI (деление и степень)',
        has(/weight\s*\/\s*height|bmi\s*=/) && has(/\*\*\s*2|height\s*\*\s*height/))
      add('Возвращает результат для нормы',
        has(/['"](Норма|Normal|норма)['"]/))
      add('Все три случая обработаны',
        has(/18\.?5/) && has(/25/))
      break

    case 'py-05':
      add('Определена функция process_grades',
        has(/def\s+process_grades\s*\(/))
      add('Находит максимум',
        has(/\bmax\s*\(/) || has(/highest\s*=.*max/))
      add('Считает среднее',
        has(/sum\s*\(|average\s*=/) && has(/len\s*\(/))
      add('Фильтрует прошедших (>= 60)',
        has(/60/) && (has(/>=\s*60/) || has(/60\s*<=/)))
      break

    case 'py-06':
      add('Определена функция count_words',
        has(/def\s+count_words\s*\(/))
      add('Разбивает текст на слова',
        has(/\.split\s*\(\s*\)/) || has(/\.split\s*\(\s*['" ]/))
      add('Приводит к нижнему регистру',
        has(/\.lower\s*\(\)/))
      add('Подсчитывает вхождения',
        has(/\bget\s*\(|counts\s*\[|\bcount\b/))
      break

    case 'py-07':
      add('Определён класс BankAccount',
        has(/class\s+BankAccount/))
      add('Конструктор __init__ с balance',
        has(/def\s+__init__/) && has(/self\.balance/))
      add('Метод deposit увеличивает баланс',
        has(/def\s+deposit/) && has(/self\.balance\s*\+=|self\.balance\s*=\s*self\.balance\s*\+/))
      add('Метод withdraw проверяет баланс',
        has(/def\s+withdraw/) && has(/return\s+True/) && has(/return\s+False/))
      break

    case 'py-08':
      add('Есть блок try',
        has(/\btry\s*:/))
      add('Деление a на b',
        has(/a\s*\/\s*b/) || has(/return\s*a\s*\/\s*b/))
      add('Обработка ZeroDivisionError',
        has(/ZeroDivisionError/))
      add('Обработка некорректных типов',
        has(/TypeError|except\s+\(.*TypeError/) || has(/except\s+Exception/))
      break

    // ── JavaScript ──────────────────────────────────────────────────

    case 'js-01':
      add('Объявлен const username со строкой',
        has(/const\s+username\s*=\s*["'].+["']/))
      add('Объявлен let score с числом',
        has(/let\s+score\s*=\s*-?\d+/))
      add('Объявлен const isLoggedIn с boolean',
        has(/const\s+isLoggedIn\s*=\s*(true|false)/))
      add('Используется typeof минимум 3 раза',
        count(/\btypeof\b/g) >= 3)
      break

    case 'js-02':
      add('Определена function square',
        has(/function\s+square\s*\(/) && (has(/\*\*\s*2|n\s*\*\s*n|\bn\b.*\*.*\bn\b/)))
      add('Стрелочная функция isEven с %',
        has(/const\s+isEven\s*=/) && has(/%\s*2/) && has(/===?\s*0|!.*%.*2/))
      add('Стрелочная функция getInitials',
        has(/const\s+getInitials\s*=/) && has(/\[0\]/) && (has(/`\${/) || has(/\+/) || has(/\./)))
      break

    case 'js-03':
      add('Используется .filter()',
        has(/\.filter\s*\(/))
      add('Используется .map()',
        has(/\.map\s*\(/))
      add('Используется .reduce()',
        has(/\.reduce\s*\(/))
      add('Фильтруется по inStock',
        has(/inStock/) && has(/\.filter/))
      break

    case 'js-04':
      add('async функция getUsername',
        has(/async\s+function\s+getUsername/))
      add('await fetchUser',
        has(/await\s+fetchUser\s*\(/))
      add('try / catch для ошибок',
        has(/try\s*\{/) && has(/catch\s*\(/))
      add('Возвращает строку с именем и ролью',
        (has(/name\s*}|\.name/) || has(/Имя/)) && (has(/role\s*}|\.role/) || has(/Роль/)))
      break

    case 'js-05':
      add('Деструктуризация объекта',
        has(/\{\s*\w+.*\}\s*=|\(\s*\{\s*\w+/))
      add('Фильтрует Engineering с зарплатой',
        has(/Engineering/) && has(/salary|90000/))
      add('Spread оператор для копии',
        has(/\.\.\.\w+/))
      add('Добавляет поле bonus',
        has(/bonus/) && has(/salary.*0\.1|0\.1.*salary/))
      break

    // ── HTML / CSS ──────────────────────────────────────────────────

    case 'fe-01':
      add('Семантический тег <header>',   has(/<header[\s>]/i))
      add('Тег навигации <nav>',          has(/<nav[\s>]/i))
      add('Главный заголовок <h1>',       has(/<h1[\s>]/i))
      add('Список <ul> с пунктами <li>',  has(/<ul[\s>]/i) && has(/<li[\s>]/i))
      add('Тег <footer>',                 has(/<footer[\s>]/i))
      break

    case 'fe-02':
      add('Текстовое поле',               has(/type\s*=\s*["']text["']/i))
      add('Email поле',                   has(/type\s*=\s*["']email["']/i))
      add('Поле пароля',                  has(/type\s*=\s*["']password["']/i))
      add('Выпадающий список <select>',   has(/<select[\s>]/i))
      add('Чекбокс',                      has(/type\s*=\s*["']checkbox["']/i))
      add('Кнопка отправки',              has(/type\s*=\s*["']submit["']/i))
      break

    case 'fe-03':
      add('display: flex на navbar',      has(/\.navbar[^}]*display\s*:\s*flex/is) || (has(/\.navbar/) && has(/display\s*:\s*flex/i)))
      add('justify-content используется', has(/justify-content\s*:/i))
      add('align-items используется',     has(/align-items\s*:/i))
      add('gap для отступов',             has(/\bgap\s*:/i))
      break

    default:
      R.push({ description: 'Задание выполнено', passed: noComments.length > 30 })
  }

  return R
}
// ───────────────────────────────────────────────────────────────────

const levelNames      = ['Spark', 'Flame', 'Bolt', 'Crystal', 'Nova']
const levelThresholds = [0, 500, 2000, 5000, 12000]

function getLevelIndex(xp: number) {
  let level = 0
  for (let i = levelThresholds.length - 1; i >= 0; i--) {
    if (xp >= levelThresholds[i]) { level = i; break }
  }
  return level
}

export default function LessonPage() {
  const { id }     = useParams<{ id: string }>()
  const navigate   = useNavigate()
  const { profile, updateProfile } = useUserStore()
  const { markCompleted }          = useLessonProgress()
  const { notifyAchievement, notifyLevelUp } = useNotifications()

  const lesson = id ? lessons[id] : null

  const [tab,         setTab]         = useState<Tab>('theory')
  const [code,        setCode]        = useState(lesson?.starterCode ?? '')
  const [status,      setStatus]      = useState<Status>('idle')
  const [results,     setResults]     = useState<TestResult[]>([])
  const [hintIdx,     setHintIdx]     = useState(0)
  const [showHint,    setShowHint]    = useState(false)
  const [xpAwarded,   setXpAwarded]   = useState(false)
  const [showXp,      setShowXp]      = useState(false)
  const [attempts,    setAttempts]    = useState(0)
  const editorRef = useRef<Monaco.editor.IStandaloneCodeEditor | null>(null)

  const allPassed = results.length > 0 && results.every(r => r.passed)

  const runTests = useCallback(async () => {
    if (!lesson) return
    setStatus('running')
    setResults([])
    setAttempts(a => a + 1)

    await new Promise(r => setTimeout(r, 500))

    const res    = check(code, lesson.id)
    const passed = res.every(r => r.passed)

    setResults(res)
    setStatus(passed ? 'success' : 'error')
    if (passed) setTab('practice')

    // Начисляем XP
    if (passed && !xpAwarded && profile) {
      const newXp    = (profile.xp_total    ?? 0) + lesson.xp
      const newCoins = (profile.flint_coins ?? 0) + Math.floor(lesson.xp / 2)

      await supabase
        .from('profiles')
        .update({ xp_total: newXp, flint_coins: newCoins })
        .eq('id', profile.id)

      await supabase
        .from('progress_logs')
        .insert({
          user_id:    profile.id,
          lesson_id:  lesson.id,
          track:      lesson.track,
          status:     'completed',
          score:      100,
          xp_earned:  lesson.xp,
        })

      // Проверка повышения уровня
      const oldLevel = getLevelIndex(profile.xp_total ?? 0)
      const newLevel = getLevelIndex(newXp)
      if (newLevel > oldLevel) notifyLevelUp(levelNames[newLevel])

      notifyAchievement(`Урок: ${lesson.title}`, lesson.xp)
      updateProfile({ xp_total: newXp, flint_coins: newCoins })
      markCompleted(lesson.id, lesson.xp)
      setXpAwarded(true)
      setShowXp(true)
    }
  }, [lesson, code, xpAwarded, profile, updateProfile, markCompleted, notifyAchievement, notifyLevelUp])

  const nextHint = () => {
    if (!lesson) return
    const next = Math.min(hintIdx + 1, lesson.hints.length)
    setHintIdx(next)
    setShowHint(true)
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-4xl">🔍</p>
          <p className="text-white/60 text-lg">Урок не найден</p>
          <button
            onClick={() => navigate('/learn')}
            className="px-5 py-2.5 bg-brand-violet rounded-xl text-sm font-medium"
          >
            ← К урокам
          </button>
        </div>
      </div>
    )
  }

  const monacoLang =
    lesson.language === 'python'     ? 'python'
    : lesson.language === 'html'    ? 'html'
    : lesson.language === 'css'     ? 'css'
    : 'javascript'

  const passedCount = results.filter(r => r.passed).length

  return (
    <div className="h-screen flex flex-col bg-[#0F0E17] overflow-hidden">
      {showXp && <XpPopup xp={lesson.xp} onDone={() => setShowXp(false)} />}

      {/* Топ-бар */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-white/5 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/learn')}
            className="text-white/40 hover:text-white text-sm transition-colors flex items-center gap-1.5"
          >
            ← Назад
          </button>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold">{lesson.title}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-brand-amber/10 text-brand-amber border border-brand-amber/20">
              +{lesson.xp} XP
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-white/30 font-mono">
              {lesson.language}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Счётчик попыток */}
          {attempts > 0 && (
            <span className="text-xs text-white/30">
              Попыток: {attempts}
            </span>
          )}

          {/* Подсказка */}
          {lesson.hints.length > 0 && (
            <button
              onClick={nextHint}
              disabled={hintIdx >= lesson.hints.length}
              className="text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/10 text-white/40 hover:text-brand-amber hover:border-brand-amber/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              💡 {hintIdx > 0 ? `${hintIdx}/${lesson.hints.length}` : 'Подсказка'}
            </button>
          )}

          {/* Запуск */}
          <button
            onClick={runTests}
            disabled={status === 'running'}
            className="flex items-center gap-2 px-5 py-2 bg-brand-violet hover:bg-violet-500 disabled:opacity-50 rounded-xl text-sm font-semibold transition-all active:scale-95"
          >
            {status === 'running'
              ? <><span className="animate-spin inline-block">↻</span> Проверка...</>
              : <>▶ Запустить</>
            }
          </button>
        </div>
      </header>

      {/* Подсказка */}
      {showHint && hintIdx > 0 && (
        <div className="flex items-start gap-3 mx-6 mt-3 bg-brand-amber/8 border border-brand-amber/20 rounded-xl px-4 py-3 flex-shrink-0">
          <span className="text-brand-amber text-sm flex-shrink-0">💡</span>
          <p className="text-sm text-brand-amber/80 flex-1">{lesson.hints[hintIdx - 1]}</p>
          <button onClick={() => setShowHint(false)} className="text-white/20 hover:text-white/50 text-xs transition-colors">✕</button>
        </div>
      )}

      {/* Основная область */}
      <div className="flex-1 flex overflow-hidden">

        {/* Левая панель */}
        <div className="w-96 flex-shrink-0 flex flex-col border-r border-white/5">

          {/* Табы */}
          <div className="flex border-b border-white/5 flex-shrink-0">
            {(['theory', 'practice'] as Tab[]).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-3 text-xs font-medium transition-colors relative ${
                  tab === t ? 'text-white' : 'text-white/30 hover:text-white/60'
                }`}
              >
                {t === 'theory' ? '📖 Теория' : '🎯 Задание'}
                {tab === t && (
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-brand-violet" />
                )}
                {/* Индикатор результата на вкладке задания */}
                {t === 'practice' && results.length > 0 && (
                  <span className={`ml-1.5 text-2xs px-1.5 py-0.5 rounded-full ${
                    allPassed
                      ? 'bg-brand-mint/20 text-brand-mint'
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {passedCount}/{results.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Контент */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {tab === 'theory' ? (
              <>
                <h2 className="text-base font-semibold">{lesson.title}</h2>
                <p className="text-white/50 text-sm">{lesson.description}</p>
                {lesson.theory.blocks.map((block, i) => (
                  <TheoryBlock key={i} block={block} />
                ))}
                <button
                  onClick={() => setTab('practice')}
                  className="w-full py-2.5 bg-brand-violet/15 hover:bg-brand-violet/25 border border-brand-violet/25 rounded-xl text-sm font-medium text-brand-violet transition-colors"
                >
                  К заданию →
                </button>
              </>
            ) : (
              <>
                <div>
                  <h2 className="text-base font-semibold mb-1">Задание</h2>
                  <p className="text-white/50 text-sm leading-relaxed">{lesson.description}</p>
                </div>

                {/* Результаты тестов */}
                {results.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-white/40 uppercase tracking-wider">
                        Тесты
                      </p>
                      <span className={`text-xs font-medium ${
                        allPassed ? 'text-brand-mint' : 'text-white/40'
                      }`}>
                        {passedCount} / {results.length}
                      </span>
                    </div>

                    {results.map((r, i) => (
                      <div
                        key={i}
                        className={`flex items-start gap-2.5 p-3 rounded-xl text-sm transition-all ${
                          r.passed
                            ? 'bg-brand-mint/8 border border-brand-mint/20'
                            : 'bg-red-500/8 border border-red-500/20'
                        }`}
                      >
                        <span className="flex-shrink-0 mt-0.5">
                          {r.passed ? '✅' : '❌'}
                        </span>
                        <span className={r.passed ? 'text-brand-mint/80' : 'text-red-400/80'}>
                          {r.description}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Подсказка при ошибках */}
                {status === 'error' && attempts >= 2 && !showHint && (
                  <div className="bg-brand-amber/8 border border-brand-amber/15 rounded-xl p-3">
                    <p className="text-xs text-brand-amber/80">
                      Застрял? Нажми «Подсказка» вверху — мы дадим намёк 💡
                    </p>
                  </div>
                )}

                {/* Успех */}
                {allPassed && (
                  <div className="bg-brand-mint/8 border border-brand-mint/25 rounded-2xl p-5 text-center">
                    <p className="text-3xl mb-2">🎉</p>
                    <p className="font-semibold text-brand-mint mb-1">Урок пройден!</p>
                    <p className="text-xs text-white/40 mb-4">
                      {xpAwarded ? `+${lesson.xp} XP начислено` : 'Следующий урок разблокирован'}
                    </p>
                    <button
                      onClick={() => navigate('/learn')}
                      className="w-full py-2 bg-brand-mint/15 hover:bg-brand-mint/25 border border-brand-mint/25 rounded-xl text-sm font-medium text-brand-mint transition-colors"
                    >
                      Следующий урок →
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Monaco Editor */}
        <div className="flex-1 flex flex-col overflow-hidden">

          {/* Шапка редактора */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#1a1830] border-b border-white/5 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/50"    />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50"  />
              </div>
              <span className="text-white/25 text-xs font-mono">
                {lesson.id}.{lesson.language === 'python' ? 'py' : lesson.language === 'html' ? 'html' : 'js'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {status === 'success' && (
                <span className="text-xs text-brand-mint">✓ Все тесты пройдены</span>
              )}
              {status === 'error' && (
                <span className="text-xs text-red-400">
                  ✗ {results.filter(r => !r.passed).length} тест(а) не пройдено
                </span>
              )}
              <button
                onClick={() => {
                  setCode(lesson.starterCode)
                  setResults([])
                  setStatus('idle')
                  setAttempts(0)
                  setHintIdx(0)
                  setShowHint(false)
                }}
                className="text-xs text-white/20 hover:text-white/50 transition-colors px-2 py-1 rounded hover:bg-white/5"
              >
                Сброс
              </button>
            </div>
          </div>

          {/* Редактор */}
          <div className="flex-1">
            <Editor
              height="100%"
              language={monacoLang}
              value={code}
              onChange={v => { setCode(v ?? ''); if (status !== 'idle') setStatus('idle') }}
              onMount={editor => { editorRef.current = editor }}
              theme="vs-dark"
              options={{
                fontSize:                14,
                fontFamily:              "'JetBrains Mono', 'Fira Code', monospace",
                fontLigatures:           true,
                minimap:                 { enabled: false },
                scrollBeyondLastLine:    false,
                lineNumbers:             'on',
                renderLineHighlight:     'line',
                padding:                 { top: 16, bottom: 16 },
                tabSize:                 4,
                wordWrap:                'on',
                smoothScrolling:         true,
                cursorBlinking:          'smooth',
                cursorSmoothCaretAnimation: 'on',
                bracketPairColorization: { enabled: true },
                suggest:                 { showKeywords: true },
                quickSuggestions:        true,
                formatOnPaste:           true,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}