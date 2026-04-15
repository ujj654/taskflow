import { cn } from "@/lib/utils";

interface CardProps { children: React.ReactNode; className?: string; hover?: boolean; onClick?: () => void; }

export default function Card({ children, className, hover, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5",
        hover && "hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md hover:shadow-brand-500/5 transition-all duration-200 cursor-pointer",
        className
      )}
    >{children}</div>
  );
}