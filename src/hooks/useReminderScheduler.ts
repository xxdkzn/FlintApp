import { useEffect, useCallback } from 'react'
import { useUserStore }           from '../store/userStore'
import { useNotifications }       from './useNotifications'

const REMINDER_KEY    = 'flint_reminder_time'
const LAST_NOTIF_KEY  = 'flint_last_notification'

export function useReminderScheduler() {
  const { profile }       = useUserStore()
  const { permission, notifyStreak } = useNotifications()

  // Сохранить время напоминания
  const setReminderTime = useCallback((hour: number, minute: number) => {
    localStorage.setItem(REMINDER_KEY, JSON.stringify({ hour, minute }))
  }, [])

  // Получить время напоминания
  const getReminderTime = useCallback((): { hour: number; minute: number } | null => {
    const saved = localStorage.getItem(REMINDER_KEY)
    return saved ? JSON.parse(saved) : null
  }, [])

  // Проверить — нужно ли показать напоминание
  const checkReminder = useCallback(() => {
    if (permission !== 'granted') return

    const reminderTime = getReminderTime()
    if (!reminderTime) return

    const now       = new Date()
    const today     = now.toISOString().split('T')[0]
    const lastNotif = localStorage.getItem(LAST_NOTIF_KEY)

    // Уже показывали сегодня
    if (lastNotif === today) return

    const reminderHour = reminderTime.hour
    const reminderMin  = reminderTime.minute
    const currentHour  = now.getHours()
    const currentMin   = now.getMinutes()

    // Время пришло
    if (currentHour > reminderHour || (currentHour === reminderHour && currentMin >= reminderMin)) {
      // Стрик уже сегодня обновлён — не беспокоим
      const lastStreakDate = profile?.streak_last_date
      if (lastStreakDate === today) return

      notifyStreak()
      localStorage.setItem(LAST_NOTIF_KEY, today)
    }
  }, [permission, getReminderTime, notifyStreak, profile])

  // Запускаем проверку каждую минуту
  useEffect(() => {
    if (permission !== 'granted') return
    checkReminder()
    const interval = setInterval(checkReminder, 60_000)
    return () => clearInterval(interval)
  }, [permission, checkReminder])

  return { setReminderTime, getReminderTime }
}