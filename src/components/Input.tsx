import React, { forwardRef, useState, InputHTMLAttributes } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, type = 'text', className = '', ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;

    return (
      <div className="w-full flex flex-col gap-1.5 mb-4 group text-left">
        {/* Label */}
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1 transition-colors">
          {label}
        </label>
        
        {/* Input Wrapper */}
        <div className="relative flex items-center">
          {/* Optional Icon */}
          {icon && (
            <div className={`absolute left-4 transition-colors ${error ? 'text-red-500' : 'text-slate-400 group-focus-within:text-primary-600 dark:text-slate-400 dark:group-focus-within:text-primary-400'}`}>
              {icon}
            </div>
          )}
          
          <input
            ref={ref}
            type={inputType}
            className={`
              w-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border px-4 py-3 rounded-2xl 
              text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 
              outline-none transition-all duration-300
              focus:bg-white dark:focus:bg-slate-800 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)] dark:focus:shadow-[0_0_0_4px_rgba(59,130,246,0.2)]
              ${icon ? 'pl-11' : ''}
              ${isPassword ? 'pr-12' : ''}
              ${error 
                ? 'border-red-400 focus:border-red-500 dark:border-red-500/50 dark:focus:border-red-500' 
                : 'border-slate-200 focus:border-primary-500 hover:border-slate-300 dark:border-slate-700/80 dark:focus:border-primary-400 dark:hover:border-slate-600'
              }
              ${className}
            `}
            {...props}
          />

          {/* Password Show/Hide Toggle */}
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors focus:outline-none"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <span className="text-xs text-red-500 dark:text-red-400 font-medium ml-1 animate-in fade-in slide-in-from-top-1">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
