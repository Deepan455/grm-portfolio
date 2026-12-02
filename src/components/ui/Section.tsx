import { HTMLAttributes, ReactNode } from 'react';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  background?: 'default' | 'surface' | 'muted' | 'brand' | 'gradient';
  narrow?: boolean;
  children: ReactNode;
}

const sizeStyles = {
  sm: 'py-12 sm:py-16 lg:py-20',
  md: 'py-16 sm:py-20 lg:py-24',
  lg: 'py-20 sm:py-24 lg:py-32',
  xl: 'py-24 sm:py-32 lg:py-40',
  full: 'min-h-[calc(100vh-4rem)] flex items-center',
};

const backgroundStyles = {
  default: 'bg-background',
  surface: 'bg-surface',
  muted: 'bg-surface',
  brand: 'bg-brand-primary-light dark:bg-brand-primary-light',
  gradient: 'bg-gradient-to-b from-background to-surface',
};

export function Section({
  children,
  size = 'lg',
  background = 'default',
  narrow = false,
  className = '',
  ...props
}: SectionProps) {
  return (
    <section
      className={`
        w-full
        ${sizeStyles[size]}
        ${backgroundStyles[background]}
        ${className}
      `}
      {...props}
    >
      <div className={`max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-12 ${narrow ? 'max-w-3xl' : ''}`}>
        {children}
      </div>
    </section>
  );
}

export interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  aligned?: 'left' | 'center';
  action?: ReactNode;
}

export function SectionHeader({ label, title, description, aligned = 'left', action }: SectionHeaderProps) {
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
  };

  return (
    <header className={`mb-12 lg:mb-16 flex flex-col ${alignClasses[aligned]}`}>
      {label && (
        <span className="text-label text-brand-primary mb-4 animate-fade-in-up">
          {label}
        </span>
      )}
      <div className="flex flex-col gap-4 w-full">
        <h2 className="text-display-md font-bold text-text-primary animate-fade-in-up delay-1">
          {title}
        </h2>
        {description && (
          <p className="text-body-lg text-text-secondary max-w-2xl animate-fade-in-up delay-2">
            {description}
          </p>
        )}
        {action && (
          <div className="animate-fade-in-up delay-3">
            {action}
          </div>
        )}
      </div>
    </header>
  );
}

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export function Container({ children, size = 'lg', className = '', ...props }: ContainerProps) {
  const sizeClasses = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-[80rem]',
    xl: 'max-w-[90rem]',
    full: 'max-w-full',
  };

  return (
    <div className={`${sizeClasses[size]} mx-auto px-4 sm:px-6 lg:px-12 ${className}`} {...props}>
      {children}
    </div>
  );
}