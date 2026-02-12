"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const timeSlots = [
    "09:00", "10:00", "11:00", "12:00", "01:00", "02:00", "03:00", "04:00"
];

const schedule = [
    { day: "Mon", start: "09:00", end: "10:00", subject: "Data Structures", room: "Lab 3", color: "bg-blue-500/20 border-blue-500/50" },
    { day: "Mon", start: "11:00", end: "01:00", subject: "Database Mgmt", room: "Hall B", color: "bg-purple-500/20 border-purple-500/50" },
    { day: "Tue", start: "10:00", end: "11:00", subject: "Algorithms", room: "Hall A", color: "bg-pink-500/20 border-pink-500/50" },
    { day: "Wed", start: "09:00", end: "11:00", subject: "Software Eng.", room: "Room 401", color: "bg-teal-500/20 border-teal-500/50" },
    { day: "Thu", start: "02:00", end: "04:00", subject: "AI Lab", room: "Lab 1", color: "bg-indigo-500/20 border-indigo-500/50" },
    { day: "Fri", start: "10:00", end: "12:00", subject: "Web Dev", room: "Lab 2", color: "bg-orange-500/20 border-orange-500/50" },
];

export default function TimetablePage() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-full flex flex-col"
        >
            <h1 className="text-3xl font-bold mb-6">Weekly Schedule</h1>

            <div className="flex-1 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-xl p-6 relative">
                <div className="grid grid-cols-6 h-full gap-4">

                    {/* Time Column */}
                    <div className="flex flex-col justify-between py-12 pr-4 border-r border-white/10">
                        {timeSlots.map((time) => (
                            <div key={time} className="text-sm text-gray-400 font-medium -mt-3">
                                {time}
                            </div>
                        ))}
                    </div>

                    {/* Days Columns */}
                    {weekDays.map((day) => (
                        <div key={day} className="relative flex flex-col">
                            <h3 className="text-center font-bold mb-4 uppercase text-gray-500 tracking-wider">
                                {day}
                            </h3>
                            <div className="flex-1 relative rounded-2xl bg-white/5">
                                {/* Horizontal grid lines */}
                                {timeSlots.map((_, i) => (
                                    <div key={i} className="absolute w-full border-t border-white/5" style={{ top: `${(i / (timeSlots.length - 1)) * 100}%` }} />
                                ))}

                                {schedule.filter(s => s.day === day).map((cls, idx) => {
                                    // Simple logic to place items relative to 09:00 start
                                    const startHour = parseInt(cls.start.split(":")[0]);
                                    const endHour = parseInt(cls.end.split(":")[0]);

                                    // Adjust 01:00 PM etc to 24h for calculation
                                    const sH = startHour < 8 ? startHour + 12 : startHour;
                                    const eH = endHour < 8 ? endHour + 12 : endHour;

                                    const duration = eH - sH;
                                    const top = ((sH - 9) / (16 - 9)) * 100; // 9am to 4pm range (7 hours? No 9,10,11,12,1,2,3,4 = 7 slots? wait. 16-9 = 7)
                                    // timeSlots length is 8 (9,10,11,12,1,2,3,4). Total 7 hours duration covered?
                                    const height = (duration / 7) * 100;

                                    return (
                                        <motion.div
                                            key={idx}
                                            whileHover={{ scale: 1.05, zIndex: 10 }}
                                            className={cn(
                                                "absolute w-[95%] left-[2.5%] rounded-xl p-3 border shadow-sm backdrop-blur-sm cursor-pointer flex flex-col justify-center",
                                                cls.color
                                            )}
                                            style={{ top: `${top}%`, height: `${height}%` }}
                                        >
                                            <span className="text-xs font-semibold opacity-70">{cls.start} - {cls.end}</span>
                                            <span className="font-bold leading-tight">{cls.subject}</span>
                                            <span className="text-xs mt-1 opacity-50">{cls.room}</span>
                                        </motion.div>
                                    )
                                })}
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </motion.div>
    );
}
