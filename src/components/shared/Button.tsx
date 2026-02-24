import React from 'react';


type ButtonVariant = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'md' | 'lg';

interface ButtonProps extends React.AriaAttributes {
    children: React.ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
    disabled?: boolean;
    isLoading?: boolean;
    className?: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    type?: 'button' | 'submit' | 'reset';
    icon?: React.ReactNode;
    fullWidth?: boolean;
    loadingSpinner?: React.ReactNode;
    title?: string;
}

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    disabled = false,
    isLoading = false,
    className = '',
    onClick,
    type = 'button',
    icon,
    fullWidth = false,
    loadingSpinner = '⏳',
    title,
    ...aria
}: ButtonProps) {
    const baseStyles = 'font-medium rounded-sm transition-colors duration-150 inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--app-ring)]';

    const variantStyles: Record<ButtonVariant, string> = {
        primary: 'bg-[var(--app-primary)] text-white hover:bg-[var(--app-primary-700)] border border-transparent disabled:bg-[var(--app-border)] disabled:text-[var(--app-muted)]',
        secondary: 'bg-[var(--app-surface)] text-[var(--app-text)] border border-[var(--app-border)] hover:bg-[var(--app-surface-2)] hover:border-[var(--app-primary)] disabled:bg-[var(--app-border)] disabled:text-[var(--app-muted)]',
        danger: 'bg-white text-neutral-700 border border-neutral-300 hover:bg-neutral-100 hover:text-black disabled:text-[var(--app-muted)]'
    };

    const sizeStyles: Record<ButtonSize, string> = {
        md: 'px-4 py-3 text-sm',
        lg: 'px-6 py-3.5 text-base'
    };

    const buttonClass = `
    ${baseStyles}
    ${variantStyles[variant] || variantStyles.primary}
    ${sizeStyles[size] || sizeStyles.md}
    ${fullWidth ? 'w-full' : ''}
    ${disabled || isLoading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}
    ${className}
  `.trim();

    return (
        <button
            {...aria}
            type={type}
            className={buttonClass}
            disabled={disabled || isLoading}
            onClick={onClick}
            title={title}
        >
            {isLoading && <span>{loadingSpinner}</span>}
            {icon && !isLoading && <span>{icon}</span>}
            {children}
        </button>
    );
}
