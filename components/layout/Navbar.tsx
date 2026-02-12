"use client";

import { useAuthStore } from "@/lib/store/useAuthStore";
import { useThemeStore } from "@/lib/store/useThemeStore";
import { Bell, Menu, Search, User } from "lucide-react";
import { motion } from "framer-motion";

export function Navbar({ onMenuClick }: { onMenuClick?: () => void }) {
    const { user } = useAuthStore();
    const { theme } = useThemeStore();

    return (
        <motion.header
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white/5 backdrop-blur-md border-b border-white/10"
        >
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="p-2 rounded-lg hover:bg-white/10 md:hidden"
                >
                    <Menu size={24} />
                </button>

                {/* Breadcrumb or Page Title Placeholder */}
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white hidden sm:block">
                    Welcome back, {user?.name || "Guest"}
                </h2>
            </div>

            <div className="flex items-center gap-4">
                {/* Search Bar */}
                <div className="relative hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="pl-10 pr-4 py-2 rounded-full bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm transition-all w-64"
                    />
                </div>

                {/* Notifications */}
                <button className="relative p-2 rounded-full hover:bg-white/10 transition-colors group">
                    <Bell size={20} className="text-gray-600 dark:text-gray-300 group-hover:text-primary transition-colors" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                </button>

                {/* User Profile */}
                <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-gray-800 dark:text-white">{user?.name}</p>
                        <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-[2px]">
                        <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center overflow-hidden">
                            <User size={20} className="text-gray-500" />
                            {/* Use Image component for real avatar */}
                        </div>
                    </div>
                </div>
            </div>
        </motion.header>
    );
}
