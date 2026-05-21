import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { products } from '../data/products';

const OUTFIT_ZONES = ['head', 'top', 'bottom', 'shoes', 'accessory'];

export const useOutfitStore = create(
  persist(
    (set, get) => ({
      currentOutfit: {
        head: null,
        top: null,
        bottom: null,
        shoes: null,
        accessory: null,
      },
      savedOutfits: [],
      outfitName: 'Mi Outfit',

      addToOutfit: (product) => {
        const zone = product.outfitZone;
        if (!OUTFIT_ZONES.includes(zone)) return;
        set((state) => ({
          currentOutfit: { ...state.currentOutfit, [zone]: product },
        }));
      },

      removeFromOutfit: (zone) => {
        set((state) => ({
          currentOutfit: { ...state.currentOutfit, [zone]: null },
        }));
      },

      clearOutfit: () =>
        set({
          currentOutfit: { head: null, top: null, bottom: null, shoes: null, accessory: null },
        }),

      setOutfitName: (name) => set({ outfitName: name }),

      saveOutfit: () => {
        const { currentOutfit, outfitName, savedOutfits } = get();
        const hasItems = Object.values(currentOutfit).some(Boolean);
        if (!hasItems) return false;
        const saved = {
          id: Date.now(),
          name: outfitName,
          outfit: { ...currentOutfit },
          totalPrice: get().totalPrice,
          createdAt: new Date().toISOString(),
        };
        set({ savedOutfits: [saved, ...savedOutfits] });
        return true;
      },

      deleteSavedOutfit: (id) =>
        set((state) => ({ savedOutfits: state.savedOutfits.filter((o) => o.id !== id) })),

      loadSavedOutfit: (saved) => {
        set({ currentOutfit: saved.outfit, outfitName: saved.name });
      },

      applySuggestion: (suggestion) => {
        const outfit = { head: null, top: null, bottom: null, shoes: null, accessory: null };
        suggestion.items.forEach((id) => {
          const product = products.find((p) => p.id === id);
          if (product && OUTFIT_ZONES.includes(product.outfitZone)) {
            outfit[product.outfitZone] = product;
          }
        });
        set({ currentOutfit: outfit, outfitName: suggestion.name });
      },

      get totalPrice() {
        return Object.values(get().currentOutfit)
          .filter(Boolean)
          .reduce((sum, p) => sum + p.price, 0);
      },

      get itemCount() {
        return Object.values(get().currentOutfit).filter(Boolean).length;
      },
    }),
    { name: 'luxe-drip-outfit' }
  )
);
