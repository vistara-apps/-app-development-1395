import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  isAuthenticated: false,
  user: null,
  subscriptionTier: 'Creator',
  login: (user) => set({ isAuthenticated: true, user }),
  logout: () => set({ isAuthenticated: false, user: null }),
  setSubscriptionTier: (tier) => set({ subscriptionTier: tier }),
}))