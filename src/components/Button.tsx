import React from 'react';
import { cn } from '../lib/utils';
import { type HTMLMotionProps, motion } from 'framer-motion';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
  href?: string;
  target?: string;
  rel?: string;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps & HTMLMotionProps<'button'> & HTMLMotionProps<'a'>>(
  ({ className, variant = 'primary', size = 'md', asChild, href, children, ...props }, ref) => {
    const baseClasses = cn(
      'inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950 disabled:pointer-events-none disabled:opacity-50 select-none whitespace-nowrap cursor-pointer',
      {
        'bg-primary-600 text-white hover:bg-primary-500 shadow-lg shadow-primary-600/30 active:bg-primary-700': variant === 'primary',
        'bg-white/10 text-white hover:bg-white/20 backdrop-blur-md border border-white/20 active:bg-white/25 shadow-md shadow-black/20': variant === 'secondary',
        'border-2 border-primary-500 text-primary-300 hover:bg-primary-500/15 hover:text-white active:bg-primary-500/25': variant === 'outline',
        'hover:bg-white/10 text-primary-200 hover:text-white': variant === 'ghost',
        'h-9 px-4 text-xs sm:text-sm': size === 'sm',
        'h-11 px-6 text-sm sm:text-base': size === 'md',
        'h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg': size === 'lg',
      },
      className
    );

    // If asChild is passed and children is a valid React element
    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{ className?: string; children?: React.ReactNode }>;
      return (
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-block"
        >
          {React.cloneElement(child, {
            className: cn(baseClasses, child.props.className),
            children: child.props.children,
          })}
        </motion.div>
      );
    }

    if (href) {
      return (
        <motion.a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={baseClasses}
          {...(props as HTMLMotionProps<'a'>)}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={baseClasses}
        {...(props as HTMLMotionProps<'button'>)}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
