import { cn } from "@/lib/utils";
import type { SelectHTMLAttributes } from "react";
import { forwardRef } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string; error?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(({ label, error, className, children, ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    {label && <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>}
    <select
      ref={ref}
      className={cn(
        "w-full px-3 py-2.5 text-sm rounded-lg border transition-colors appearance-none cursor-pointer",
        "bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100",
        "border-slate-300 dark:border-slate-600",
        "focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent",
        error && "border-red-400",
        className
      )}
      {...props}
    >{children}</select>
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
));
Select.displayName = "Select";
export default Select;