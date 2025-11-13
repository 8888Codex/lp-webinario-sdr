'use client';

import { useState, useEffect } from 'react';

export default function ProgressBar() {
  const [confirmed, setConfirmed] = useState(21);
  const total = 30;

  useEffect(() => {
    // Simular incremento gradual (pode ser substituído por API real)
    const interval = setInterval(() => {
      setConfirmed((prev) => {
        if (prev < total - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 30000); // Incrementa a cada 30 segundos

    return () => clearInterval(interval);
  }, []);

  const percentage = (confirmed / total) * 100;

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">
          {confirmed}/{total} confirmados
        </span>
        <span className="text-sm text-gray-500">{Math.round(percentage)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="bg-green-600 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

