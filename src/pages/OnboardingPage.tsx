import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useUserStore } from '../store/userStore'
import type { OnboardingAnswers, Profile } from '../types'

const steps = [
  {
    key: 'learning_style' as const,
    question: 'Как ты обычно осваиваешь что-то новое?',
    sub: 'Это определит формат подачи уроков',
    options: [
      { value: 'visual',   icon: '🖼',  title: 'Смотрю и рисую схемы',  desc: 'Люблю видеть всю картину сразу' },
      { value: 'practice', icon: '⚡',  title: 'Сразу пробую руками',    desc: 'Теория — потом, сначала — делаю' },
      { value: 'reading',  icon: '📖',  title: 'Читаю и конспектирую',   desc: 'Нужно понять перед тем, как делать' },
      { value: 'social',   icon: '💬',  title: 'Обсуждаю с другими',     desc: 'Разговор помогает уложить мысли' },
    ],
  },
  {
    key: 'coding_goal' as const,
    question: 'Какова твоя цель в программировании?',
    sub: 'Выберем профессиональный путь',
    options: [
      { value: 'frontend', icon: '🌐', title: 'Frontend-разработчик', desc: 'HTML, CSS, JavaScript, React' },
      { value: 'python',   icon: '🤖', title: 'Python Developer',     desc: 'Автоматизация, данные, скрипты' },
      { value: 'systems',  icon: '⚙️', title: 'Systems Developer',    desc: 'C++, C#, Rust — скорость важна' },
      { value: 'explorer', icon: '🧭', title: 'Хочу попробовать всё', desc: 'Ещё не решил — и это ок' },
    ],
  },
  {
    key: 'english_level' as const,
    question: 'Твой уровень английского?',
    sub: 'Честно — платформа подстроится',
    options: [
      { value: 'A1',   icon: '🌱', title: 'A1–A2 — начинаю',   desc: 'Знаю базу, но с трудом говорю' },
      { value: 'B1',   icon: '🌿', title: 'B1 — разговорный',  desc: 'Понимаю, но теряюсь в деталях' },
      { value: 'B2',   icon: '🌳', title: 'B2+ — свободно',    desc: 'Хочу полировать и расширять' },
      { value: 'skip', icon: '🚫', title: 'Пока только coding', desc: 'Английский — позже' },
    ],
  },
  {
    key: 'daily_minutes' as const,
    question: 'Сколько минут в день?',
    sub: 'Расписание без давления',
    options: [
      { value: 10, icon: '⚡', title: '10 минут', desc: 'Мини-уроки'  },
      { value: 20, icon: '🎯', title: '20 минут', desc: 'Стандарт'    },
      { value: 45, icon: '🔥', title: '45 минут', desc: 'Интенсив'    },
      { value: 60, icon: '🚀', title: '1+ час',   desc: 'Погружение'  },
    ],
  },
]

export default function OnboardingPage() {
  const navigate = useNavigate()
  const { setProfile } = useUserStore()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<OnboardingAnswers>({
    learning_style: null,
    coding_goal: null,
    english_level: null,
    daily_minutes: null,
  })
  const [saving, setSaving] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user?.id) setUserId(data.user.id)
    })
  }, [])

  const current = steps[step]
  const selected = answers[current.key]
  const isLast = step === steps.length - 1

  const select = (value: any) => {
    setAnswers(prev => ({ ...prev, [current.key]: value }))
  }

  const next = async () => {
    if (!selected) return
    if (!isLast) { setStep(s => s + 1); return }

    setSaving(true)

    let finalUserId = userId
    if (!finalUserId) {
      const { data } = await supabase.auth.getUser()
      finalUserId = data.user?.id ?? null
    }

    if (!finalUserId) {
      alert('Сессия истекла — войди заново')
      navigate('/auth')
      return
    }

    const updates = {
      id: finalUserId,
      learning_style: answers.learning_style,
      coding_goal: answers.coding_goal,
      english_level: answers.english_level,
      daily_minutes: answers.daily_minutes,
      onboarding_done: true,
    }

    const { error } = await supabase
      .from('profiles')
      .upsert(updates)

    if (error) {
      alert('Ошибка: ' + error.message)
      setSaving(false)
      return
    }

    // Загружаем свежий профиль из БД и кладём в стор
    const { data: freshProfile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', finalUserId)
      .single()

    setProfile(freshProfile as Profile)
    navigate('/dashboard')
    setSaving(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        <div className="flex gap-2 mb-8">
          {steps.map((_, i) => (
            <div key={i} className={`h-1 rounded-full flex-1 transition-all duration-300 ${
              i < step ? 'bg-brand-mint' : i === step ? 'bg-brand-violet' : 'bg-white/10'
            }`} />
          ))}
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-1">{current.question}</h2>
          <p className="text-white/40 text-sm">{current.sub}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {current.options.map((opt) => (
            <button
              key={String(opt.value)}
              onClick={() => select(opt.value)}
              className={`p-4 rounded-xl border text-left transition-all active:scale-95 ${
                selected === opt.value
                  ? 'border-brand-violet bg-brand-violet/20'
                  : 'border-white/10 bg-white/5 hover:border-white/20'
              }`}
            >
              <span className="text-2xl block mb-2">{opt.icon}</span>
              <span className="text-sm font-medium block">{opt.title}</span>
              <span className="text-xs text-white/40 block mt-0.5">{opt.desc}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {step > 0 && (
            <button
              onClick={() => setStep(s => s - 1)}
              className="px-4 py-3 rounded-xl border border-white/10 text-white/50 hover:text-white text-sm transition-colors"
            >
              ← Назад
            </button>
          )}
          <button
            onClick={next}
            disabled={!selected || saving}
            className="flex-1 py-3 rounded-xl bg-brand-violet hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed font-semibold text-sm transition-all active:scale-95"
          >
            {saving ? 'Сохраняем...' : isLast ? '🚀 Создать мой план' : 'Далее →'}
          </button>
        </div>

        <p className="text-center text-white/20 text-xs mt-4">
          Шаг {step + 1} из {steps.length}
        </p>
      </div>
    </div>
  )
}