export const theme = {
  colors: {
    primary: '#0B3B5B',
    primaryHover: '#082C44',
    primaryLight: '#E6F0F6',
    accent: '#0E7490',
    background: '#F4F7FA',
    surface: '#FFFFFF',
    border: '#D6E0EB',
    text: '#1E293B',
    textMuted: '#64748B',
    success: '#15803D',
    successBg: '#DCFCE7',
    warning: '#B45309',
    warningBg: '#FEF3C7',
    danger: '#B91C1C',
    dangerBg: '#FEE2E2',
    info: '#0369A1',
    infoBg: '#E0F2FE',
    neutral: '#475569',
    neutralBg: '#E2E8F0',
  },
  radii: {
    sm: '0.4rem',
    md: '0.8rem',
    lg: '1.2rem',
    pill: '999.9rem',
  },
  shadows: {
    sm: '0 0.1rem 0.3rem rgba(15, 23, 42, 0.08)',
    md: '0 0.4rem 1.2rem rgba(15, 23, 42, 0.1)',
  },
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
  },
} as const;

export type AppTheme = typeof theme;
