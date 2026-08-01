import { ButtonHTMLAttributes, forwardRef } from "react";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = 'primary', isLoading, children, disabled, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variants = {
      primary: "bg-[#4f9dff] text-white hover:bg-[#3b82f6] shadow-[0_0_20px_rgba(79,157,255,0.3)] hover:shadow-[0_0_25px_rgba(79,157,255,0.5)]",
      secondary: "bg-[#ffffff0a] text-white border border-[#ffffff15] hover:bg-[#ffffff10] hover:border-[#ffffff20]",
      danger: "bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30",
      ghost: "text-[#8888a8] hover:text-white hover:bg-[#ffffff0a]"
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Loader2 size={16} className="animate-spin" />}
        {!isLoading && children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
