import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Theme } from './useThemeStore';

type UserRole = Theme; // Using Theme type as Role for simplicity since they map 1:1

interface User {
    id: string;
    name: string;
    role: UserRole;
    email: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (user: User) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            login: (user) => set({ user, isAuthenticated: true }),
            logout: () => set({ user: null, isAuthenticated: false }),
        }),
        {
            name: 'auth-storage',
        }
    )
);
