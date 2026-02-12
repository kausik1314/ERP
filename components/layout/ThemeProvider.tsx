"use client";

import { useEffect, useState } from 'react';
import { useThemeStore } from '@/lib/store/useThemeStore';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const { theme } = useThemeStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        const root = document.documentElement;
        root.setAttribute('data-theme', theme);
    }, [theme]);

    if (!mounted) {
        return <>{children}</>; // Render children without theme attribute initially to avoid hydration mismatch if possible, or just render. 
        // Actually, setting attribute on html is separate from React tree usually, but let's be safe.
        // Ideally we want to avoid FOUC.
        // For now, simplicity.
    }

    return <>{children}</>;
}
