"use client";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Chart } from 'react-chartjs-2';
import { useThemeStore } from '@/lib/store/useThemeStore';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export function FeeAnalyticsChart() {
    // The application is forced dark mode in layout.tsx via className="dark"
    const isDark = true;

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            mode: 'index' as const,
            intersect: false,
        },
        plugins: {
            legend: {
                labels: {
                    color: isDark ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)',
                    font: { family: 'inherit', size: 12 }
                }
            },
            tooltip: {
                backgroundColor: isDark ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.8)',
                titleColor: isDark ? '#fff' : '#000',
                bodyColor: isDark ? '#fff' : '#000',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                borderWidth: 1,
                padding: 10,
                boxPadding: 4,
            }
        },
        scales: {
            x: {
                grid: {
                    color: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
                },
                ticks: {
                    color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)',
                }
            },
            y: {
                type: 'linear' as const,
                display: true,
                position: 'left' as const,
                title: {
                    display: true,
                    text: 'Revenue ($)',
                    color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)',
                },
                grid: {
                    color: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
                },
                ticks: {
                    color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)',
                    callback: function (value: any) {
                        return '$' + value / 1000 + 'k';
                    }
                }
            },
            y1: {
                type: 'linear' as const,
                display: true,
                position: 'right' as const,
                title: {
                    display: true,
                    text: 'Collection Rate (%)',
                    color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)',
                },
                grid: {
                    drawOnChartArea: false,
                },
                ticks: {
                    color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)',
                    callback: function (value: any) {
                        return value + '%';
                    }
                }
            },
        },
    };

    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const data = {
        labels,
        datasets: [
            {
                type: 'bar' as const,
                label: 'Fee Collection',
                backgroundColor: 'rgba(16, 185, 129, 0.5)', // Emerald 500
                borderColor: 'rgb(16, 185, 129)',
                borderWidth: 1,
                data: [120000, 190000, 150000, 220000, 180000, 250000, 210000, 300000, 280000, 320000, 290000, 400000],
                yAxisID: 'y',
                borderRadius: 4,
            },
            {
                type: 'line' as const,
                label: 'Overall Collection Rate',
                borderColor: 'rgb(59, 130, 246)', // Blue 500
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                pointBackgroundColor: 'rgb(59, 130, 246)',
                pointHoverRadius: 6,
                fill: true,
                data: [65, 72, 68, 80, 75, 85, 82, 90, 88, 92, 90, 95],
                yAxisID: 'y1',
            },
        ],
    };

    return <Chart type='bar' options={options} data={data} />;
}
