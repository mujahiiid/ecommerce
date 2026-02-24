import React from 'react';
type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
interface HeadingProps {
  children: React.ReactNode;
  level: HeadingLevel;
  className?: string;
  isSectionTitle?: boolean;
}
export default function Heading({
  children,
  level:Element,
  className,
  isSectionTitle = false
}: HeadingProps) {

  const levelStyles = {
    h1: 'text-3xl md:text-4xl font-semibold',
    h2: 'text-2xl md:text-3xl font-semibold',
    h3: 'text-xl font-semibold',
    h4: 'text-xl font-bold',
    h5: 'text-lg font-semibold',
    h6: 'text-base font-semibold'
  };

  const sectionStyles = isSectionTitle
    ? 'pb-4 mb-6 border-b border-[var(--app-border)]'
    : '';

  const baseStyles = 'text-[var(--app-text)] font-display tracking-tight';

  const finalClass = `${baseStyles} ${levelStyles[Element]} ${sectionStyles} ${className}`.trim();

  return (
    <Element className={finalClass}>
      {children}
    </Element>
  );
}
