import React from 'react';
import { cn } from './Button';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export const Card = ({ className, children, ...props }: CardProps) => {
    return (
        <div
            className={cn(
                'rounded-xl border border-slate-200 bg-white text-slate-950 shadow-sm',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};
