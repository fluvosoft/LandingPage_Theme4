'use client';

import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'default';
  size?: 'default' | 'sm' | 'lg';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'default', ...props }, ref) => {
    const baseClasses = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-yellowGreen-500 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
    const variantClasses = {
      primary: "text-white bg-gradient-to-b from-cyanGreen-800 to-cyan-800 hover:from-cyanGreen-900 hover:to-cyan-900 rounded-lg",
      secondary: "text-gray-700 bg-white border border-gray-200 hover:border-yellowGreen-600 shadow-md hover:shadow-none rounded-lg",
      default: "text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md",
    };
    const sizeClasses = {
      default: "h-11 min-h-[44px] px-6 py-2.5 text-sm",
      sm: "h-9 min-h-[36px] px-4 py-2 text-sm rounded-md",
      lg: "h-12 min-h-[48px] px-8 py-3 text-base rounded-lg",
    };
    const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim();
    return <button ref={ref} className={classes} {...props} />;
  }
);
Button.displayName = "Button";

export { Button };
export default Button;
