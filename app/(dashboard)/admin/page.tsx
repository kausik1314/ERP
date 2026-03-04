"use client";

import { AttendanceChart } from "@/components/dashboard/AttendanceChart";
import { FeeAnalyticsChart } from "@/components/dashboard/FeeAnalyticsChart";
import { InfoCard } from "@/components/ui/InfoCard";
import { Building2, CreditCard, Users, GraduationCap } from "lucide-react";
import { motion, Variants } from "framer-motion";

export default function AdminDashboardPage() {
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
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-600 dark:from-amber-200 dark:to-orange-400">
                        System Administration
                    </h1>
                    <p className="text-gray-500">Overview of the entire institute.</p>
                </div>
                <div>
                    <span className="px-4 py-2 rounded-lg bg-green-500/20 text-green-600 font-medium text-sm">System Healthy</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <motion.div variants={item}>
                    <InfoCard icon={Users} label="Total Students" value="2,845" subtext="+12% from last year" color="bg-blue-600" />
                </motion.div>
                <motion.div variants={item}>
                    <InfoCard icon={GraduationCap} label="Total Staff" value="148" color="bg-purple-600" />
                </motion.div>
                <motion.div variants={item}>
                    <InfoCard icon={Building2} label="Departments" value="12" color="bg-cyan-600" />
                </motion.div>
                <motion.div variants={item}>
                    <InfoCard icon={CreditCard} label="Revenue" value="$2.4M" subtext="In fees this year" color="bg-emerald-600" />
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div variants={item} className="lg:col-span-2 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl">
                    <h3 className="text-lg font-bold mb-4">Institute Analytics</h3>
                    <div className="h-64 flex items-center justify-center text-gray-500">
                        <FeeAnalyticsChart />
                    </div>
                </motion.div>

                <motion.div variants={item} className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl">
                    <h3 className="text-lg font-bold mb-4">Overall Attendance</h3>
                    <div className="flex justify-center py-4">
                        <AttendanceChart percentage={89} />
                    </div>
                    <p className="text-center text-sm text-gray-500 mt-2">Target: 95%</p>
                </motion.div>
            </div>
        </motion.div>
    );
}
