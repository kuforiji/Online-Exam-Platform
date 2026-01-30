import React from 'react';
interface OptionButtonProps {
  optionKey: string; // A, B, C, D
  text: string;
  selected?: boolean;
  correct?: boolean; // For review mode
  wrong?: boolean; // For review mode
  onClick?: () => void;
  disabled?: boolean;
}
export function OptionButton({
  optionKey,
  text,
  selected,
  correct,
  wrong,
  onClick,
  disabled
}: OptionButtonProps) {
  let stateClass = 'border-slate-200 hover:border-blue-300 hover:bg-blue-50';
  let badgeClass =
  'bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600';
  if (selected) {
    stateClass = 'border-blue-600 bg-blue-50 ring-1 ring-blue-600';
    badgeClass = 'bg-blue-600 text-white';
  }
  if (correct) {
    stateClass = 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500';
    badgeClass = 'bg-emerald-500 text-white';
  }
  if (wrong) {
    stateClass = 'border-rose-500 bg-rose-50 ring-1 ring-rose-500';
    badgeClass = 'bg-rose-500 text-white';
  }
  if (disabled && !selected && !correct && !wrong) {
    stateClass = 'border-slate-100 bg-slate-50 opacity-60 cursor-not-allowed';
  }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        group w-full flex items-center p-4 rounded-xl border-2 text-left transition-all duration-200
        ${stateClass}
        ${disabled ? '' : 'active:scale-[0.99]'}
      `}>

      <span
        className={`
        flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold mr-4 transition-colors
        ${badgeClass}
      `}>

        {optionKey}
      </span>
      <span
        className={`font-medium ${selected || correct || wrong ? 'text-slate-900' : 'text-slate-700'}`}>

        {text}
      </span>
    </button>);

}