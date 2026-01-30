import React from 'react';
import { ChevronDown } from 'lucide-react';
interface SelectOption {
  value: string | number;
  label: string;
}
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
  placeholder?: string;
}
export function Select({
  label,
  options,
  error,
  placeholder = 'Select an option',
  className = '',
  id,
  ...props
}: SelectProps) {
  const selectId = id || props.name || Math.random().toString(36).substr(2, 9);
  return (
    <div className="w-full space-y-1.5">
      {label &&
      <label
        htmlFor={selectId}
        className="block text-sm font-medium text-slate-700">

          {label}
        </label>
      }
      <div className="relative">
        <select
          id={selectId}
          className={`
            appearance-none flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm 
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 transition-shadow
            ${error ? 'border-rose-500 focus:ring-rose-500' : ''}
            ${className}
          `}
          {...props}>

          <option value="" disabled selected>
            {placeholder}
          </option>
          {options.map((option) =>
          <option key={option.value} value={option.value}>
              {option.label}
            </option>
          )}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>
      {error && <p className="text-xs text-rose-500 mt-1">{error}</p>}
    </div>);

}