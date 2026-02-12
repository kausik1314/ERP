"use client";

import { InfoCard } from "@/components/ui/InfoCard";
import { BookOpen, CheckCircle, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function AcademicsPage() {
    const subjects = [
        { code: "CS301", name: "Data Structures", credits: 4, grade: "A", status: "Completed" },
        { code: "CS302", name: "Database Mgmt", credits: 4, grade: "-", status: "In Progress" },
        { code: "CS303", name: "Software Eng.", credits: 3, grade: "-", status: "In Progress" },
        { code: "CS304", name: "Algorithms", credits: 4, grade: "-", status: "In Progress" },
        { code: "MA201", name: "Linear Algebra", credits: 3, grade: "B+", status: "Completed" },
        { code: "HU101", name: "Tech Writing", credits: 2, grade: "A-", status: "Completed" },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
        >
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Academic Records</h1>
                    <p className="text-gray-500">Track your progress and grades.</p>
                </div>
                <div className="flex gap-4">
                    <InfoCard icon={BookOpen} label="Total Subjects" value="6" className="w-48 bg-white/5" />
                    <InfoCard icon={CheckCircle} label="Credits Earned" value="18" className="w-48 bg-white/5" />
                </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/10">
                                <th className="p-6 font-semibold text-gray-600 dark:text-gray-300">Code</th>
                                <th className="p-6 font-semibold text-gray-600 dark:text-gray-300">Subject Name</th>
                                <th className="p-6 font-semibold text-gray-600 dark:text-gray-300">Credits</th>
                                <th className="p-6 font-semibold text-gray-600 dark:text-gray-300">Grade</th>
                                <th className="p-6 font-semibold text-gray-600 dark:text-gray-300">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {subjects.map((sub, idx) => (
                                <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="p-6 font-medium">{sub.code}</td>
                                    <td className="p-6 font-bold text-lg">{sub.name}</td>
                                    <td className="p-6">{sub.credits}</td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${sub.grade.startsWith('A') ? 'bg-green-500/20 text-green-600' :
                                                sub.grade.startsWith('B') ? 'bg-yellow-500/20 text-yellow-600' :
                                                    'bg-gray-500/20 text-gray-500'
                                            }`}>
                                            {sub.grade}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-2">
                                            {sub.status === 'Completed' ? <CheckCircle size={16} className="text-green-500" /> : <Clock size={16} className="text-blue-500" />}
                                            {sub.status}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );
}
