import { useState, useCallback } from 'react'
import { supabase }       from '../lib/supabase'
import { useUserStore }   from '../store/userStore'
import type { ShopItem }  from '../lib/shop'

export function useShop() {
  const { profile, updateProfile } = useUserStore()
  const [buying, setBuying] = useState<string | null>(null)
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null)

  const buy = useCallback(async (item: ShopItem) => {
    if (!profile) return
    if ((profile.flint_coins ?? 0) < item.cost) {
      setMessage({ text: 'Недостаточно монет 🪙', ok: false })
      setTimeout(() => setMessage(null), 2500)
      return
    }

    setBuying(item.id)

    const newCoins = (profile.flint_coins ?? 0) - item.cost
    const { error } = await supabase
      .from('profiles')
      .update({ flint_coins: newCoins })
      .eq('id', profile.id)

    if (error) {
      setMessage({ text: 'Ошибка покупки', ok: false })
    } else {
      updateProfile({ flint_coins: newCoins })
      setMessage({ text: `${item.icon} ${item.name} куплен!`, ok: true })
    }

    setTimeout(() => setMessage(null), 2500)
    setBuying(null)
  }, [profile, updateProfile])

  return { buy, buying, message }
}