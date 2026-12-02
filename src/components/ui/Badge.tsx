import { HTMLAttributes, forwardRef } from 'react';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'brand' | 'accent' | 'success' | 'error' | 'outline' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  dotColor?: string;
}

const variantStyles = {
  default: 'bg-surface-elevated text-text-secondary border border-border',
  brand: 'bg-brand-primary-light text-brand-primary border border-brand-primary/20',
  accent: 'bg-brand-accent-light text-brand-accent border border-brand-accent/20',
  success: 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 border border-green-200 dark:border-green-800',
  error: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 border border-red-200 dark:border-red-800',
  outline: 'bg-transparent text-text-secondary border-2 border-border',
  subtle: 'bg-surface text-text-muted border border-border/50',
};

const sizeStyles = {
  sm: 'px-2.5 py-0.5 text-xs gap-1',
  md: 'px-3 py-1 text-sm gap-1.5',
  lg: 'px-4 py-1.5 text-base gap-2',
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ children, variant = 'default', size = 'md', dot = false, dotColor, className = '', ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={`
          inline-flex items-center font-medium rounded-full
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${className}
        `}
        {...props}
      >
        {dot && (
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: dotColor || 'currentColor' }}
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

// Status badge specifically for project/product status
export interface StatusBadgeProps {
  status: 'Live' | 'Beta' | 'In Development' | 'Archived' | 'Private Alpha' | 'Sunset' | 'Sold';
  size?: 'sm' | 'md' | 'lg';
}

const statusConfig: Record<string, { variant: 'default' | 'brand' | 'accent' | 'success' | 'error' | 'outline' | 'subtle'; label: string; dot?: boolean }> = {
  Live: { variant: 'success', label: 'Live', dot: true },
  Beta: { variant: 'brand', label: 'Beta', dot: true },
  'In Development': { variant: 'accent', label: 'In Development', dot: true },
  Archived: { variant: 'subtle', label: 'Archived' },
  'Private Alpha': { variant: 'default', label: 'Private Alpha', dot: true },
  Sunset: { variant: 'error', label: 'Sunset' },
  Sold: { variant: 'brand', label: 'Sold', dot: true },
};

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig['In Development'];
  return <Badge variant={config.variant} size={size} dot={config.dot}>{config.label}</Badge>;
}

// Category badge
export function CategoryBadge({ category }: { category: string }) {
  return <Badge variant="outline" size="sm">{category}</Badge>;
}

// Tech badge
export function TechBadge({ tech }: { tech: string }) {
  return <Badge variant="subtle" size="sm">{tech}</Badge>;
}