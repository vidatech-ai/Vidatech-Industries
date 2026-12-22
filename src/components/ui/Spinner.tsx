import { cn } from "@/lib/cn";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Spinner({ size = "md", className }: SpinnerProps) {
  const sizes = { sm: "w-4 h-4", md: "w-6 h-6", lg: "w-10 h-10" };

  return (
    <div
      className={cn(
        "animate-spin rounded-full border-2 border-gray-600 border-t-blue-500",
        sizes[size],
        className
      )}
    />
  );
}
