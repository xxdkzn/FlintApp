import { useState, useEffect } from 'react'
import type { Word } from '../../lib/vocabulary'

interface Props {
  word:     Word
  onAnswer: (correct: boolean, fast: boolean) => void
}

export default function FlashCard({ word, onAnswer }: Props) {
  const [flipped,   setFlipped]   = useState(false)
  const [startTime, setStartTime] = useState(Date.now())
  const [answered,  setAnswered]  = useState(false)

  useEffect(() => {
    setFlipped(false)
    setAnswered(false)
    setStartTime(Date.now())
  }, [word.id])

  const handleFlip = () => {
    if (!answered) setFlipped(true)
  }

  const handleAnswer = (correct: boolean) => {
    if (answered) return
    setAnswered(true)
    const elapsed = (Date.now() - startTime) / 1000
    const fast    = elapsed < 4
    onAnswer(correct, fast)
  }

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-lg mx-auto">

      {/* Карточка */}
      <div
        onClick={handleFlip}
        className={`w-full min-h-64 rounded-2xl border cursor-pointer transition-all duration-300 select-none ${
          flipped
            ? 'bg-brand-violet/10 border-brand-violet/30'
            : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/8'
        }`}
      >
        <div className="p-8 flex flex-col items-center justify-center min-h-64 text-center gap-4">

          {/* Лицо карточки */}
          <div>
            <p className="text-white/30 text-xs uppercase tracking-widest mb-3">
              {word.category} · {word.level}
            </p>
            <p className="text-4xl font-bold mb-2">{word.word}</p>
            <p className="text-white/40 text-lg font-mono">{word.transcription}</p>
          </div>

          {/* Оборот карточки */}
          {flipped && (
            <div className="border-t border-white/10 pt-5 w-full space-y-3">
              <p className="text-2xl font-semibold text-brand-violet">{word.translation}</p>
              <div className="bg-white/5 rounded-xl p-4 text-left">
                <p className="text-sm text-white/70 italic">"{word.example}"</p>
                <p className="text-xs text-white/40 mt-1">{word.exampleTranslation}</p>
              </div>
            </div>
          )}

          {!flipped && (
            <p className="text-white/20 text-sm mt-2">нажми чтобы увидеть перевод</p>
          )}
        </div>
      </div>

      {/* Кнопки ответа */}
      {flipped && !answered && (
        <div className="flex gap-3 w-full">
          <button
            onClick={() => handleAnswer(false)}
            className="flex-1 py-4 rounded-2xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-semibold transition-all active:scale-95"
          >
            ✗ Не знал
          </button>
          <button
            onClick={() => handleAnswer(true)}
            className="flex-1 py-4 rounded-2xl border border-brand-mint/30 bg-brand-mint/10 hover:bg-brand-mint/20 text-brand-mint font-semibold transition-all active:scale-95"
          >
            ✓ Знал
          </button>
        </div>
      )}

      {answered && (
        <div className="text-center text-white/40 text-sm animate-pulse">
          Следующая карточка...
        </div>
      )}
    </div>
  )
}