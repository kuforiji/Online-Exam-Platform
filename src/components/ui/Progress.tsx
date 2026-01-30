import React from 'react';
interface ProgressProps {
  value: number; // 0 to 100
  max?: number;
  className?: string;
  showValue?: boolean;
  color?: 'blue' | 'emerald' | 'amber' | 'rose';
}
export function Progress({
  value,
  max = 100,
  className = '',
  showValue = false,
  color = 'blue'
}: ProgressProps) {
  const percentage = Math.min(100, Math.max(0, value / max * 100));
  const colors = {
    blue: 'bg-blue-600',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500'
  };
  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between mb-1">
        {showValue &&
        <span className="text-xs font-medium text-slate-700">
            {Math.round(percentage)}%
          </span>
        }
      </div>
      <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
        <div
          className={`${colors[color]} h-2.5 rounded-full transition-all duration-500 ease-out`}
          style={{
            width: `${percentage}%`
          }}>
        </div>
      </div>
    </div>);

}