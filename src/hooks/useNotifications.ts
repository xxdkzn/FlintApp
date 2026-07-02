import { useState, useEffect, useCallback } from 'react'
import { useUserStore } from '../store/userStore'

export type NotificationPermission = 'default' | 'granted' | 'denied'

export function useNotifications() {
  const { profile } = useUserStore()
  const [permission, setPermission] = useState<NotificationPermission>('default')
  const [supported, setSupported]   = useState(false)

  useEffect(() => {
    const ok = 'Notification' in window
    setSupported(ok)
    if (ok) setPermission(Notification.permission as NotificationPermission)
  }, [])

  // Запросить разрешение
  const requestPermission = useCallback(async () => {
    if (!supported) return false
    const result = await Notification.requestPermission()
    setPermission(result as NotificationPermission)
    return result === 'granted'
  }, [supported])

  // Показать уведомление
  const showNotification = useCallback((title: string, options?: NotificationOptions) => {
    if (!supported || Notification.permission !== 'granted') return
    const n = new Notification(title, {
      icon:  '/flint-icon.png',
      badge: '/flint-icon.png',
      ...options,
    })
    n.onclick = () => { window.focus(); n.close() }
    return n
  }, [supported])

  // Уведомление о стрике
  const notifyStreak = useCallback(() => {
    const streak = profile?.streak_current ?? 0
    if (streak === 0) {
      showNotification('⚡ Flint — начни стрик!', {
        body: 'Пройди один урок сегодня и начни серию побед 🔥',
        tag:  'streak-reminder',
      })
    } else {
      showNotification(`🔥 Стрик ${streak} дней — не останавливайся!`, {
        body: 'Ты на правильном пути. Один урок сегодня — и стрик продолжается.',
        tag:  'streak-reminder',
      })
    }
  }, [showNotification, profile])

  // Уведомление о достижении
  const notifyAchievement = useCallback((title: string, xp: number) => {
    showNotification('🏆 Достижение разблокировано!', {
      body: `${title} · +${xp} XP`,
      tag:  'achievement',
    })
  }, [showNotification])

  // Уведомление об уровне
  const notifyLevelUp = useCallback((levelName: string) => {
    showNotification(`✨ Новый уровень — ${levelName}!`, {
      body: 'Ты продолжаешь расти. Так держать!',
      tag:  'level-up',
    })
  }, [showNotification])

  return {
    supported,
    permission,
    requestPermission,
    showNotification,
    notifyStreak,
    notifyAchievement,
    notifyLevelUp,
  }
}