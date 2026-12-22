import { cn } from "@/lib/cn";

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
}

export function PageWrapper({ children, className, fullWidth = false }: PageWrapperProps) {
  return (
    <main className={cn("min-h-screen pt-24", className)}>
      <div className={cn(fullWidth ? "w-full" : "max-w-7xl mx-auto px-6")}>
        {children}
      </div>
    </main>
  );
}
