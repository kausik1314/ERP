"use client";

import { useAuthStore } from "@/lib/store/useAuthStore";
import { AttendanceChart } from "@/components/dashboard/AttendanceChart";
import { InfoCard } from "@/components/ui/InfoCard";
import { BookOpen, Calendar, CheckSquare, Users } from "lucide-react";
import { motion, Variants } from "framer-motion";

export default function TeacherDashboardPage() {
    const { user } = useAuthStore();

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
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-700 to-teal-500 dark:from-teal-300 dark:to-teal-100">
                        Teacher Dashboard
                    </h1>
                    <p className="text-gray-500">Manage your classes and students efficiently.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-primary text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
                        Take Attendance
                    </button>
                    <button className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition-colors">
                        View Schedule
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <motion.div variants={item}>
                    <InfoCard icon={Users} label="Total Students" value="142" color="bg-teal-500" />
                </motion.div>
                <motion.div variants={item}>
                    <InfoCard icon={BookOpen} label="Classes Today" value="4" color="bg-emerald-500" />
                </motion.div>
                <motion.div variants={item}>
                    <InfoCard icon={CheckSquare} label="Attendance Taken" value="1/4" subtext="3 Pending" color="bg-orange-500" />
                </motion.div>
                <motion.div variants={item}>
                    <InfoCard icon={Calendar} label="Upcoming Events" value="2" color="bg-blue-500" />
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Today's Classes */}
                <motion.div variants={item} className="lg:col-span-2 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl">
                    <h3 className="text-lg font-semibold mb-6">Today's Schedule</h3>
                    <div className="space-y-4">
                        {[
                            { time: "09:00 - 10:00", subject: "Data Structures", class: "Class CS-A", room: "Lab 3", color: "border-l-4 border-l-teal-500" },
                            { time: "11:00 - 12:00", subject: "Database Mgmt", class: "Class CS-B", room: "Hall B", color: "border-l-4 border-l-purple-500" },
                            { time: "02:00 - 03:00", subject: "Algorithms", class: "Class CS-A", room: "Hall A", color: "border-l-4 border-l-pink-500" },
                            { time: "04:00 - 05:00", subject: "Project Review", class: "Final Year", room: "Conference", color: "border-l-4 border-l-blue-500" }
                        ].map((cls, idx) => (
                            <div key={idx} className={`p - 4 bg - white / 5 rounded - xl border border - white / 10 hover: bg - white / 10 transition - colors flex justify - between items - center ${cls.color} `}>
                                <div>
                                    <h4 className="font-bold text-lg">{cls.subject}</h4>
                                    <p className="text-sm text-gray-500">{cls.class} • {cls.room}</p>
                                </div>
                                <div className="text-right">
                                    <div className="font-mono font-medium text-lg">{cls.time}</div>
                                    <button className="text-xs text-primary underline mt-1">Mark Attendance</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Quick Actions / Notifications */}
                <motion.div variants={item} className="space-y-6">
                    <div className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl">
                        <h3 className="text-lg font-semibold mb-4">Pending Tasks</h3>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                                <div className="w-2 h-2 rounded-full bg-red-500" />
                                Upload marks for CS301 (Mid-sem)
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                Approve leave request (John Doe)
                            </li>
                        </ul>
                    </div>

                    <div className="p-6 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl">
                        <h3 className="text-lg font-semibold mb-2">Class Performance</h3>
                        <p className="text-sm text-gray-500 mb-4">Average attendance this week</p>
                        <div className="h-32 flex items-center justify-center">
                            <AttendanceChart percentage={92} />
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
