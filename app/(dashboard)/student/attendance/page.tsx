"use client";

import { AttendanceChart } from "@/components/dashboard/AttendanceChart";
import { InfoCard } from "@/components/ui/InfoCard";
import { motion } from "framer-motion";
import { Calendar, CheckCircle, Clock, XCircle } from "lucide-react";

export default function StudentAttendancePage() {
    const records = [
        { date: "2024-03-04", status: "Present", subject: "Data Structures", type: "Lecture" },
        { date: "2024-03-04", status: "Present", subject: "Database Mgmt", type: "Lab" },
        { date: "2024-03-03", status: "Absent", subject: "Algorithms", type: "Lecture" },
        { date: "2024-03-02", status: "Present", subject: "Software Eng.", type: "Lecture" },
        { date: "2024-03-01", status: "Late", subject: "Linear Algebra", type: "Tutorial" },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 flex flex-col h-full"
        >
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-300">
                        Attendance Records
                    </h1>
                    <p className="text-gray-500">View your detailed attendance history.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Stats & Pie Chart */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl flex flex-col items-center">
                        <h3 className="text-lg font-semibold w-full text-left mb-4">Overall Percentage</h3>
                        <AttendanceChart percentage={85} />
                        <div className="w-full mt-6 flex justify-between text-sm text-gray-500">
                            <span>Target: 75%</span>
                            <span className="text-green-500 font-medium">+10% Safe margin</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <InfoCard icon={CheckCircle} label="Present" value="291" color="bg-green-500" />
                        <InfoCard icon={XCircle} label="Absent" value="42" color="bg-red-500" />
                        <InfoCard icon={Clock} label="Late" value="9" color="bg-yellow-500" />
                        <InfoCard icon={Calendar} label="Total" value="342" color="bg-blue-500" />
                    </div>
                </div>

                {/* Recent Logs List */}
                <div className="lg:col-span-2 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl flex flex-col">
                    <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                        <Calendar size={20} className="text-primary" />
                        Recent Logs
                    </h3>

                    <div className="flex-1 overflow-y-auto pr-2 space-y-3">
                        {records.map((rec, i) => (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                key={i}
                                className="p-4 bg-white/5 border border-white/10 rounded-2xl flex justify-between items-center hover:bg-white/10 transition-colors"
                            >
                                <div className="flex flex-col">
                                    <span className="font-bold text-lg">{rec.subject}</span>
                                    <span className="text-sm text-gray-500">{rec.type} • {rec.date}</span>
                                </div>
                                <div>
                                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${rec.status === 'Present' ? 'bg-green-500/20 text-green-500 border border-green-500/30' :
                                            rec.status === 'Absent' ? 'bg-red-500/20 text-red-500 border border-red-500/30' :
                                                'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                                        }`}>
                                        {rec.status}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-4 text-center">
                        <button className="text-primary text-sm font-medium hover:underline">View Older Records</button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
