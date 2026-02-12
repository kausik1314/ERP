"use client";

import {
    ArcElement,
    Chart as ChartJS,
    Legend,
    Tooltip,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export function AttendanceChart({ percentage }: { percentage: number }) {
    const data = {
        labels: ['Present', 'Absent'],
        datasets: [
            {
                data: [percentage, 100 - percentage],
                backgroundColor: [
                    'rgba(99, 102, 241, 0.8)', // Primary (Indigo)
                    'rgba(229, 231, 235, 0.2)', // Light Gray
                ],
                borderColor: [
                    'rgba(99, 102, 241, 1)',
                    'rgba(229, 231, 235, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        cutout: '70%',
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                enabled: false
            }
        },
        maintainAspectRatio: false,
    };

    return (
        <div className="relative h-48 w-48 flex items-center justify-center">
            <Doughnut data={data} options={options} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-gray-800 dark:text-white">{percentage}%</span>
                <span className="text-xs text-gray-400">Attendance</span>
            </div>
        </div>
    );
}
