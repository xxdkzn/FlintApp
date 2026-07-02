import { useState }         from 'react'
import { useUserStore }     from '../store/userStore'
import { useShop }          from '../hooks/useShop'
import { shopItems, categoryLabels, type ShopItem } from '../lib/shop'

type Category = ShopItem['category'] | 'all'

const categories: { key: Category; label: string }[] = [
  { key: 'all',        label: '🛒 Все'       },
  { key: 'protection', label: '🛡 Защита'    },
  { key: 'boost',      label: '⚡ Бусты'     },
  { key: 'theme',      label: '🎨 Темы'      },
  { key: 'cosmetic',   label: '✨ Косметика' },
]

export default function ShopPage() {
  const { profile }                = useUserStore()
  const { buy, buying, message }   = useShop()
  const [activeCategory, setActiveCategory] = useState<Category>('all')

  const coins    = profile?.flint_coins ?? 0
  const filtered = activeCategory === 'all'
    ? shopItems
    : shopItems.filter(i => i.category === activeCategory)

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Уведомление */}
      {message && (
        <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-2xl font-medium text-sm shadow-lg transition-all ${
          message.ok
            ? 'bg-brand-mint/20 border border-brand-mint/40 text-brand-mint'
            : 'bg-red-500/20 border border-red-500/40 text-red-400'
        }`}>
          {message.text}
        </div>
      )}

      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-1">Магазин</h1>
          <p className="text-white/40">Трать монеты — зарабатывай обучением</p>
        </div>
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl px-5 py-3">
          <span className="text-2xl">🪙</span>
          <span className="text-2xl font-bold text-brand-amber">{coins}</span>
          <span className="text-white/40 text-sm ml-1">монет</span>
        </div>
      </div>

      {/* Как заработать монеты */}
      <div className="bg-brand-violet/10 border border-brand-violet/20 rounded-2xl p-5">
        <p className="font-semibold mb-3 text-sm">Как зарабатывать 🪙 монеты</p>
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: '📖', label: 'Пройти урок',      coins: '+20' },
            { icon: '✅', label: 'Все тесты верно',   coins: '+15' },
            { icon: '🔥', label: 'Стрик 7 дней',      coins: '+50' },
            { icon: '🃏', label: 'Сессия карточек',   coins: '+10' },
          ].map(item => (
            <div key={item.label} className="bg-white/5 rounded-xl p-3 text-center">
              <span className="text-xl block mb-1">{item.icon}</span>
              <p className="text-brand-amber font-bold text-sm">{item.coins}</p>
              <p className="text-white/40 text-xs mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Фильтры */}
      <div className="flex gap-2 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeCategory === cat.key
                ? 'bg-brand-violet text-white'
                : 'bg-white/5 text-white/50 hover:text-white hover:bg-white/10'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Товары */}
      <div className="grid grid-cols-3 gap-4">
        {filtered.map(item => {
          const canAfford = coins >= item.cost
          const isBuying  = buying === item.id

          return (
            <div
              key={item.id}
              className={`bg-white/5 border rounded-2xl p-5 flex flex-col gap-4 transition-all ${
                canAfford
                  ? 'border-white/10 hover:border-white/20'
                  : 'border-white/5 opacity-60'
              }`}
            >
              {/* Иконка и категория */}
              <div className="flex items-start justify-between">
                <span className="text-4xl">{item.icon}</span>
                <span className="text-xs bg-white/10 text-white/40 px-2 py-1 rounded-lg">
                  {categoryLabels[item.category]}
                </span>
              </div>

              {/* Инфо */}
              <div className="flex-1">
                <p className="font-semibold mb-1">{item.name}</p>
                <p className="text-white/40 text-sm leading-relaxed">{item.description}</p>
              </div>

              {/* Цена и кнопка */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg">🪙</span>
                  <span className={`font-bold text-lg ${
                    canAfford ? 'text-brand-amber' : 'text-white/30'
                  }`}>
                    {item.cost}
                  </span>
                </div>
                <button
                  onClick={() => buy(item)}
                  disabled={!canAfford || isBuying}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 ${
                    canAfford
                      ? 'bg-brand-violet hover:bg-violet-500 text-white'
                      : 'bg-white/5 text-white/20 cursor-not-allowed'
                  }`}
                >
                  {isBuying ? '...' : canAfford ? 'Купить' : 'Мало монет'}
                </button>
              </div>
            </div>
          )
        })}
      </div>

    </div>
  )
}