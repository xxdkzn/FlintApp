import { useState, useEffect } from 'react'
import { supabase }            from '../lib/supabase'
import { useUserStore }        from '../store/userStore'

export interface DailyActivity {
  date:    string
  xp:      number
  lessons: number
  words:   number
}

export interface TrackStats {
  track:     string
  completed: number
  xp:        number
}

export function useAnalytics() {
  const { profile }                       = useUserStore()
  const [activity,    setActivity]        = useState<DailyActivity[]>([])
  const [trackStats,  setTrackStats]      = useState<TrackStats[]>([])
  const [totalTime,   setTotalTime]       = useState(0)
  const [puzzlesDone, setPuzzlesDone]     = useState(0)
  const [debugsDone,  setDebugsDone]      = useState(0)
  const [loading,     setLoading]         = useState(true)

  useEffect(() => {
    if (!profile) return

    const load = async () => {
      setLoading(true)

      // Загружаем прогресс за последние 30 дней
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

      const { data: logs } = await supabase
        .from('progress_logs')
        .select('*')
        .eq('user_id', profile.id)
        .gte('completed_at', thirtyDaysAgo.toISOString())
        .order('completed_at', { ascending: true })

      // Группируем активность по дням
      const activityMap: Record<string, DailyActivity> = {}

      // Заполняем все 30 дней нулями
      for (let i = 29; i >= 0; i--) {
        const d = new Date()
        d.setDate(d.getDate() - i)
        const key = d.toISOString().split('T')[0]
        activityMap[key] = { date: key, xp: 0, lessons: 0, words: 0 }
      }

      // Заполняем данными уроков
      for (const log of logs ?? []) {
        const key = log.completed_at.split('T')[0]
        if (activityMap[key]) {
          activityMap[key].xp      += log.xp_earned ?? 0
          activityMap[key].lessons += log.status === 'completed' ? 1 : 0
        }
      }

      // Статистика по трекам
      const trackMap: Record<string, TrackStats> = {}
      for (const log of logs ?? []) {
        if (!trackMap[log.track]) {
          trackMap[log.track] = { track: log.track, completed: 0, xp: 0 }
        }
        if (log.status === 'completed') {
          trackMap[log.track].completed += 1
          trackMap[log.track].xp       += log.xp_earned ?? 0
        }
      }

      // Суммарное время
      const time = (logs ?? []).reduce((acc, l) => acc + (l.time_spent_sec ?? 0), 0)

      // Считаем пазлы и дебаг отдельно
      const puzzleIds = (logs ?? []).filter(l => l.lesson_id?.startsWith('puzzle-')).length
      const debugIds  = (logs ?? []).filter(l => l.lesson_id?.startsWith('debug-')).length

      setActivity(Object.values(activityMap))
      setTrackStats(Object.values(trackMap))
      setTotalTime(time)
      setPuzzlesDone(puzzleIds)
      setDebugsDone(debugIds)
      setLoading(false)
    }

    load()
  }, [profile])

  return { activity, trackStats, totalTime, loading, puzzlesDone, debugsDone }
}