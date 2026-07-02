import { useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useUserStore } from '../store/userStore'

export function useStreak() {
  const { profile, updateProfile } = useUserStore()

  const checkAndUpdateStreak = useCallback(async () => {
    if (!profile) return

    const today     = new Date().toISOString().split('T')[0]
    const lastDate  = profile.streak_last_date
    const current   = profile.streak_current ?? 0
    const max       = profile.streak_max     ?? 0

    // Уже заходил сегодня — ничего не делаем
    if (lastDate === today) return

    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
    const newStreak = lastDate === yesterday ? current + 1 : 1
    const newMax    = Math.max(max, newStreak)

    const updates = {
      streak_current:   newStreak,
      streak_max:       newMax,
      streak_last_date: today,
    }

    await supabase
      .from('profiles')
      .update(updates)
      .eq('id', profile.id)

    updateProfile(updates)
  }, [profile, updateProfile])

  return { checkAndUpdateStreak }
}