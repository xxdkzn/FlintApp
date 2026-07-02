// Алгоритм SM-2 для интервального повторения
export interface SRSCard {
  wordId:       string
  easeFactor:   number  // начинается с 2.5
  intervalDays: number  // дней до следующего повторения
  repetitions:  number  // количество успешных повторений
  nextReviewAt: string  // дата следующего повторения
}

export function calculateNextReview(card: SRSCard, quality: 0 | 1 | 2 | 3 | 4 | 5): SRSCard {
  // quality: 0-2 = провал, 3-5 = успех
  let { easeFactor, intervalDays, repetitions } = card

  if (quality < 3) {
    // Провал — начинаем заново
    repetitions  = 0
    intervalDays = 1
  } else {
    // Успех — увеличиваем интервал
    if (repetitions === 0)      intervalDays = 1
    else if (repetitions === 1) intervalDays = 6
    else                        intervalDays = Math.round(intervalDays * easeFactor)

    repetitions += 1
  }

  // Обновляем ease factor
  easeFactor = Math.max(1.3, easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))

  const nextDate = new Date()
  nextDate.setDate(nextDate.getDate() + intervalDays)

  return {
    ...card,
    easeFactor,
    intervalDays,
    repetitions,
    nextReviewAt: nextDate.toISOString().split('T')[0],
  }
}

export function getQualityFromAnswer(correct: boolean, fast: boolean): 0 | 3 | 5 {
  if (!correct)        return 0
  if (correct && fast) return 5
  return 3
}