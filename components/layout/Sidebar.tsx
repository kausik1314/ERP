"use client";

import { useAuthStore } from "@/lib/store/useAuthStore";
import { useThemeStore } from "@/lib/store/useThemeStore";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
    BookOpen,
    Calendar,
    CheckSquare,
    CreditCard,
    Home,
    LayoutDashboard,
    Library,
    LogOut,
    Settings,
    Users,
    Utensils,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
    const { user, logout } = useAuthStore();
    const { theme } = useThemeStore(); // Could also derive from user.role
    const pathname = usePathname();

    if (!user) return null;

    const role = user.role;

    const commonLinks = [
        { icon: Settings, label: "Settings", href: "/settings" },
    ];

    const roleLinks = {
        student: [
            { icon: LayoutDashboard, label: "Dashboard", href: "/student" },
            { icon: Users, label: "Profile", href: "/student/profile" },
            { icon: BookOpen, label: "Academics", href: "/student/academics" },
            { icon: Calendar, label: "Timetable", href: "/student/timetable" },
            { icon: CheckSquare, label: "Attendance", href: "/student/attendance" },
            { icon: Library, label: "Library", href: "/student/library" },
            { icon: CreditCard, label: "Dues", href: "/student/fees" }, // 'Dues' mapped to fees
            { icon: Utensils, label: "Canteen", href: "/student/canteen" },
        ],
        teacher: [
            { icon: LayoutDashboard, label: "Dashboard", href: "/teacher" },
            { icon: Users, label: "Profile", href: "/teacher/profile" },
            { icon: Calendar, label: "Timetable", href: "/teacher/timetable" },
            { icon: CheckSquare, label: "Attendance", href: "/teacher/attendance" },
            { icon: BookOpen, label: "Notes", href: "/teacher/notes" },
        ],
        admin: [
            { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
            { icon: Users, label: "Manage Users", href: "/admin/users" },
            { icon: BookOpen, label: "Subjects", href: "/admin/subjects" },
            { icon: Calendar, label: "Timetables", href: "/admin/timetables" },
            { icon: CreditCard, label: "Fees", href: "/admin/fees" },
        ],
    };

    const links = [...(roleLinks[role] || []), ...commonLinks];

    return (
        <motion.aside
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="fixed left-0 top-0 h-full w-64 p-4 z-40 hidden md:flex flex-col"
        >
            <div className="h-full rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl flex flex-col overflow-hidden">
                {/* Logo Area */}
                <div className="p-6 flex items-center justify-center border-b border-white/10">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        CampusSphere
                    </h1>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-2">
                    {links.map((link) => {
                        const isActive = pathname === link.href;
                        const Icon = link.icon;

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                                    isActive
                                        ? "bg-primary/20 text-primary border border-primary/30 shadow-lg shadow-primary/10"
                                        : "text-gray-500 hover:bg-white/10 hover:text-white dark:text-gray-400"
                                )}
                            >
                                <div className={cn(
                                    "p-2 rounded-lg transition-colors",
                                    isActive ? "bg-primary text-white" : "bg-white/5 text-gray-500 group-hover:text-white"
                                )}>
                                    <Icon size={20} />
                                </div>
                                <span className="font-medium">{link.label}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="active-pill"
                                        className="absolute left-0 w-1 h-8 bg-primary rounded-r-full"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Logout Area */}
                <div className="p-4 border-t border-white/10">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-500 transition-colors"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </div>
        </motion.aside>
    );
}
