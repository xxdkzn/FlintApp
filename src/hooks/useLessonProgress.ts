import { useState, useEffect, useCallback } from 'react'
import { supabase }     from '../lib/supabase'
import { useUserStore } from '../store/userStore'

export interface LessonProgress {
  lesson_id: string
  status:    'completed' | 'started' | 'skipped'
  score:     number
  xp_earned: number
}

export function useLessonProgress() {
  const { profile }                       = useUserStore()
  const [progress, setProgress]           = useState<Record<string, LessonProgress>>({})
  const [loading,  setLoading]            = useState(true)

  const load = useCallback(async () => {
    if (!profile) return
    setLoading(true)

    const { data } = await supabase
      .from('progress_logs')
      .select('lesson_id, status, score, xp_earned')
      .eq('user_id', profile.id)
      .eq('status', 'completed')

    const map: Record<string, LessonProgress> = {}
    for (const row of data ?? []) {
      // Оставляем лучший результат
      if (!map[row.lesson_id] || row.score > map[row.lesson_id].score) {
        map[row.lesson_id] = row
      }
    }

    setProgress(map)
    setLoading(false)
  }, [profile])

  useEffect(() => { load() }, [load])

  const isCompleted = useCallback(
    (lessonId: string) => !!progress[lessonId],
    [progress]
  )

  const isUnlocked = useCallback(
    (lessonId: string, allIds: string[]) => {
      const idx = allIds.indexOf(lessonId)
      if (idx === 0) return true                          // первый всегда открыт
      if (idx < 0)   return false
      return !!progress[allIds[idx - 1]]                  // предыдущий завершён
    },
    [progress]
  )

  const markCompleted = useCallback(
    (lessonId: string, xp: number) => {
      setProgress(prev => ({
        ...prev,
        [lessonId]: { lesson_id: lessonId, status: 'completed', score: 100, xp_earned: xp },
      }))
    },
    []
  )

  return { progress, loading, isCompleted, isUnlocked, markCompleted, reload: load }
}