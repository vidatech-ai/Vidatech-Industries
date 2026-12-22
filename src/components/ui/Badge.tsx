import { cn } from "@/lib/cn";

interface BadgeProps {
  label: string;
  variant?: "default" | "success" | "warning" | "info";
  className?: string;
}

export function Badge({ label, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "bg-gray-700 text-gray-300",
    success: "bg-green-900 text-green-300",
    warning: "bg-yellow-900 text-yellow-300",
    info: "bg-blue-900 text-blue-300",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {label}
    </span>
  );
}
