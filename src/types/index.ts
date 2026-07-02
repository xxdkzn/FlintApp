export interface Profile {
  id: string
  username: string | null
  learning_style: 'visual' | 'practice' | 'reading' | 'social'
  coding_goal: 'frontend' | 'python' | 'systems' | 'explorer'
  english_level: 'A1' | 'A2' | 'B1' | 'B2' | 'skip'
  daily_minutes: 10 | 20 | 45 | 60
  xp_total: number
  flint_coins: number
  streak_current: number
  streak_max: number
  streak_last_date: string | null
  league: 'bronze' | 'silver' | 'gold' | 'diamond'
  onboarding_done: boolean
  created_at: string
}

export interface OnboardingAnswers {
  learning_style: Profile['learning_style'] | null
  coding_goal: Profile['coding_goal'] | null
  english_level: Profile['english_level'] | null
  daily_minutes: Profile['daily_minutes'] | null
}