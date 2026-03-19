import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '@/types'

interface WishlistState {
  items: Product[]
  add:    (p: Product) => void
  remove: (id: string) => void
  toggle: (p: Product) => void
  has:    (id: string) => boolean
  clear:  () => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      add: (p) =>
        set((s) => ({
          items: s.items.find((i) => (i.id || i._id) === (p.id || p._id))
            ? s.items
            : [...s.items, p],
        })),

      remove: (id) =>
        set((s) => ({
          items: s.items.filter((i) => (i.id || i._id) !== id),
        })),

      toggle: (p) => {
        const id = p.id || p._id
        get().has(id) ? get().remove(id) : get().add(p)
      },

      has: (id) =>
        get().items.some((i) => (i.id || i._id) === id),

      clear: () => set({ items: [] }),
    }),
    { name: 'Perfect Pair:wishlist' }
  )
)