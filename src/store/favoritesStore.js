import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      favorites: [],

      toggle: (productId) => {
        const isFav = get().favorites.includes(productId);
        set((state) => ({
          favorites: isFav
            ? state.favorites.filter((id) => id !== productId)
            : [...state.favorites, productId],
        }));
      },

      isFavorite: (productId) => get().favorites.includes(productId),
    }),
    { name: 'luxe-drip-favorites' }
  )
);
