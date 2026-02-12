"use client";

import { useAuthStore } from "@/lib/store/useAuthStore";
import { Theme, useThemeStore } from "@/lib/store/useThemeStore";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, GraduationCap, Shield, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LoginForm() {
    const [selectedRole, setSelectedRole] = useState<Theme>("student");
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuthStore();
    const { setTheme } = useThemeStore();
    const router = useRouter();

    // Sync theme with selected role
    useEffect(() => {
        setTheme(selectedRole);
    }, [selectedRole, setTheme]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        login({
            id: "1",
            name: `John Doe (${selectedRole})`,
            role: selectedRole,
            email: `${selectedRole}@campus.edu`,
        });

        router.push(`/${selectedRole}`);
        setIsLoading(false);
    };

    const roles: { id: Theme; label: string; icon: any }[] = [
        { id: "student", label: "Student", icon: GraduationCap },
        { id: "teacher", label: "Teacher", icon: User },
        { id: "admin", label: "Admin", icon: Shield },
    ];

    return (
        <div className="w-full max-w-md p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl relative overflow-hidden">
            {/* Decorative gradient blob */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/30 rounded-full blur-3xl" />

            <div className="relative z-10">
                <h2 className="text-3xl font-bold text-center mb-2 text-gray-800 dark:text-white">
                    Welcome Back
                </h2>
                <p className="text-center text-gray-500 mb-8">
                    Sign in to your {selectedRole} account
                </p>

                {/* Role Toggle */}
                <div className="flex p-1 bg-white/20 rounded-xl mb-8 relative">
                    <div className="absolute inset-0 bg-white/5 rounded-xl pointer-events-none" />
                    {roles.map((role) => {
                        const Icon = role.icon;
                        const isSelected = selectedRole === role.id;
                        return (
                            <button
                                key={role.id}
                                onClick={() => setSelectedRole(role.id)}
                                className={cn(
                                    "flex-1 flex flex-col items-center gap-1 py-2 rounded-lg text-sm font-medium transition-all duration-300 relative z-10",
                                    isSelected
                                        ? "bg-white shadow-lg text-primary scale-105"
                                        : "text-gray-600 dark:text-gray-300 hover:bg-white/10"
                                )}
                            >
                                <Icon size={18} />
                                <span>{role.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
                            User ID
                        </label>
                        <input
                            type="text"
                            required
                            className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-gray-400"
                            placeholder="Enter your ID"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
                            Password
                        </label>
                        <input
                            type="password"
                            required
                            className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-gray-400"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 mt-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                Login <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
