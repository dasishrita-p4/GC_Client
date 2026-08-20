import React from 'react';
import { cn } from '../lib/utils';
import { type HTMLMotionProps, motion } from 'framer-motion';
interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}

        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          'inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 disabled:pointer-events-none disabled:opacity-50',
          {
            'bg-primary-600 text-white hover:bg-primary-500 shadow-lg shadow-primary-500/25': variant === 'primary',
            'bg-white/10 text-white hover:bg-white/20 backdrop-blur-md border border-white/20': variant === 'secondary',
            'border-2 border-primary-500 text-primary-400 hover:bg-primary-500/10': variant === 'outline',
            'hover:bg-white/10 text-white': variant === 'ghost',
            'h-9 px-4 text-sm': size === 'sm',
            'h-11 px-6 text-base': size === 'md',
            'h-14 px-8 text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
