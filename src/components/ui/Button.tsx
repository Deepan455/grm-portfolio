'use client';

import { forwardRef, ButtonHTMLAttributes, isValidElement, cloneElement, ReactElement } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  asChild?: boolean;
}

const variantStyles = {
  primary: 'bg-brand-primary text-text-inverse hover:bg-brand-primary-hover shadow-brand hover:shadow-brand-hover',
  secondary: 'bg-surface-elevated text-text-primary border border-border hover:bg-surface hover:border-border-strong',
  outline: 'bg-transparent text-brand-primary border-2 border-brand-primary hover:bg-brand-primary-light',
  ghost: 'bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface',
  accent: 'bg-brand-accent text-text-inverse hover:bg-brand-accent-hover shadow-accent',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-2.5',
  xl: 'px-10 py-5 text-xl gap-3',
};

const baseStyles = `
  inline-flex items-center justify-center font-semibold rounded-xl
  transition-all duration-200 ease-out
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background
  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none
  hover:-translate-y-0.5 active:translate-y-0
`;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      icon,
      iconPosition = 'left',
      asChild = false,
      className = '',
      disabled,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${fullWidth ? 'w-full' : ''} ${className}`;

    // Render loading state
    const loadingSpinner = loading && (
      <svg
        className="animate-spin h-4 w-4"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
      </svg>
    );

    const iconLeft = !loading && icon && iconPosition === 'left' && <span className="flex-shrink-0" aria-hidden="true">{icon}</span>;
    const iconRight = !loading && icon && iconPosition === 'right' && <span className="flex-shrink-0" aria-hidden="true">{icon}</span>;

    const buttonContent = (
      <>
        {loadingSpinner}
        {iconLeft}
        <span>{children}</span>
        {iconRight}
      </>
    );

    // asChild pattern: render the single child element with button styles
    if (asChild && isValidElement(children) && typeof children === 'object' && children.props) {
      const child = children as ReactElement<{
        className?: string;
        onClick?: (e: React.MouseEvent) => void;
        disabled?: boolean;
        'aria-disabled'?: boolean;
        [key: string]: unknown;
      }>;
      const childProps = child.props;

      // eslint-disable-next-line react-hooks/refs
      return cloneElement(child, {
        ...childProps,
        ref,
        className: `${combinedStyles} ${childProps.className || ''}`,
        disabled: isDisabled,
        'aria-disabled': isDisabled,
        onClick: (e: React.MouseEvent) => {
          if (isDisabled) {
            e.preventDefault();
            return;
          }
          childProps.onClick?.(e);
        },
      });
    }

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={combinedStyles}
        {...props}
      >
        {buttonContent}
      </button>
    );
  }
);

Button.displayName = 'Button';

// Arrow icon for CTAs
export const ArrowRightIcon = ({ className = '' }: { className?: string }) => (
  <svg className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

export const ExternalLinkIcon = ({ className = '' }: { className?: string }) => (
  <svg className={`w-4 h-4 flex-shrink-0 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);