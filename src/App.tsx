import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import { useUserStore } from './store/userStore'
import type { Profile } from './types'

import AppLayout      from './components/layout/AppLayout'
import AuthPage       from './pages/AuthPage'
import OnboardingPage from './pages/OnboardingPage'
import DashboardPage  from './pages/DashboardPage'
import LearnPage      from './pages/LearnPage'
import ProfilePage    from './pages/ProfilePage'
import LessonPage     from './pages/LessonPage'
import EnglishPage from './pages/EnglishPage'
import ShopPage   from './pages/ShopPage'
import LeaguePage from './pages/LeaguePage'
import PuzzlePage from './pages/PuzzlePage'
import AnalyticsPage from './pages/AnalyticsPage'
import NotificationsPage from './pages/NotificationsPage'
import LandingPage from './pages/LandingPage'

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { profile, isLoading } = useUserStore()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="text-3xl animate-bounce">⚡</div>
          <p className="text-white/40 text-sm">Загружаем...</p>
        </div>
      </div>
    )
  }

  if (!profile) return <Navigate to="/auth" replace />
  if (!profile.onboarding_done) return <Navigate to="/onboarding" replace />
  return <>{children}</>
}

export default function App() {
  const { setProfile, setLoading } = useUserStore()

  useEffect(() => {
    const init = async () => {
      // getSession читает из localStorage — не зависает
      const { data: { session } } = await supabase.auth.getSession()

      if (!session?.user) {
        setLoading(false)
        return
      }

      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single()

      setProfile(data as Profile)
      setLoading(false)
    }

    init()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_OUT') {
          setProfile(null)
          setLoading(false)
        }
        if (event === 'SIGNED_IN' && session?.user) {
          const { data } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single()
          setProfile(data as Profile)
          setLoading(false)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [setProfile, setLoading])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth"       element={<AuthPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/lesson/:id" element={<PrivateRoute><LessonPage /></PrivateRoute>} />

        <Route element={<PrivateRoute><AppLayout /></PrivateRoute>}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/learn"     element={<LearnPage />} />
          <Route path="/profile"   element={<ProfilePage />} />
          <Route path="/english" element={<EnglishPage />} />
          <Route path="/shop"   element={<ShopPage />}   />
          <Route path="/league" element={<LeaguePage />} />
          <Route path="/puzzles" element={<PuzzlePage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/landing" element={<LandingPage />} />
        </Route>

        <Route path="/"  element={<LandingPage />} />
        <Route path="*"  element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}