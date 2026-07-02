import { useState }            from 'react'
import { useUserStore }        from '../store/userStore'
import { supabase }            from '../lib/supabase'
import { codePuzzles, debugCases } from '../lib/puzzles'
import CodePuzzleGame          from '../components/ui/CodePuzzleGame'
import DebugGame               from '../components/ui/DebugGame'
import XpPopup                 from '../components/ui/XpPopup'

type Mode    = 'menu' | 'puzzle' | 'debug'
type SubMode = 'playing' | 'done'

export default function PuzzlePage() {
  const { profile, updateProfile } = useUserStore()

  const [mode,       setMode]       = useState<Mode>('menu')
  const [subMode,    setSubMode]    = useState<SubMode>('playing')
  const [puzzleIdx,  setPuzzleIdx]  = useState(0)
  const [debugIdx,   setDebugIdx]   = useState(0)
  const [showXp,     setShowXp]     = useState(false)
  const [xpAmount,   setXpAmount]   = useState(0)

  const currentPuzzle = codePuzzles[puzzleIdx]
  const currentDebug  = debugCases[debugIdx]

  const awardXp = async (amount: number, lessonId: string) => {
    if (!profile || amount === 0) return
    const newXp    = (profile.xp_total    ?? 0) + amount
    const newCoins = (profile.flint_coins ?? 0) + Math.floor(amount / 3)

    await supabase
      .from('profiles')
      .update({ xp_total: newXp, flint_coins: newCoins })
      .eq('id', profile.id)

    // Сохраняем в progress_logs — теперь аналитика видит
    await supabase
      .from('progress_logs')
      .insert({
        user_id:    profile.id,
        lesson_id:  lessonId,
        track:      'coding',
        status:     'completed',
        score:      100,
        xp_earned:  amount,
      })

    updateProfile({ xp_total: newXp, flint_coins: newCoins })
    setXpAmount(amount)
    setShowXp(true)
  }

  const handlePuzzleSolve = async (correct: boolean) => {
    if (correct) await awardXp(currentPuzzle.xp, currentPuzzle.id)
    setSubMode('done')
  }

  const handleDebugSolve = async (found: number) => {
    const total  = currentDebug.bugs.length
    const earned = Math.round((found / total) * currentDebug.xp)
    await awardXp(earned, currentDebug.id)
    setSubMode('done')
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {showXp && <XpPopup xp={xpAmount} onDone={() => setShowXp(false)} />}

      {/* Заголовок */}
      <div>
        <h1 className="text-3xl font-bold mb-1">Мини-игры</h1>
        <p className="text-white/40">Нестандартные форматы — учись играя</p>
      </div>

      {/* Меню */}
      {mode === 'menu' && (
        <div className="grid grid-cols-2 gap-6">

          {/* Code Puzzle */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-brand-violet/20 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
                🧩
              </div>
              <div>
                <h2 className="text-lg font-bold">Code Puzzle</h2>
                <p className="text-white/40 text-sm mt-0.5">
                  Собери программу из перемешанных строк
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {codePuzzles.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => { setPuzzleIdx(i); setMode('puzzle'); setSubMode('playing') }}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-brand-violet/10 border border-white/5 hover:border-brand-violet/30 transition-all text-left group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-white/30 text-sm font-mono w-5">#{i + 1}</span>
                    <div>
                      <p className="text-sm font-medium">{p.title}</p>
                      <p className="text-white/30 text-xs">{p.blocks.length} блоков</p>
                    </div>
                  </div>
                  <span className="text-xs text-brand-amber font-medium">+{p.xp} XP</span>
                </button>
              ))}
            </div>
          </div>

          {/* Detective Debugging */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-brand-amber/20 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
                🔍
              </div>
              <div>
                <h2 className="text-lg font-bold">Detective Debugging</h2>
                <p className="text-white/40 text-sm mt-0.5">
                  Найди баги в коде — как настоящий детектив
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {debugCases.map((d, i) => (
                <button
                  key={d.id}
                  onClick={() => { setDebugIdx(i); setMode('debug'); setSubMode('playing') }}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-brand-amber/10 border border-white/5 hover:border-brand-amber/30 transition-all text-left group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-white/30 text-sm font-mono w-5">#{i + 1}</span>
                    <div>
                      <p className="text-sm font-medium">{d.title}</p>
                      <p className="text-white/30 text-xs">{d.bugs.length} бага · {d.language}</p>
                    </div>
                  </div>
                  <span className="text-xs text-brand-amber font-medium">+{d.xp} XP</span>
                </button>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Code Puzzle */}
      {mode === 'puzzle' && (
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setMode('menu')}
              className="text-white/40 hover:text-white text-sm transition-colors"
            >
              ← Назад
            </button>
            <div className="h-4 w-px bg-white/10" />
            <div>
              <p className="font-semibold">{currentPuzzle.title}</p>
              <p className="text-white/40 text-xs">{currentPuzzle.description}</p>
            </div>
            <span className="ml-auto text-sm text-brand-amber font-medium">
              +{currentPuzzle.xp} XP
            </span>
          </div>

          <CodePuzzleGame
            puzzle={currentPuzzle}
            onSolve={handlePuzzleSolve}
          />

          {subMode === 'done' && (
            <div className="flex gap-3 mt-6">
              {puzzleIdx < codePuzzles.length - 1 && (
                <button
                  onClick={() => {
                    setPuzzleIdx(i => i + 1)
                    setSubMode('playing')
                  }}
                  className="flex-1 py-3 bg-brand-violet hover:bg-violet-500 rounded-xl font-semibold text-sm transition-all"
                >
                  Следующий пазл →
                </button>
              )}
              <button
                onClick={() => setMode('menu')}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold text-sm transition-all"
              >
                К списку
              </button>
            </div>
          )}
        </div>
      )}

      {/* Detective Debug */}
      {mode === 'debug' && (
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setMode('menu')}
              className="text-white/40 hover:text-white text-sm transition-colors"
            >
              ← Назад
            </button>
            <div className="h-4 w-px bg-white/10" />
            <div>
              <p className="font-semibold">{currentDebug.title}</p>
              <p className="text-white/40 text-xs">
                Найди {currentDebug.bugs.length} бага
              </p>
            </div>
            <span className="ml-auto text-sm text-brand-amber font-medium">
              до +{currentDebug.xp} XP
            </span>
          </div>

          <DebugGame
            debugCase={currentDebug}
            onSolve={handleDebugSolve}
          />

          {subMode === 'done' && (
            <div className="flex gap-3 mt-6">
              {debugIdx < debugCases.length - 1 && (
                <button
                  onClick={() => {
                    setDebugIdx(i => i + 1)
                    setSubMode('playing')
                  }}
                  className="flex-1 py-3 bg-brand-violet hover:bg-violet-500 rounded-xl font-semibold text-sm transition-all"
                >
                  Следующее дело →
                </button>
              )}
              <button
                onClick={() => setMode('menu')}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold text-sm transition-all"
              >
                К списку
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  )
}