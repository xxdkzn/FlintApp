import { useState, useCallback } from 'react'
import type { CodePuzzle }       from '../../lib/puzzles'

interface Props {
  puzzle:   CodePuzzle
  onSolve:  (correct: boolean) => void
}

export default function CodePuzzleGame({ puzzle, onSolve }: Props) {
  // Перемешиваем блоки при старте
  const [available, setAvailable] = useState<number[]>(() => {
    const indices = puzzle.blocks.map((_, i) => i)
    return indices.sort(() => Math.random() - 0.5)
  })
  const [placed,    setPlaced]    = useState<number[]>([])
  const [checked,   setChecked]   = useState(false)
  const [correct,   setCorrect]   = useState(false)

  // Добавить блок в решение
  const placeBlock = useCallback((idx: number) => {
    setAvailable(prev => prev.filter(i => i !== idx))
    setPlaced(prev => [...prev, idx])
  }, [])

  // Убрать блок из решения
  const removeBlock = useCallback((idx: number) => {
    setPlaced(prev => prev.filter(i => i !== idx))
    setAvailable(prev => [...prev, idx])
  }, [])

  // Проверить решение
  const check = () => {
    const isCorrect = placed.length === puzzle.solution.length
      && placed.every((idx: number, pos: number) => idx === puzzle.solution[pos])
    setChecked(true)
    setCorrect(isCorrect)
    if (isCorrect) onSolve(true)
  }

  const reset = () => {
    setAvailable(puzzle.blocks.map((_, i) => i).sort(() => Math.random() - 0.5))
    setPlaced([])
    setChecked(false)
    setCorrect(false)
  }

  // Цвет отступа (визуализация вложенности)
  const getIndent = (code: string) => {
    const spaces = code.match(/^(\s*)/)?.[1].length ?? 0
    return spaces
  }

  const indentColors = [
    'border-l-white/0',
    'border-l-brand-violet/60',
    'border-l-brand-pink/60',
    'border-l-brand-amber/60',
    'border-l-brand-mint/60',
  ]

  return (
    <div className="space-y-6">

      {/* Зона решения */}
      <div>
        <p className="text-white/40 text-xs uppercase tracking-wider mb-3">
          Твоё решение · {placed.length} / {puzzle.blocks.length} блоков
        </p>
        <div className={`min-h-32 rounded-2xl border-2 border-dashed p-4 space-y-2 transition-colors ${
          checked
            ? correct
              ? 'border-brand-mint/40 bg-brand-mint/5'
              : 'border-red-500/40 bg-red-500/5'
            : placed.length > 0
              ? 'border-brand-violet/40 bg-brand-violet/5'
              : 'border-white/10 bg-white/3'
        }`}>
          {placed.length === 0 && (
            <p className="text-white/20 text-sm text-center py-4">
              Нажимай на блоки снизу чтобы добавить их сюда
            </p>
          )}
          {placed.map((blockIdx, pos) => {
            const code   = puzzle.blocks[blockIdx]
            const indent = Math.min(Math.floor(getIndent(code) / 4), 4)
            return (
              <button
                key={`placed-${pos}`}
                onClick={() => !checked && removeBlock(blockIdx)}
                disabled={checked}
                className={`w-full text-left font-mono text-sm px-4 py-2.5 rounded-xl border-l-4 transition-all ${
                  checked && correct
                    ? 'bg-brand-mint/10 border-l-brand-mint/60 cursor-default'
                    : checked
                    ? 'bg-red-500/10 border-l-red-500/60 cursor-default'
                    : `bg-white/5 hover:bg-white/10 hover:border-l-brand-violet/80 active:scale-[0.99] cursor-pointer ${indentColors[indent]}`
                }`}
              >
                <span className="text-white/60">{pos + 1}.</span>{' '}
                <span className="text-white/90">{code.trimStart()}</span>
                {!checked && (
                  <span className="float-right text-white/20 text-xs">✕ убрать</span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Доступные блоки */}
      {!checked && (
        <div>
          <p className="text-white/40 text-xs uppercase tracking-wider mb-3">
            Доступные блоки
          </p>
          <div className="flex flex-wrap gap-2">
            {available.map(blockIdx => (
              <button
                key={`avail-${blockIdx}`}
                onClick={() => placeBlock(blockIdx)}
                className="font-mono text-sm px-4 py-2.5 bg-white/5 hover:bg-brand-violet/20 border border-white/10 hover:border-brand-violet/40 rounded-xl transition-all active:scale-95"
              >
                {puzzle.blocks[blockIdx].trimStart()}
              </button>
            ))}
            {available.length === 0 && (
              <p className="text-white/20 text-sm">Все блоки размещены ↑</p>
            )}
          </div>
        </div>
      )}

      {/* Результат */}
      {checked && (
        <div className={`rounded-2xl p-5 text-center ${
          correct
            ? 'bg-brand-mint/10 border border-brand-mint/30'
            : 'bg-red-500/10 border border-red-500/30'
        }`}>
          <p className="text-2xl mb-2">{correct ? '🎉' : '🔄'}</p>
          <p className="font-semibold mb-1">
            {correct ? 'Правильно! Пазл собран!' : 'Не совсем — попробуй ещё раз'}
          </p>
          {!correct && (
            <button
              onClick={reset}
              className="mt-3 px-5 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm transition-all"
            >
              Попробовать снова
            </button>
          )}
        </div>
      )}

      {/* Кнопка проверки */}
      {!checked && (
        <div className="flex gap-3">
          <button
            onClick={reset}
            className="px-5 py-3 rounded-xl border border-white/10 text-white/40 hover:text-white/70 text-sm transition-colors"
          >
            Сбросить
          </button>
          <button
            onClick={check}
            disabled={placed.length !== puzzle.blocks.length}
            className="flex-1 py-3 bg-brand-violet hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-xl font-semibold text-sm transition-all active:scale-95"
          >
            Проверить решение ✓
          </button>
        </div>
      )}
    </div>
  )
}