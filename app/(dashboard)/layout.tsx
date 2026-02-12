"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isAuthenticated } = useAuthStore();
    const router = useRouter();
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;

        if (!isAuthenticated) {
            router.push("/login");
            return;
        }

        // Basic Role Protection
        if (user) {
            if (pathname.startsWith("/admin") && user.role !== "admin") {
                router.push(`/${user.role}`);
            } else if (pathname.startsWith("/teacher") && user.role !== "teacher") {
                router.push(`/${user.role}`);
            } else if (pathname.startsWith("/student") && user.role !== "student") {
                router.push(`/${user.role}`);
            }
        }
    }, [isAuthenticated, user, pathname, router, mounted]);

    if (!mounted || !isAuthenticated) {
        return null; // Or a loading spinner
    }

    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col md:ml-64 relative transition-all duration-300">
                <Navbar />
                <main className="flex-1 overflow-auto p-6 relative z-10 scrollbar-hide">
                    {children}
                </main>
            </div>
        </div>
    );
}
