"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const timeSlots = ["09:00", "10:00", "11:00", "12:00", "01:00", "02:00", "03:00", "04:00"];

const schedule = [
    { day: "Mon", start: "09:00", end: "10:00", subject: "Data Structures", class: "CS-A", room: "Lab 3", color: "bg-teal-500/20 border-teal-500/50" },
    { day: "Tue", start: "11:00", end: "01:00", subject: "Algorithms", class: "CS-B", room: "Hall B", color: "bg-emerald-500/20 border-emerald-500/50" },
    { day: "Wed", start: "10:00", end: "12:00", subject: "Project Lab", class: "B.Tech Final", room: "Lab 1", color: "bg-cyan-500/20 border-cyan-500/50" },
    { day: "Fri", start: "02:00", end: "04:00", subject: "Faculty Meeting", class: "Staff", room: "Conf Room", color: "bg-gray-500/20 border-gray-500/50" },
];

export default function TeacherTimetablePage() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-full flex flex-col"
        >
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">My Schedule</h1>
                <button className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition-colors text-sm">
                    Sync with Calendar
                </button>
            </div>

            <div className="flex-1 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-xl p-6 relative">
                <div className="grid grid-cols-6 h-full gap-4">
                    <div className="flex flex-col justify-between py-12 pr-4 border-r border-white/10">
                        {timeSlots.map((time) => (
                            <div key={time} className="text-sm text-gray-400 font-medium -mt-3">{time}</div>
                        ))}
                    </div>

                    {weekDays.map((day) => (
                        <div key={day} className="relative flex flex-col">
                            <h3 className="text-center font-bold mb-4 uppercase text-gray-500 tracking-wider">{day}</h3>
                            <div className="flex-1 relative rounded-2xl bg-white/5">
                                {timeSlots.map((_, i) => (
                                    <div key={i} className="absolute w-full border-t border-white/5" style={{ top: `${(i / (timeSlots.length - 1)) * 100}%` }} />
                                ))}
                                {schedule.filter(s => s.day === day).map((cls, idx) => {
                                    const startHour = parseInt(cls.start.split(":")[0]);
                                    const endHour = parseInt(cls.end.split(":")[0]);
                                    const sH = startHour < 8 ? startHour + 12 : startHour;
                                    const eH = endHour < 8 ? endHour + 12 : endHour;
                                    const duration = eH - sH;
                                    const top = ((sH - 9) / (16 - 9)) * 100;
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
                                            <span className="text-xs mt-1 opacity-70 block">{cls.class} • {cls.room}</span>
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
