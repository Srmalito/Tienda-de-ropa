import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, size, color) => {
        const existing = get().items.find(
          (i) => i.id === product.id && i.size === size && i.color === color
        );
        if (existing) {
          set((state) => ({
            items: state.items.map((i) =>
              i.id === product.id && i.size === size && i.color === color
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          }));
        } else {
          set((state) => ({
            items: [...state.items, { ...product, size, color, quantity: 1, cartId: Date.now() }],
          }));
        }
      },

      removeItem: (cartId) =>
        set((state) => ({ items: state.items.filter((i) => i.cartId !== cartId) })),

      updateQuantity: (cartId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(cartId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) => (i.cartId === cartId ? { ...i, quantity } : i)),
        }));
      },

      clearCart: () => set({ items: [] }),
      setOpen: (open) => set({ isOpen: open }),

      get total() {
        return get().items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      },

      get count() {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },
    }),
    { name: 'luxe-drip-cart' }
  )
);
