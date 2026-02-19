import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface UserData {
  id: number
  username: string
  email: string
  accessToken: string
}

interface UserStore {
  userData: UserData | null
  setUserData: (data: UserData) => void
  logout: () => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      userData: null,
      setUserData: (data: UserData) => set({ userData: data }),
      logout: () => {
        console.log('Logging out user')
        set({ userData: null })
      },
    }),
    {
      name: 'user-store',
    },
  ),
)
