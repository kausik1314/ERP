"use client";

import { useThemeStore } from "@/lib/store/useThemeStore";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Check, Search, X } from "lucide-react";
import { useState } from "react";

export default function AttendancePage() {
    const [selectedClass, setSelectedClass] = useState("CS-A");
    const [students, setStudents] = useState([
        { id: 1, name: "Alice Johnson", roll: "101", status: "Present" },
        { id: 2, name: "Bob Smith", roll: "102", status: "Present" },
        { id: 3, name: "Charlie Brown", roll: "103", status: "Absent" },
        { id: 4, name: "David Williams", roll: "104", status: "Present" },
        { id: 5, name: "Eva Davis", roll: "105", status: "Late" },
    ]);

    const toggleStatus = (id: number, status: string) => {
        setStudents(students.map(s => s.id === id ? { ...s, status } : s));
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <h1 className="text-3xl font-bold">Mark Attendance</h1>
                <div className="flex gap-4">
                    <select
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                        className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                        <option value="CS-A">Class CS-A</option>
                        <option value="CS-B">Class CS-B</option>
                    </select>
                    <button className="px-6 py-2 bg-primary text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
                        Submit Attendance
                    </button>
                </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-white/10 flex justify-between items-center">
                    <h3 className="font-semibold text-lg">{selectedClass} - Data Structures</h3>
                    <div className="relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="text" placeholder="Search student..." className="pl-9 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                    </div>
                </div>

                <table className="w-full text-left">
                    <thead className="bg-white/5">
                        <tr>
                            <th className="p-4 font-semibold text-gray-500">Roll No</th>
                            <th className="p-4 font-semibold text-gray-500">Student Name</th>
                            <th className="p-4 font-semibold text-gray-500 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student) => (
                            <tr key={student.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="p-4 font-mono text-gray-500">{student.roll}</td>
                                <td className="p-4 font-medium">{student.name}</td>
                                <td className="p-4 flex justify-center gap-2">
                                    {["Present", "Absent", "Late"].map((status) => (
                                        <motion.button
                                            key={status}
                                            whileTap={{ scale: 0.9 }}
                                            layout
                                            onClick={() => toggleStatus(student.id, status)}
                                            className={cn(
                                                "px-3 py-1 rounded-full text-xs font-semibold border transition-all relative overflow-hidden",
                                                student.status === status
                                                    ? status === "Present" ? "bg-green-500 text-white border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                                                        : status === "Absent" ? "bg-red-500 text-white border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]"
                                                            : "bg-yellow-500 text-white border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.4)]"
                                                    : "bg-transparent border-gray-300 text-gray-500 hover:border-gray-400"
                                            )}
                                        >
                                            {status}
                                        </motion.button>
                                    ))}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
}
