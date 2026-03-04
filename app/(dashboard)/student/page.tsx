"use client";

import { AttendanceChart } from "@/components/dashboard/AttendanceChart";
import { GPAChart } from "@/components/dashboard/GPAChart";
import { InfoCard } from "@/components/ui/InfoCard";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { cn } from "@/lib/utils";
import { BookOpen, Calendar, Clock, CreditCard, GraduationCap, TrendingUp } from "lucide-react";
import { motion, Variants } from "framer-motion";

export default function StudentDashboardPage() {
    const { user } = useAuthStore();

    // Default to a fallback name if undefined
    const userName = user?.name || "John Doe";

    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1
            }
        }
    };

    const item: Variants = {
        hidden: { y: 30, scale: 0.95, opacity: 0 },
        show: { y: 0, scale: 1, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
    };

    return (
        <motion.div
            className="space-y-6"
            variants={container}
            initial="hidden"
            animate="show"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300">
                        Overview
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400">Here is what is happening with your academics today.</p>
                </div>
                <div className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl backdrop-blur-md text-sm font-medium">
                    Semester 6 • Computer Science
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div variants={item}>
                    <InfoCard icon={GraduationCap} label="Current GPA" value="3.8" subtext="+0.2 from last sem" color="bg-indigo-500" />
                </motion.div>
                <motion.div variants={item}>
                    <InfoCard icon={Calendar} label="Total Credits" value="124" subtext="28 remaining" color="bg-violet-500" />
                </motion.div>
                <motion.div variants={item}>
                    <InfoCard icon={BookOpen} label="Subjects" value="6" subtext="In progress" color="bg-pink-500" />
                </motion.div>
                <motion.div variants={item}>
                    <InfoCard icon={CreditCard} label="Dues Pending" value="$0" subtext="Fully paid" color="bg-emerald-500" />
                </motion.div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* GPA & Performance Chart */}
                <motion.div variants={item} className="lg:col-span-2 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl flex flex-col">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <TrendingUp size={20} className="text-secondary" />
                        Performance History
                    </h3>
                    <div className="flex-1 min-h-[300px]">
                        <GPAChart />
                    </div>
                </motion.div>

                {/* Attendance Widget */}
                <motion.div variants={item} className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl flex flex-col items-center justify-center">
                    <h3 className="text-lg font-semibold mb-4 w-full text-left">Average Attendance</h3>
                    <AttendanceChart percentage={85} />
                    <div className="mt-6 w-full space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500 dark:text-gray-400">Total Lectures</span>
                            <span className="font-semibold">342</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500 dark:text-gray-400">Attended</span>
                            <span className="font-semibold">291</span>
                        </div>
                    </div>
                </motion.div>

            </div>

            {/* Upcoming Schedule Row */}
            <motion.div variants={item} className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <Clock size={20} className="text-primary" />
                    Today's Schedule
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { time: "09:00 AM", subject: "Data Structures", room: "Lab 3", status: "Completed" },
                        { time: "11:00 AM", subject: "Database Mgmt", room: "Hall B", status: "Ongoing", active: true },
                        { time: "02:00 PM", subject: "Software Eng.", room: "Room 401", status: "Upcoming" },
                        { time: "04:00 PM", subject: "Algorithms", room: "Hall A", status: "Upcoming" }
                    ].map((cls, idx) => (
                        <div key={idx} className={cn(
                            "p-4 rounded-2xl border transition-all",
                            cls.active
                                ? "bg-primary/20 border-primary/40 shadow-lg shadow-primary/10"
                                : "bg-white/5 border-white/10 hover:bg-white/10"
                        )}>
                            <div className="flex justify-between mb-2">
                                <span className={cn("text-xs font-bold px-2 py-1 rounded-full", cls.active ? "bg-primary text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-300")}>
                                    {cls.status}
                                </span>
                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{cls.time}</span>
                            </div>
                            <h4 className="font-bold text-lg mb-1">{cls.subject}</h4>
                            <p className="text-sm text-gray-400">{cls.room}</p>
                        </div>
                    ))}
                </div>
            </motion.div>

        </motion.div>
    );
}
