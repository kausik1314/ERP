import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface InfoCardProps {
    label: string;
    value: string;
    subtext?: string;
    icon: LucideIcon;
    color?: string; // Tailwind class component for color (e.g. "bg-blue-500")
    className?: string;
}

export function InfoCard({ label, value, subtext, icon: Icon, color = "bg-primary", className }: InfoCardProps) {
    return (
        <div className={cn(
            "p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl flex items-start justify-between hover:scale-[1.02] transition-transform",
            className
        )}>
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{label}</p>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{value}</h3>
                {subtext && <p className="text-xs text-gray-400 mt-1">{subtext}</p>}
            </div>
            <div className={cn("p-3 rounded-xl text-white shadow-lg", color)}>
                <Icon size={24} />
            </div>
        </div>
    );
}
