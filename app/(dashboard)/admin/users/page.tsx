"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Edit, MoreVertical, Search, Trash2, UserPlus, Users } from "lucide-react";
import { useState } from "react";

export default function UserManagementPage() {
    const [users, setUsers] = useState([
        { id: 1, name: "John Doe", role: "Student", email: "john@campus.edu", status: "Active" },
        { id: 2, name: "Jane Smith", role: "Student", email: "jane@campus.edu", status: "Active" },
        { id: 3, name: "Robert Wilson", role: "Teacher", email: "robert@campus.edu", status: "On Leave" },
        { id: 4, name: "Emily Davis", role: "Teacher", email: "emily@campus.edu", status: "Active" },
        { id: 5, name: "Michael Brown", role: "Student", email: "michael@campus.edu", status: "Suspended" },
    ]);

    const [filter, setFilter] = useState("All");

    const filteredUsers = filter === "All" ? users : users.filter(u => u.role === filter);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold">User Management</h1>
                    <p className="text-gray-500">Manage students, teachers, and staff access.</p>
                </div>
                <button className="px-6 py-2 bg-primary text-white rounded-xl shadow-lg hover:bg-primary/90 transition-colors flex items-center gap-2">
                    <UserPlus size={18} /> Add New User
                </button>
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex gap-2">
                        {["All", "Student", "Teacher", "Staff"].map((role) => (
                            <button
                                key={role}
                                onClick={() => setFilter(role)}
                                className={cn(
                                    "px-4 py-1.5 rounded-lg text-sm font-medium transition-colors",
                                    filter === role ? "bg-white/20 text-white" : "text-gray-500 hover:bg-white/10"
                                )}
                            >
                                {role}
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full md:w-64">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="text" placeholder="Search users..." className="w-full pl-9 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5">
                            <tr>
                                <th className="p-4 font-semibold text-gray-500">Name</th>
                                <th className="p-4 font-semibold text-gray-500">Role</th>
                                <th className="p-4 font-semibold text-gray-500">Email</th>
                                <th className="p-4 font-semibold text-gray-500">Status</th>
                                <th className="p-4 font-semibold text-gray-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="p-4 flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                                            <span className="text-xs font-bold">{user.name.charAt(0)}</span>
                                        </div>
                                        <span className="font-medium">{user.name}</span>
                                    </td>
                                    <td className="p-4">
                                        <span className={cn("px-2 py-1 rounded-md text-xs font-semibold",
                                            user.role === "Student" ? "bg-blue-500/10 text-blue-500" :
                                                user.role === "Teacher" ? "bg-teal-500/10 text-teal-500" :
                                                    "bg-gray-500/10 text-gray-500"
                                        )}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="p-4 text-gray-500">{user.email}</td>
                                    <td className="p-4">
                                        <span className={cn("flex items-center gap-1.5 text-sm",
                                            user.status === "Active" ? "text-green-500" :
                                                user.status === "Suspended" ? "text-red-500" :
                                                    "text-yellow-500"
                                        )}>
                                            <div className={cn("w-1.5 h-1.5 rounded-full",
                                                user.status === "Active" ? "bg-green-500" :
                                                    user.status === "Suspended" ? "bg-red-500" :
                                                        "bg-yellow-500"
                                            )} />
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-blue-500 transition-colors">
                                                <Edit size={16} />
                                            </button>
                                            <button className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-red-500 transition-colors">
                                                <Trash2 size={16} />
                                            </button>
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
