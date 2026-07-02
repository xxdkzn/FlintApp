import { create } from 'zustand'
import type { Profile } from '../types'

interface UserStore {
  profile: Profile | null
  isLoading: boolean
  setProfile: (profile: Profile | null) => void
  setLoading: (v: boolean) => void
  updateProfile: (updates: Partial<Profile>) => void
}

export const useUserStore = create<UserStore>((set) => ({
  profile: null,
  isLoading: true,
  setProfile: (profile) => set({ profile }),
  setLoading: (isLoading) => set({ isLoading }),
  updateProfile: (updates) =>
    set((state) => ({
      profile: state.profile ? { ...state.profile, ...updates } : null,
    })),
}))