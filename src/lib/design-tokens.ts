/**
 * Design Tokens
 * Single source of truth for all design decisions
 * Used to generate Tailwind config and CSS custom properties
 */

export const colors = {
  // Neutral palette - sophisticated grays
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0a0a0a',
  },

  // Brand palette - deep indigo with purposeful accents
  brand: {
    // Primary - deep indigo, not purple-blue gradient
    primary: {
      50: '#eef2ff',
      100: '#e0e7ff',
      200: '#c7d2fe',
      300: '#a5b4fc',
      400: '#818cf8',
      500: '#6366f1',
      600: '#4f46e5',
      700: '#4338ca',
      800: '#3730a3',
      900: '#312e81',
      950: '#1e1b4b',
    },
    // Accent - warm amber for highlights, CTAs
    accent: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b',
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
      950: '#451a03',
    },
    // Success - emerald
    success: {
      500: '#10b981',
      600: '#059669',
    },
    // Error - red
    error: {
      500: '#ef4444',
      600: '#dc2626',
    },
  },

  // Semantic color aliases for easy theming
  semantic: {
    // Light mode
    light: {
      background: '#ffffff',
      surface: '#fafafa',
      surfaceElevated: '#ffffff',
      border: '#e5e5e5',
      borderStrong: '#d4d4d4',

      textPrimary: '#171717',
      textSecondary: '#525252',
      textMuted: '#737373',
      textInverse: '#ffffff',

      brandPrimary: '#4338ca',
      brandPrimaryHover: '#3730a3',
      brandPrimaryLight: '#eef2ff',
      brandAccent: '#b45309',
      brandAccentHover: '#92400e',
      brandAccentLight: '#fffbeb',
    },

    // Dark mode
    dark: {
      background: '#0a0a0a',
      surface: '#171717',
      surfaceElevated: '#262626',
      border: '#262626',
      borderStrong: '#404040',

      textPrimary: '#fafafa',
      textSecondary: '#a3a3a3',
      textMuted: '#737373',
      textInverse: '#0a0a0a',

      brandPrimary: '#818cf8',
      brandPrimaryHover: '#a5b4fc',
      brandPrimaryLight: '#1e1b4b',
      brandAccent: '#fbbf24',
      brandAccentHover: '#fcd34d',
      brandAccentLight: '#451a03',
    },
  },
} as const;

export const typography = {
  // Font families
  fonts: {
    sans: 'var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif',
    mono: 'var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace',
    display: 'var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif',
  },

  // Font sizes with line heights
  sizes: {
    // Display sizes - for hero, major headlines
    display: {
      xl: { size: 'clamp(3.5rem, 8vw, 6rem)', lineHeight: '1.05', letterSpacing: '-0.03em' },
      lg: { size: 'clamp(2.5rem, 6vw, 4rem)', lineHeight: '1.1', letterSpacing: '-0.02em' },
      md: { size: 'clamp(2rem, 4vw, 3rem)', lineHeight: '1.15', letterSpacing: '-0.01em' },
      sm: { size: 'clamp(1.5rem, 3vw, 2.25rem)', lineHeight: '1.2', letterSpacing: '0' },
    },

    // Heading sizes
    heading: {
      xl: { size: '2.25rem', lineHeight: '1.2', letterSpacing: '-0.01em' },    // 36px
      lg: { size: '1.875rem', lineHeight: '1.25', letterSpacing: '-0.01em' },   // 30px
      md: { size: '1.5rem', lineHeight: '1.3', letterSpacing: '0' },             // 24px
      sm: { size: '1.25rem', lineHeight: '1.35', letterSpacing: '0' },           // 20px
      xs: { size: '1.125rem', lineHeight: '1.4', letterSpacing: '0' },           // 18px
    },

    // Body sizes
    body: {
      lg: { size: '1.125rem', lineHeight: '1.7', letterSpacing: '0' },           // 18px
      md: { size: '1rem', lineHeight: '1.6', letterSpacing: '0' },               // 16px
      sm: { size: '0.875rem', lineHeight: '1.5', letterSpacing: '0' },           // 14px
      xs: { size: '0.8125rem', lineHeight: '1.5', letterSpacing: '0' },          // 13px
    },

    // UI sizes
    ui: {
      label: { size: '0.75rem', lineHeight: '1.5', letterSpacing: '0.02em' },    // 12px
      caption: { size: '0.75rem', lineHeight: '1.5', letterSpacing: '0' },       // 12px
    },
  },

  // Font weights
  weights: {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
} as const;

export const spacing = {
  // Base unit: 4px
  // Using a consistent scale
  0: '0',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  5: '1.25rem',   // 20px
  6: '1.5rem',    // 24px
  7: '1.75rem',   // 28px
  8: '2rem',      // 32px
  9: '2.25rem',   // 36px
  10: '2.5rem',   // 40px
  11: '2.75rem',  // 44px
  12: '3rem',     // 48px
  14: '3.5rem',   // 56px
  16: '4rem',     // 64px
  20: '5rem',     // 80px
  24: '6rem',     // 96px
  28: '7rem',     // 112px
  32: '8rem',     // 128px
  36: '9rem',     // 144px
  40: '10rem',    // 160px
  48: '12rem',    // 192px
  56: '14rem',    // 224px
  64: '16rem',    // 256px
} as const;

export const borderRadius = {
  none: '0',
  sm: '0.25rem',    // 4px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  xl: '0.75rem',    // 12px
  '2xl': '1rem',    // 16px
  '3xl': '1.5rem',  // 24px
  full: '9999px',
} as const;

export const shadows = {
  none: 'none',
  xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',

  // Brand shadows
  brand: '0 10px 40px -10px rgb(67 56 202 / 0.3)',
  brandHover: '0 20px 50px -15px rgb(67 56 202 / 0.4)',
  accent: '0 10px 40px -10px rgb(180 83 9 / 0.3)',
} as const;

export const transitions = {
  fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
  normal: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  slower: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const zIndex = {
  hide: -1,
  base: 0,
  dropdown: 100,
  sticky: 200,
  fixed: 300,
  modalBackdrop: 400,
  modal: 500,
  popover: 600,
  tooltip: 700,
  toast: 800,
} as const;

export const container = {
  maxWidth: '1280px',
  padding: {
    sm: '1rem',     // 16px
    md: '1.5rem',   // 24px
    lg: '2rem',     // 32px
    xl: '3rem',     // 48px
  },
} as const;

// Export all tokens as a single design system object
export const designTokens = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  transitions,
  breakpoints,
  zIndex,
  container,
} as const;

export type DesignTokens = typeof designTokens;