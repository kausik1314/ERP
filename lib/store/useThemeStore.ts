import { create } from 'zustand';

export type Theme = 'student' | 'teacher' | 'admin';

interface ThemeState {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
    theme: 'student', // Default theme
    setTheme: (theme) => set({ theme }),
}));
