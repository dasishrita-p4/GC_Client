import React from 'react';
import { cn } from '../lib/utils';
import { type HTMLMotionProps, motion, useReducedMotion } from 'framer-motion';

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
    const reduce = useReducedMotion();
    const tap = reduce ? undefined : { scale: 0.98 };
    const baseClasses = cn(
      'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50 cursor-pointer text-center',
      {
        'bg-gold-500 text-navy-950 hover:bg-gold-400': variant === 'primary',
        'bg-white text-navy-900 border border-slate-300 hover:border-navy-400': variant === 'secondary',
        'border border-navy-800 text-navy-900 hover:bg-navy-900 hover:text-white': variant === 'outline',
        'text-navy-800 hover:bg-navy-50': variant === 'ghost',
        'h-10 px-4 text-sm': size === 'sm',
        'h-11 px-5 text-sm sm:text-base': size === 'md',
        'min-h-12 px-6 py-2.5 text-base': size === 'lg',
      },
      className
    );

    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{ className?: string; children?: React.ReactNode }>;
      return (
        <span className="inline-block">
          {React.cloneElement(child, {
            className: cn(baseClasses, child.props.className),
            children: child.props.children,
          })}
        </span>
      );
    }

    if (href) {
      return (
        <motion.a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          whileTap={tap}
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
        whileTap={tap}
        className={baseClasses}
        {...(props as HTMLMotionProps<'button'>)}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
