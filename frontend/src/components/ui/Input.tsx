import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";
import { forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string; error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, className, ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    {label && <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>}
    <input
      ref={ref}
      className={cn(
        "w-full px-3 py-2.5 text-sm rounded-lg border transition-colors",
        "bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400",
        "border-slate-300 dark:border-slate-600",
        "focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent",
        error && "border-red-400 focus:ring-red-400",
        className
      )}
      {...props}
    />
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
));
Input.displayName = "Input";
export default Input;