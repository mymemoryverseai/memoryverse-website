import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    className?: string;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    className = '',
    ...props
}) => {
    const baseStyles = "px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "bg-accent text-primary hover:bg-white hover:text-primary shadow-[0_0_15px_rgba(232,194,122,0.5)]",
        secondary: "bg-primary text-white hover:bg-opacity-90 border border-accent/20",
        outline: "bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-primary"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
