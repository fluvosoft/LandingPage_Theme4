import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'outline';
}

const variantClasses: Record<string, string> = {
  default: "border-transparent bg-yellowGreen-100 text-yellowGreen-800",
  secondary: "border-transparent bg-gray-100 text-gray-700",
  outline: "text-gray-700 border-gray-200",
};

function Badge({ className = '', variant = 'default', ...props }: BadgeProps) {
  const baseClasses = "inline-flex items-center min-h-[24px] rounded-md border px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-yellowGreen-500 focus:ring-offset-2";
  return (
    <div className={cn(baseClasses, variantClasses[variant], className)} {...props} />
  );
}

export { Badge };
