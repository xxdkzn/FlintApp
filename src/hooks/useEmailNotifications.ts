import { useCallback } from 'react'

export function useEmailNotifications() {
  const sendStreakEmail = useCallback(async (_streakAtRisk = false) => {
    // Edge Function не задеплоена — функция отключена до настройки Supabase CLI
    console.info('Email notifications: Edge Function not deployed yet')
  }, [])

  return { sendStreakEmail }
}