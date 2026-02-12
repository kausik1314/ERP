"use client";

import { InfoCard } from "@/components/ui/InfoCard";
import { motion } from "framer-motion";
import { FileText, Send, Upload } from "lucide-react";
import { useState } from "react";

export default function NotesPage() {
    const [messages, setMessages] = useState([
        { id: 1, to: "Class CS-A", content: "Notes for Unit 3 have been uploaded.", time: "10:30 AM", type: "Announcement" },
        { id: 2, to: "John Doe", content: "Please meet me after class.", time: "09:15 AM", type: "Personal" },
    ]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <h1 className="text-3xl font-bold">Notes & Messaging</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Send Message Card */}
                <div className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl">
                    <h3 className="text-xl font-bold mb-4">Send Update</h3>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-400">Recipient</label>
                            <select className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50">
                                <option>Class CS-A</option>
                                <option>Class CS-B</option>
                                <option>Specific Student</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-400">Message</label>
                            <textarea className="w-full h-32 px-4 py-2 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" placeholder="Type your message here..." />
                        </div>

                        <div className="flex justify-between items-center">
                            <button type="button" className="flex items-center gap-2 text-primary hover:text-primary/70 transition-colors">
                                <Upload size={18} /> Attach File
                            </button>
                            <button type="button" className="px-6 py-2 bg-green-500 text-white rounded-xl shadow-lg hover:bg-green-600 transition-colors flex items-center gap-2">
                                <Send size={18} /> Send
                            </button>
                        </div>
                    </form>
                </div>

                {/* History / Recent */}
                <div className="space-y-6">
                    <div className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl h-full">
                        <h3 className="text-xl font-bold mb-4">Recent Messages</h3>
                        <div className="space-y-4">
                            {messages.map((msg) => (
                                <div key={msg.id} className="p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="font-semibold">{msg.to}</span>
                                        <span className="text-xs text-gray-500">{msg.time}</span>
                                    </div>
                                    <p className="text-sm text-gray-300 mb-2">{msg.content}</p>
                                    <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full">{msg.type}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
