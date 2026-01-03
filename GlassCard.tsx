import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-card transition-all duration-300",
        hover && "hover:bg-white/15 hover:border-white/20",
        className
      )}
    >
      {children}
    </div>
  );
}

