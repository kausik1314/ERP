"use client";

import { useAuthStore } from "@/lib/store/useAuthStore";
import { Camera, Mail, MapPin, Phone, Save, User } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

import { IdCard3D } from "@/components/3d/IdCard3D";

export default function ProfilePage() {
    const { user } = useAuthStore();
    const [isEditing, setIsEditing] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
        >
            <div className="relative mb-20">
                {/* Cover Image */}
                <div className="h-48 rounded-3xl bg-gradient-to-r from-primary to-secondary w-full" />

                {/* Profile Stats Card Overlay */}
                <div className="absolute -bottom-16 left-8 flex items-end gap-6">
                    <div className="relative">
                        <div className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-900 bg-gray-200 overflow-hidden flex items-center justify-center">
                            <User size={64} className="text-gray-400" />
                            {/* <img src="..." /> */}
                        </div>
                        <button className="absolute bottom-2 right-2 p-2 rounded-full bg-white text-gray-800 shadow-lg hover:bg-gray-100 transition-colors">
                            <Camera size={16} />
                        </button>
                    </div>
                    <div className="mb-4">
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
                            {user?.name || "John Doe"}
                        </h1>
                        <p className="text-gray-500 font-medium">Computer Science • Semester 6</p>
                    </div>
                </div>

                <div className="absolute top-4 right-4 sm:top-auto sm:bottom-4 sm:right-8">
                    <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="px-6 py-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/20 hover:bg-white/30 transition-all font-medium text-white shadow-lg"
                    >
                        {isEditing ? "Cancel" : "Edit Profile"}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: Progress & Quick Info */}
                <div className="space-y-6">
                    <div className="bg-[#0f172a] border border-white/10 rounded-3xl shadow-lg ring-1 ring-white/10 overflow-hidden">
                        <IdCard3D name={user?.name || "John Doe"} role="Student" department="Computer Science" idNumber="CS2024001" accentColor="#3b82f6" />
                    </div>

                    <div className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-lg">
                        <h3 className="font-semibold mb-4">Profile Completion</h3>
                        <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-gray-500">85% Completed</span>
                        </div>
                        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full w-[85%] bg-green-500 rounded-full" />
                        </div>
                    </div>

                    <div className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-lg space-y-4">
                        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                            <Mail size={18} />
                            <span>{user?.email}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                            <Phone size={18} />
                            <span>+1 234 567 890</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                            <MapPin size={18} />
                            <span>New York, USA</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Form */}
                <div className="md:col-span-2 p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-lg">
                    <h3 className="text-xl font-bold mb-6">Personal Information</h3>
                    <form className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-500">Full Name</label>
                            <input type="text" defaultValue={user?.name} disabled={!isEditing} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-500">Student ID</label>
                            <input type="text" defaultValue="CS2024001" disabled className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 opacity-50 cursor-not-allowed" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-500">Email Address</label>
                            <input type="email" defaultValue={user?.email} disabled={!isEditing} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-500">Phone Number</label>
                            <input type="tel" defaultValue="+1 234 567 890" disabled={!isEditing} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50" />
                        </div>
                        <div className="space-y-2 sm:col-span-2">
                            <label className="text-sm font-medium text-gray-500">Address</label>
                            <textarea defaultValue="123 Campus Avenue, Academic City, NY 10001" disabled={!isEditing} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 h-24 resize-none" />
                        </div>

                        {isEditing && (
                            <div className="sm:col-span-2 flex justify-end">
                                <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-3 bg-primary text-white rounded-xl shadow-lg hover:bg-primary/90 transition-colors flex items-center gap-2">
                                    <Save size={18} /> Save Changes
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </motion.div>
    );
}
