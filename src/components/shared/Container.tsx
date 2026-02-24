import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  padding?: string;
  spacing?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}
export default function Container({
  children,
  className = '',
  padding = 'p-6',
  spacing = '',
  size = 'lg'
}: ContainerProps) {
  const containerClass = `min-h-screen bg-transparent text-[var(--app-text)] ${padding} ${spacing} ${className}`.trim();
  const widthClass = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-7xl',
    xl: 'max-w-screen-2xl',
  }[size];

  return (
    <section className={containerClass}>
      <section className={`container ${widthClass} mx-auto`}>
        {children}
      </section>
    </section>
  );
}