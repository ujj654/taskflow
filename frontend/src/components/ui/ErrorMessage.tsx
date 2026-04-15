import { AlertCircle } from "lucide-react";

export default function ErrorMessage({ message }: { message?: string }) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400">
      <AlertCircle size={18} className="shrink-0" />
      <p className="text-sm">{message || "Something went wrong. Please try again."}</p>
    </div>
  );
}