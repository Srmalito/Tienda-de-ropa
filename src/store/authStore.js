import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      showAuthModal: false,
      authMode: 'login', // 'login' | 'register'

      login: (userData) =>
        set({ user: userData, isAuthenticated: true, showAuthModal: false }),

      logout: () => set({ user: null, isAuthenticated: false }),

      register: (userData) => {
        const user = {
          ...userData,
          id: Date.now(),
          avatar: userData.name?.charAt(0).toUpperCase() || 'U',
          createdAt: new Date().toISOString(),
          favorites: [],
          savedOutfits: [],
          orders: [],
        };
        set({ user, isAuthenticated: true, showAuthModal: false });
      },

      setShowAuthModal: (show, mode = 'login') =>
        set({ showAuthModal: show, authMode: mode }),

      updateUser: (updates) =>
        set((state) => ({ user: { ...state.user, ...updates } })),
    }),
    {
      name: 'luxe-drip-auth',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
