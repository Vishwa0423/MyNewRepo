import React, { useEffect, useRef } from 'react';
import { Chart, type ChartConfiguration } from 'chart.js/auto';
import type { RiskCounts } from '@/types';

interface Props {
  counts: RiskCounts;
}

export function RiskChart({ counts }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const config: ChartConfiguration = {
      type: 'bar',
      data: {
        labels: ['Critical', 'High', 'Medium', 'Low'],
        datasets: [
          {
            label: 'Assets',
            data: [counts.Critical, counts.High, counts.Medium, counts.Low],
            backgroundColor: ['#e24b4a', '#ef9f27', '#2a78d6', '#639922'],
            borderRadius: 4,
            maxBarThickness: 36,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(0,0,0,.06)' },
            ticks: { color: '#898781', font: { size: 11 } },
          },
          x: {
            grid: { display: false },
            ticks: { color: '#898781', font: { size: 11 } },
          },
        },
      },
    };

    chartRef.current = new Chart(canvasRef.current, config);

    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [counts.Critical, counts.High, counts.Medium, counts.Low]);

  return (
    <div className="chart-wrap">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Bar chart of assets by risk level"
      />
    </div>
  );
}
