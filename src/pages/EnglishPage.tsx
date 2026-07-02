import { useState, useCallback } from 'react'
import { useVocabulary } from '../hooks/useVocabulary'
import { useUserStore }  from '../store/userStore'
import { supabase }      from '../lib/supabase'
import FlashCard         from '../components/ui/FlashCard'
import XpPopup           from '../components/ui/XpPopup'
import type { Word }     from '../lib/vocabulary'

type Mode = 'menu' | 'cards' | 'done'

export default function EnglishPage() {
  const { profile, updateProfile } = useUserStore()
  const { loading, getDueWords, answerCard } = useVocabulary()

  const [mode,       setMode]       = useState<Mode>('menu')
  const [queue,      setQueue]      = useState<Word[]>([])
  const [current,    setCurrent]    = useState(0)
  const [correct,    setCorrect]    = useState(0)
  const [showXp,     setShowXp]     = useState(false)
  const [xpAmount,   setXpAmount]   = useState(0)

  const dueWords = getDueWords()

  const startSession = () => {
    setQueue(dueWords)
    setCurrent(0)
    setCorrect(0)
    setMode('cards')
  }

  const handleAnswer = useCallback(async (isCorrect: boolean, fast: boolean) => {
    const word = queue[current]
    if (!word) return

    await answerCard(word.id, isCorrect, fast)
    if (isCorrect) setCorrect(c => c + 1)

    // Небольшая задержка перед следующей карточкой
    await new Promise(r => setTimeout(r, 600))

    if (current + 1 >= queue.length) {
      // Сессия завершена — начисляем XP
      const earned = Math.round((correct + (isCorrect ? 1 : 0)) * 8)
      if (earned > 0 && profile) {
        const newXp    = (profile.xp_total    ?? 0) + earned
        const newCoins = (profile.flint_coins ?? 0) + Math.floor(earned / 3)
        await supabase
          .from('profiles')
          .update({ xp_total: newXp, flint_coins: newCoins })
          .eq('id', profile.id)
        updateProfile({ xp_total: newXp, flint_coins: newCoins })
        setXpAmount(earned)
        setShowXp(true)
      }
      setMode('done')
    } else {
      setCurrent(c => c + 1)
    }
  }, [queue, current, correct, answerCard, profile, updateProfile])

  if (profile?.english_level === 'skip') {
    return (
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">English Track</h1>
        <div className="mt-12 text-center bg-white/5 border border-white/10 rounded-2xl p-12">
          <p className="text-4xl mb-4">🇬🇧</p>
          <p className="text-xl font-semibold mb-2">English Track выключен</p>
          <p className="text-white/40 text-sm">Ты пропустил английский при онбординге.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {showXp && <XpPopup xp={xpAmount} onDone={() => setShowXp(false)} />}

      {/* Заголовок */}
      <div>
        <h1 className="text-3xl font-bold mb-1">English Track</h1>
        <p className="text-white/40">
          Уровень: <span className="text-white/70">{profile?.english_level}</span> ·
          Слов на сегодня: <span className="text-brand-violet">{dueWords.length}</span>
        </p>
      </div>

      {mode === 'menu' && (
        <div className="grid grid-cols-3 gap-5">

          {/* Карточки */}
          <div className="col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🃏</span>
              <div>
                <p className="font-semibold text-lg">Словарные карточки</p>
                <p className="text-white/40 text-sm">Интервальное повторение · SM-2 алгоритм</p>
              </div>
            </div>

            {loading ? (
              <div className="text-white/30 text-sm">Загружаем карточки...</div>
            ) : dueWords.length === 0 ? (
              <div className="bg-brand-mint/10 border border-brand-mint/20 rounded-xl p-4">
                <p className="text-brand-mint font-medium">✓ На сегодня всё!</p>
                <p className="text-white/40 text-sm mt-1">Следующие карточки появятся завтра</p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl font-bold text-brand-violet">{dueWords.length}</span>
                  <span className="text-white/40 text-sm">карточек ждут тебя</span>
                </div>
                <button
                  onClick={startSession}
                  className="w-full py-3 bg-brand-violet hover:bg-violet-500 rounded-xl font-semibold transition-all active:scale-95"
                >
                  Начать сессию →
                </button>
              </>
            )}
          </div>

          {/* Статистика */}
          <div className="space-y-3">
            {[
              { label: 'Всего слов',  value: dueWords.length, icon: '📚' },
              { label: 'Уровень',     value: profile?.english_level ?? '—', icon: '🎯' },
              { label: 'XP за слово', value: '~8 XP',         icon: '⭐' },
            ].map(s => (
              <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
                <span className="text-2xl">{s.icon}</span>
                <div>
                  <p className="font-semibold">{s.value}</p>
                  <p className="text-white/40 text-xs">{s.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Coming soon */}
          <div className="col-span-3 grid grid-cols-3 gap-4">
            {[
              { icon: '🎧', title: 'Аудирование',         desc: 'Слушай и понимай живую речь'   },
              { icon: '💬', title: 'Диалог-симулятор',    desc: 'Практикуй разговорный English'  },
              { icon: '✍️', title: 'Грамматика',          desc: 'Правила в контексте, не в таблицах' },
            ].map(item => (
              <div key={item.title} className="bg-white/3 border border-white/5 rounded-2xl p-5 opacity-50">
                <span className="text-3xl block mb-3">{item.icon}</span>
                <p className="font-semibold mb-1">{item.title}</p>
                <p className="text-white/40 text-sm">{item.desc}</p>
                <span className="text-xs text-white/20 mt-3 block">Скоро</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === 'cards' && queue[current] && (
        <div className="max-w-lg mx-auto">
          {/* Прогресс */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-violet rounded-full transition-all duration-500"
                style={{ width: `${(current / queue.length) * 100}%` }}
              />
            </div>
            <span className="text-white/40 text-sm flex-shrink-0">
              {current + 1} / {queue.length}
            </span>
          </div>

          <FlashCard
            word={queue[current]}
            onAnswer={handleAnswer}
          />
        </div>
      )}

      {mode === 'done' && (
        <div className="max-w-lg mx-auto text-center space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-10">
            <p className="text-5xl mb-4">🎉</p>
            <h2 className="text-2xl font-bold mb-2">Сессия завершена!</h2>
            <p className="text-white/40 mb-6">
              Правильно: <span className="text-brand-mint font-bold">{correct}</span> из{' '}
              <span className="font-bold">{queue.length}</span>
            </p>

            {/* Результат */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { label: 'Правильно', value: correct,               color: 'text-brand-mint'   },
                { label: 'Ошибок',   value: queue.length - correct, color: 'text-red-400'       },
                { label: 'XP',       value: `+${xpAmount}`,         color: 'text-brand-violet'  },
              ].map(s => (
                <div key={s.label} className="bg-white/5 rounded-xl p-3">
                  <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                  <p className="text-white/40 text-xs">{s.label}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setMode('menu')}
              className="w-full py-3 bg-brand-violet hover:bg-violet-500 rounded-xl font-semibold transition-all"
            >
              Вернуться к меню
            </button>
          </div>
        </div>
      )}

    </div>
  )
}