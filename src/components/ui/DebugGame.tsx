import { useState } from 'react'
import type { DebugCase } from '../../lib/puzzles'

interface Props {
  debugCase: DebugCase
  onSolve:   (found: number) => void
}

export default function DebugGame({ debugCase, onSolve }: Props) {
  const [foundBugs,  setFoundBugs]  = useState<Set<number>>(new Set())
  const [submitted,  setSubmitted]  = useState(false)
  const [narrative,  setNarrative]  = useState(true)

  const toggleBug = (lineNum: number) => {
    if (submitted) return
    setFoundBugs(prev => {
      const next = new Set(prev)
      next.has(lineNum) ? next.delete(lineNum) : next.add(lineNum)
      return next
    })
  }

  const submit = () => {
    setSubmitted(true)
    const correctLines = new Set(debugCase.bugs.map(b => b.line))
    const correct = [...foundBugs].filter(l => correctLines.has(l)).length
    onSolve(correct)
  }

  const lines = debugCase.buggyCode.split('\n')
  const bugLines = new Set(debugCase.bugs.map(b => b.line))

  const allFound = debugCase.bugs.every(b => foundBugs.has(b.line))

  return (
    <div className="space-y-5">

      {/* Нарратив */}
      {narrative && (
        <div className="bg-[#1a1830] border border-brand-violet/20 rounded-2xl p-5 relative">
          <button
            onClick={() => setNarrative(false)}
            className="absolute top-3 right-3 text-white/20 hover:text-white/50 text-xs"
          >
            свернуть ✕
          </button>
          <div className="flex gap-3">
            <span className="text-2xl flex-shrink-0">🔍</span>
            <div>
              <p className="font-semibold mb-2 text-brand-violet">{debugCase.title}</p>
              <pre className="text-white/60 text-sm leading-relaxed whitespace-pre-wrap font-sans">
                {debugCase.narrative}
              </pre>
            </div>
          </div>
        </div>
      )}

      {!narrative && (
        <button
          onClick={() => setNarrative(true)}
          className="text-xs text-brand-violet/60 hover:text-brand-violet transition-colors"
        >
          🔍 Показать дело
        </button>
      )}

      {/* Инструкция */}
      <div className="flex items-center gap-2 text-sm text-white/40">
        <span>👆</span>
        <span>Нажми на строку кода чтобы отметить её как подозрительную</span>
      </div>

      {/* Код с подсветкой */}
      <div className="bg-[#1a1830] border border-white/10 rounded-2xl overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60"   />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"/>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          </div>
          <span className="text-white/20 text-xs ml-1">
            {debugCase.id}.py · найди {debugCase.bugs.length} бага
          </span>
          <span className="ml-auto text-xs text-white/30">
            Отмечено: {foundBugs.size} / {debugCase.bugs.length}
          </span>
        </div>

        <div className="p-2">
          {lines.map((line, i) => {
            const lineNum    = i + 1
            const isMarked   = foundBugs.has(lineNum)
            const isBug      = bugLines.has(lineNum)
            const isCorrect  = submitted && isMarked && isBug
            const isMissed   = submitted && !isMarked && isBug
            const isFalse    = submitted && isMarked && !isBug

            return (
              <button
                key={i}
                onClick={() => toggleBug(lineNum)}
                disabled={submitted}
                className={`w-full text-left flex items-start gap-3 px-3 py-1.5 rounded-lg transition-all group ${
                  submitted
                    ? isCorrect ? 'bg-brand-mint/15'
                    : isMissed  ? 'bg-red-500/15'
                    : isFalse   ? 'bg-orange-500/15'
                    : ''
                    : isMarked  ? 'bg-brand-violet/20 hover:bg-brand-violet/25'
                    : 'hover:bg-white/5 cursor-pointer'
                }`}
              >
                {/* Номер строки */}
                <span className={`text-xs font-mono w-5 flex-shrink-0 mt-0.5 select-none ${
                  isMarked ? 'text-brand-violet' : 'text-white/20'
                }`}>
                  {lineNum}
                </span>

                {/* Код */}
                <span className={`font-mono text-sm flex-1 text-left ${
                  submitted && isMissed ? 'text-red-400'
                  : submitted && isCorrect ? 'text-brand-mint'
                  : submitted && isFalse ? 'text-orange-400'
                  : isMarked ? 'text-white'
                  : 'text-white/70'
                }`}>
                  {line || ' '}
                </span>

                {/* Индикаторы */}
                {isMarked && !submitted && (
                  <span className="text-brand-violet text-xs flex-shrink-0">🐛</span>
                )}
                {submitted && isCorrect && (
                  <span className="text-brand-mint text-xs flex-shrink-0">✓ БАГ</span>
                )}
                {submitted && isMissed && (
                  <span className="text-red-400 text-xs flex-shrink-0">← пропущен</span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Объяснения после проверки */}
      {submitted && (
        <div className="space-y-3">
          <p className="text-white/40 text-xs uppercase tracking-wider">Разбор багов</p>
          {debugCase.bugs.map((bug, i) => (
            <div
              key={i}
              className={`rounded-xl p-4 border ${
                foundBugs.has(bug.line)
                  ? 'bg-brand-mint/10 border-brand-mint/20'
                  : 'bg-red-500/10 border-red-500/20'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span>{foundBugs.has(bug.line) ? '✅' : '❌'}</span>
                <span className="text-xs font-mono text-white/40">Строка {bug.line}</span>
              </div>
              <p className="text-sm text-white/80 mb-2">{bug.description}</p>
              <div className="bg-black/20 rounded-lg px-3 py-2 font-mono text-xs text-brand-mint">
                ✓ {bug.fix}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Кнопка */}
      {!submitted ? (
        <button
          onClick={submit}
          disabled={foundBugs.size === 0}
          className="w-full py-3 bg-brand-violet hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-xl font-semibold text-sm transition-all active:scale-95"
        >
          Предъявить улики ({foundBugs.size} строк отмечено)
        </button>
      ) : (
        <div className={`text-center py-4 rounded-2xl border ${
          allFound
            ? 'bg-brand-mint/10 border-brand-mint/30'
            : 'bg-white/5 border-white/10'
        }`}>
          <p className="text-2xl mb-1">{allFound ? '🏆' : '🔍'}</p>
          <p className="font-semibold">
            {allFound
              ? 'Все баги найдены! Дело закрыто!'
              : `Найдено ${[...foundBugs].filter(l => bugLines.has(l)).length} из ${debugCase.bugs.length} багов`}
          </p>
        </div>
      )}
    </div>
  )
}