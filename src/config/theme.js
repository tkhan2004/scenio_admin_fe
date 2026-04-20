// ═══════════════════════════════════════════════════════════
//  Scenio Admin — Design Tokens
//  Synchronized with AppColors from scenio_client_mobile
//  DO NOT hardcode colors anywhere else — always import from here
// ═══════════════════════════════════════════════════════════

// ── Color ──────────────────────────────────────────────────
export const COLORS = {
  // Brand (Sky Blue System)
  primary: '#457FAF',    // AppColors.primary800 — main interactive
  primaryLight: '#8EC4EB',    // AppColors.primary500
  primaryDark: '#2E628D',    // AppColors.primary900
  primaryBg: '#F2F9FE',    // AppColors.primary50 — subtle backgrounds

  // Accent (Reward / XP / CTA)
  accent: '#EF9F27',    // AppColors.accent500
  accentLight: '#FAC775',    // AppColors.accent200
  accentDark: '#D0891F',
  accentBg: '#FAEEDA',    // AppColors.accent50

  // Semantic
  success: '#1D9E75',    // AppColors.secondary500
  successLight: '#E1F5EE',    // AppColors.secondary50
  error: '#E24B4A',    // AppColors.error
  errorLight: '#FCEBEB',    // AppColors.errorBg
  warning: '#EF9F27',
  warningLight: '#FAEEDA',    // AppColors.warningBg
  info: '#378ADD',

  // Neutral
  textPrimary: '#2C2C2A',    // AppColors.neutral900
  textSecondary: '#5F5E5A',    // AppColors.neutral500
  textMuted: '#B4B2A9',    // AppColors.neutral300

  // Surfaces (Liquid Glass)
  bgPage: '#FFFFFF',    // Overall page background — clean white
  bgCard: '#EEF6FD',    // Card/widget surface — sky-blue tint
  bgModal: '#FFFFFF',    // Modal/dialog background
  bgDisabled: '#F1EFE8',    // AppColors.neutral100

  border: '#D3D1C7',    // AppColors.neutral200
  divider: '#D3D1C7',
};

// ── Spacing ────────────────────────────────────────────────
export const SPACING = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '40px',
};

// ── Border Radius — Soft, Liquid ───────────────────────────
export const RADIUS = {
  sm: '8px',     // Inputs, small pills
  md: '12px',    // Buttons, icon buttons, dropdowns
  lg: '16px',    // Standard cards
  xl: '20px',    // Featured section cards
  '2xl': '24px',    // Modals, dialogs
  '3xl': '32px',    // Main page containers
  full: '9999px',  // Avatars, status chips
};

// ── Shadows — Premium Multi-layered ───────────────────────
// Deeper, more diffuse shadows for a "floating" glass look
export const SHADOWS = {
  // Standard card shadow (soft blue tint)
  card: '0px 8px 24px rgba(46, 98, 141, 0.08), 0px 2px 6px rgba(46, 98, 141, 0.04)',

  // Interactive/hover state
  cardHover: '0px 16px 48px rgba(46, 98, 141, 0.12), 0px 4px 12px rgba(46, 98, 141, 0.06)',

  // Sidebar and fixed elements
  side: '4px 0 32px rgba(46, 98, 141, 0.15)',

  // Floating modal / Drawer
  modal: '0 24px 64px rgba(0, 0, 0, 0.15), 0 8px 20px rgba(0, 0, 0, 0.05)',

  // Subtle glow
  glow: '0 0 20px rgba(69, 127, 175, 0.35)',
};

// ── Motion ─────────────────────────────────────────────────
export const TRANSITIONS = {
  standard: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  fast: 'all 0.15s ease-out',
  slow: 'all 0.45s ease',
  spring: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
};

// ── Typography ─────────────────────────────────────────────
export const TYPOGRAPHY = {
  fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  sizes: {
    h1: '32px',
    h2: '26px',
    h3: '22px',
    h4: '19px',
    body: '15.5px',
    sm: '13.5px',
    xs: '12.5px',
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
};
