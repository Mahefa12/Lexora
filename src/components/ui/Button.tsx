import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, HTMLMotionProps } from 'framer-motion';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends HTMLMotionProps<'button'> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    glow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', glow = false, children, ...props }, ref) => {
        const variants = {
            primary: 'bg-neon-cyan text-deep-black hover:bg-cyan-400 font-bold',
            secondary: 'bg-neon-purple text-white hover:bg-purple-600 font-bold',
            outline: 'border border-white/20 text-white/90 hover:bg-white/10 backdrop-blur-md',
            ghost: 'hover:bg-white/5 text-gray-300 hover:text-white',
        };

        const sizes = {
            sm: 'px-3 py-1.5 text-sm',
            md: 'px-6 py-3 text-base',
            lg: 'px-8 py-4 text-lg',
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                    'rounded-lg transition-all duration-300 flex items-center justify-center gap-2',
                    variants[variant],
                    sizes[size],
                    glow && variant === 'primary' && 'shadow-[0_0_20px_rgba(0,243,255,0.5)] hover:shadow-[0_0_30px_rgba(0,243,255,0.7)]',
                    glow && variant === 'secondary' && 'shadow-[0_0_20px_rgba(188,19,254,0.5)] hover:shadow-[0_0_30px_rgba(188,19,254,0.7)]',
                    variant === 'outline' && 'ring-1 ring-white/10 hover:ring-neon-cyan/40',
                    className
                )}
                {...props}
            >
                {children}
            </motion.button>
        );
    }
);

Button.displayName = 'Button';
