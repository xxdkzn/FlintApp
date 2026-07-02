import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useUserStore } from '../store/userStore'
import { vocabularyWords, type Word } from '../lib/vocabulary'
import { calculateNextReview, getQualityFromAnswer, type SRSCard } from '../lib/srs'

export function useVocabulary() {
  const { profile } = useUserStore()
  const [cards,    setCards]    = useState<SRSCard[]>([])
  const [loading,  setLoading]  = useState(true)

  const today = new Date().toISOString().split('T')[0]

  // Загружаем карточки пользователя из Supabase
  const loadCards = useCallback(async () => {
    if (!profile) return
    setLoading(true)

    const { data } = await supabase
      .from('vocabulary_reviews')
      .select('*')
      .eq('user_id', profile.id)

    if (data) {
      const mapped: SRSCard[] = data.map((row: any) => ({
        wordId:       row.word,
        easeFactor:   row.ease_factor,
        intervalDays: row.interval_days,
        repetitions:  row.repetitions,
        nextReviewAt: row.next_review_at,
      }))
      setCards(mapped)
    }
    setLoading(false)
  }, [profile])

  useEffect(() => { loadCards() }, [loadCards])

  // Слова доступные для изучения сегодня
  const getDueWords = useCallback((): Word[] => {
    const userLevel = profile?.english_level ?? 'A1'
    const levels: Record<string, string[]> = {
      A1: ['A1'],
      A2: ['A1', 'A2'],
      B1: ['A1', 'A2', 'B1'],
      B2: ['A1', 'A2', 'B1', 'B2'],
      skip: [],
    }
    const allowedLevels = levels[userLevel] ?? ['A1']

    // Новые слова — ещё не добавленные
    const knownIds = new Set(cards.map(c => c.wordId))
    const newWords = vocabularyWords
      .filter(w => allowedLevels.includes(w.level) && !knownIds.has(w.id))
      .slice(0, 5)

    // Слова на повторение
    const dueCards  = cards.filter(c => c.nextReviewAt <= today)
    const dueWords  = dueCards
      .map(c => vocabularyWords.find(w => w.id === c.wordId))
      .filter((w): w is Word => w !== undefined)

    return [...dueWords, ...newWords].slice(0, 10)
  }, [cards, profile, today])

  // Сохраняем ответ на карточку
  const answerCard = useCallback(async (wordId: string, correct: boolean, fast: boolean) => {
    if (!profile) return

    const existing = cards.find(c => c.wordId === wordId)
    const baseCard: SRSCard = existing ?? {
      wordId,
      easeFactor:   2.5,
      intervalDays: 1,
      repetitions:  0,
      nextReviewAt: today,
    }

    const quality = getQualityFromAnswer(correct, fast)
    const updated = calculateNextReview(baseCard, quality)

    // Сохраняем в Supabase
    const word = vocabularyWords.find(w => w.id === wordId)
    if (!word) return

    await supabase
      .from('vocabulary_reviews')
      .upsert({
        user_id:       profile.id,
        word:          wordId,
        translation:   word.translation,
        ease_factor:   updated.easeFactor,
        interval_days: updated.intervalDays,
        repetitions:   updated.repetitions,
        next_review_at: updated.nextReviewAt,
      })

    setCards(prev => {
      const filtered = prev.filter(c => c.wordId !== wordId)
      return [...filtered, updated]
    })
  }, [profile, cards, today])

  return { cards, loading, getDueWords, answerCard }
}