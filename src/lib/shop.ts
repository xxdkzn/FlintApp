export interface ShopItem {
  id:          string
  name:        string
  description: string
  icon:        string
  cost:        number
  category:    'theme' | 'boost' | 'protection' | 'cosmetic'
  effect?:     string
}

export const shopItems: ShopItem[] = [
  // Защита стрика
  {
    id:          'streak-shield',
    name:        'Streak Shield',
    description: 'Защищает стрик при пропуске одного дня',
    icon:        '🛡',
    cost:        200,
    category:    'protection',
    effect:      'streak_shield',
  },
  {
    id:          'streak-freeze',
    name:        'Streak Freeze',
    description: 'Заморозить стрик на 2 дня',
    icon:        '❄️',
    cost:        150,
    category:    'protection',
    effect:      'streak_freeze',
  },
  // Бусты XP
  {
    id:          'xp-boost-1d',
    name:        'XP Booster × 2',
    description: 'Двойной опыт за все уроки на 24 часа',
    icon:        '⚡',
    cost:        300,
    category:    'boost',
    effect:      'xp_boost_24h',
  },
  {
    id:          'xp-boost-3d',
    name:        'XP Booster × 2 · 3 дня',
    description: 'Двойной опыт за все уроки на 3 дня',
    icon:        '🚀',
    cost:        750,
    category:    'boost',
    effect:      'xp_boost_72h',
  },
  // Косметика
  {
    id:          'theme-galaxy',
    name:        'Тема Galaxy',
    description: 'Тёмно-синяя тема с космическими акцентами',
    icon:        '🌌',
    cost:        800,
    category:    'theme',
  },
  {
    id:          'theme-forest',
    name:        'Тема Forest',
    description: 'Зелёная тема — спокойствие и фокус',
    icon:        '🌲',
    cost:        800,
    category:    'theme',
  },
  {
    id:          'mascot-fox',
    name:        'Маскот Лиса',
    description: 'Альтернативный маскот — хитрая лиса-хакер',
    icon:        '🦊',
    cost:        1500,
    category:    'cosmetic',
  },
  {
    id:          'mascot-robot',
    name:        'Маскот Робот',
    description: 'Металлический друг с антенной прогресса',
    icon:        '🤖',
    cost:        1500,
    category:    'cosmetic',
  },
  // Премиум
  {
    id:          'hint-pack',
    name:        'Пакет подсказок × 10',
    description: '10 дополнительных подсказок для заданий',
    icon:        '💡',
    cost:        400,
    category:    'boost',
  },
  {
    id:          'unlock-all',
    name:        'Разблокировать все уроки',
    description: 'Открыть все уроки текущего трека',
    icon:        '🔓',
    cost:        2000,
    category:    'boost',
    effect:      'unlock_all',
  },
]

export const categoryLabels: Record<ShopItem['category'], string> = {
  protection: '🛡 Защита',
  boost:      '⚡ Бусты',
  theme:      '🎨 Темы',
  cosmetic:   '✨ Косметика',
}