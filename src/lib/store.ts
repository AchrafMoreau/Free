import { create } from 'zustand'

export interface Activity {
  id: string
  title: string
  description: string
  price: number
  rating: number
  image: string
  category: string
  duration: string
  location: string
  agency: string
  agencyId: string
}

export interface Reservation {
  id: string
  activityId: string
  activityTitle: string
  date: string
  guests: number
  totalPrice: number
  status: 'pending' | 'confirmed' | 'cancelled'
}

export interface AppStore {
  // Activities
  activities: Activity[]
  setActivities: (activities: Activity[]) => void
  searchResults: Activity[]
  setSearchResults: (results: Activity[]) => void

  // Filters
  selectedCategory: string | null
  setSelectedCategory: (category: string | null) => void
  priceRange: [number, number]
  setPriceRange: (range: [number, number]) => void

  // Reservations
  reservations: Reservation[]
  addReservation: (reservation: Reservation) => void
  removeReservation: (id: string) => void

  // UI State
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
  error: string | null
  setError: (error: string | null) => void
}

export const useAppStore = create<AppStore>((set) => ({
  activities: [],
  setActivities: (activities) => set({ activities }),
  searchResults: [],
  setSearchResults: (results) => set({ searchResults: results }),

  selectedCategory: null,
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  priceRange: [0, 1000],
  setPriceRange: (range) => set({ priceRange: range }),

  reservations: [],
  addReservation: (reservation) => set((state) => ({
    reservations: [...state.reservations, reservation]
  })),
  removeReservation: (id) => set((state) => ({
    reservations: state.reservations.filter(r => r.id !== id)
  })),

  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  error: null,
  setError: (error) => set({ error })
}))
