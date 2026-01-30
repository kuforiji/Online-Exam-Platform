import React, { useEffect, useState } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';
interface TimerProps {
  durationMinutes: number;
  onTimeUp: () => void;
}
export function Timer({ durationMinutes, onTimeUp }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);
  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isWarning = timeLeft < 300; // Less than 5 mins
  const isCritical = timeLeft < 60; // Less than 1 min
  return (
    <div
      className={`
      flex items-center space-x-2 px-4 py-2 rounded-full font-mono font-bold text-lg shadow-sm border transition-colors
      ${isCritical ? 'bg-rose-50 text-rose-600 border-rose-200 animate-pulse' : isWarning ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-white text-slate-700 border-slate-200'}
    `}>

      {isWarning ?
      <AlertTriangle className="h-5 w-5" /> :

      <Clock className="h-5 w-5" />
      }
      <span>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </div>);

}