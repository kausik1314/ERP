"use client";

import {
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LinearScale,
    LineElement,
    PointElement,
    Title,
    Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

export function GPAChart() {
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: false,
            },
        },
        scales: {
            y: {
                beginAtZero: false,
                min: 2.0,
                max: 4.0,
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)'
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        },
    };

    const data = {
        labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6'],
        datasets: [
            {
                label: 'GPA',
                data: [3.2, 3.4, 3.5, 3.3, 3.7, 3.8],
                borderColor: 'rgba(139, 92, 246, 1)', // Secondary (Purple)
                backgroundColor: 'rgba(139, 92, 246, 0.5)',
                tension: 0.4,
            },
        ],
    };

    return <Line options={options} data={data} />;
}
