import { create } from "zustand";
import { AuthState } from "../types/store/auth-store.type";
import { createJSONStorage, persist } from "zustand/middleware";

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            setUser: (user) => set(() => ({ user })),
            clearUser:() => {
                set(() => ({ user: null }))
                useAuthStore.persist.clearStorage()
            }
        }), 
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => localStorage)
        }
    )
)
