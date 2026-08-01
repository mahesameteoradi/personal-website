import { InputHTMLAttributes, forwardRef } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", error, ...props }, ref) => {
    return (
      <div className="w-full relative">
        <input
          ref={ref}
          className={`
            w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300
            bg-[#ffffff05] border border-[#ffffff10] text-[#f0f0f8]
            focus:border-[#4f9dff] focus:bg-[#ffffff08] focus:shadow-[0_0_15px_rgba(79,157,255,0.15)]
            placeholder:text-[#8888a8] placeholder:opacity-50
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? 'border-red-500 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]' : ''}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="absolute -bottom-5 left-1 text-xs text-red-500">{error}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
