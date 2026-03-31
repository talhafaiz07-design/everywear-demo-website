import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { CartItem } from '@/types/database';

interface CartState {
  items: CartItem[];
  savedForLater: CartItem[];
  isDrawerOpen: boolean;
  
  // Actions
  addItem: (item: CartItem) => void;
  removeItem: (product_id: string, size: string, color: string) => void;
  updateQuantity: (product_id: string, size: string, color: string, quantity: number) => void;
  saveForLater: (product_id: string, size: string, color: string) => void;
  moveToCart: (product_id: string, size: string, color: string) => void;
  clearCart: () => void;
  
  // Drawer
  toggleDrawer: (isOpen?: boolean) => void;
  
  // Auth Sync
  setItems: (items: CartItem[]) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      savedForLater: [],
      isDrawerOpen: false,

      addItem: (item) => set((state) => {
        const existingItem = state.items.find(
          i => i.product_id === item.product_id && i.size === item.size && i.color === item.color
        );
        
        if (existingItem) {
          return {
            items: state.items.map(i => 
              (i.product_id === item.product_id && i.size === item.size && i.color === item.color)
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            )
          };
        }
        
        return { items: [...state.items, item] };
      }),

      removeItem: (product_id, size, color) => set((state) => ({
        items: state.items.filter(i => !(i.product_id === product_id && i.size === size && i.color === color))
      })),

      updateQuantity: (product_id, size, color, quantity) => set((state) => ({
        items: state.items.map(i => 
          (i.product_id === product_id && i.size === size && i.color === color)
            ? { ...i, quantity: Math.max(1, quantity) }
            : i
        )
      })),

      saveForLater: (product_id, size, color) => set((state) => {
        const itemToSave = state.items.find(i => i.product_id === product_id && i.size === size && i.color === color);
        if (!itemToSave) return state;
        
        return {
          items: state.items.filter(i => !(i.product_id === product_id && i.size === size && i.color === color)),
          savedForLater: [...state.savedForLater, itemToSave]
        };
      }),

      moveToCart: (product_id, size, color) => set((state) => {
        const itemToMove = state.savedForLater.find(i => i.product_id === product_id && i.size === size && i.color === color);
        if (!itemToMove) return state;

        const existingInCart = state.items.find(i => i.product_id === product_id && i.size === size && i.color === color);
        
        const newSaved = state.savedForLater.filter(i => !(i.product_id === product_id && i.size === size && i.color === color));

        if (existingInCart) {
          return {
            savedForLater: newSaved,
            items: state.items.map(i => 
              (i.product_id === product_id && i.size === size && i.color === color)
                ? { ...i, quantity: i.quantity + itemToMove.quantity }
                : i
            )
          };
        }

        return {
          savedForLater: newSaved,
          items: [...state.items, itemToMove]
        };
      }),

      clearCart: () => set({ items: [] }),

      toggleDrawer: (isOpen) => set((state) => ({ 
        isDrawerOpen: isOpen !== undefined ? isOpen : !state.isDrawerOpen 
      })),

      setItems: (items) => set({ items }),
    }),
    {
      name: 'everywear-cart', // unique name
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items, savedForLater: state.savedForLater }), // don't persist drawer state
    }
  )
);
