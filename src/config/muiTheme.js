import { createTheme } from '@mui/material/styles';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from './theme.js';

const muiTheme = createTheme({
  palette: {
    primary: {
      main:  COLORS.primary,
      light: COLORS.primaryLight,
      dark:  COLORS.primaryDark,
    },
    secondary: {
      main: COLORS.success,
    },
    error: {
      main: COLORS.error,
    },
    warning: {
      main: COLORS.warning,
    },
    info: {
      main: COLORS.info,
    },
    success: {
      main: COLORS.success,
    },
    background: {
      default: '#FFFFFF',    // bgPage — clean white
      paper:   '#EEF6FD',    // bgCard — sky-blue tint
    },
    text: {
      primary:   COLORS.textPrimary,
      secondary: COLORS.textSecondary,
      disabled:  COLORS.textMuted,
    },
    divider: COLORS.divider,
  },

  typography: {
    fontFamily: TYPOGRAPHY.fontFamily,
    h1: { fontSize: TYPOGRAPHY.sizes.h1, fontWeight: TYPOGRAPHY.weights.bold },
    h2: { fontSize: TYPOGRAPHY.sizes.h2, fontWeight: TYPOGRAPHY.weights.bold },
    h3: { fontSize: TYPOGRAPHY.sizes.h3, fontWeight: TYPOGRAPHY.weights.bold },
    h4: { fontSize: TYPOGRAPHY.sizes.h4, fontWeight: TYPOGRAPHY.weights.semibold },
    body1: { fontSize: TYPOGRAPHY.sizes.body, fontWeight: TYPOGRAPHY.weights.regular },
    body2: { fontSize: TYPOGRAPHY.sizes.sm, fontWeight: TYPOGRAPHY.weights.regular },
    caption: { fontSize: TYPOGRAPHY.sizes.xs, fontWeight: TYPOGRAPHY.weights.regular, color: COLORS.textMuted },
    button: { fontFamily: TYPOGRAPHY.fontFamily, fontWeight: TYPOGRAPHY.weights.semibold, textTransform: 'none' },
  },

  shape: {
    borderRadius: 12, // RADIUS.md — base for all MUI shapes
  },

  shadows: [
    'none',
    SHADOWS.card,
    SHADOWS.cardHover,
    SHADOWS.modal,
    ...Array(21).fill('none'), // Fill remaining shadow levels with none
  ],

  components: {
    // ── Button ───────────────────────────────────────────
    MuiButton: {
      defaultProps: {
        disableRipple: true,      // Liquid glass feel — no ripple
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: RADIUS.md,
          fontWeight: TYPOGRAPHY.weights.semibold,
          textTransform: 'none',
          transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            filter: 'brightness(0.93)',
            transform: 'scale(1.02)',
          },
        },
        containedPrimary: {
          backgroundColor: COLORS.primary,
          color: '#fff',
          '&:hover': { backgroundColor: COLORS.primary },
        },
        outlinedPrimary: {
          borderColor: COLORS.primary,
          borderWidth: '1.5px',
          '&:hover': { borderWidth: '1.5px', backgroundColor: COLORS.primaryBg },
        },
      },
    },

    // ── IconButton ────────────────────────────────────────
    MuiIconButton: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          borderRadius: RADIUS.sm,
          transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },

    // ── Card ─────────────────────────────────────────────
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: COLORS.bgCard,
          borderRadius: RADIUS.lg,
          boxShadow: SHADOWS.card,
          border: `1px solid rgba(255, 255, 255, 0.6)`,
          transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: SHADOWS.cardHover,
          },
        },
      },
    },

    // ── Paper ─────────────────────────────────────────────
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: COLORS.bgCard,
        },
      },
    },

    // ── Dialog ───────────────────────────────────────────
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: RADIUS['2xl'],
          backgroundColor: COLORS.bgModal,
          boxShadow: SHADOWS.modal,
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(44, 44, 42, 0.20)',
          backdropFilter: 'blur(6px)',
        },
      },
    },

    // ── TextField / Input ─────────────────────────────────
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: RADIUS.sm,
          backgroundColor: '#FFFFFF',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: COLORS.border,
            borderWidth: '1.5px',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: COLORS.primaryLight,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: COLORS.primary,
            borderWidth: '1.5px',
            boxShadow: `0 0 0 3px ${COLORS.primaryLight}44`,
          },
          '&.Mui-disabled': {
            backgroundColor: COLORS.bgDisabled,
          },
        },
        input: {
          fontSize: TYPOGRAPHY.sizes.body,
        },
      },
    },

    // ── Table ─────────────────────────────────────────────
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: COLORS.primaryBg,
          '& .MuiTableCell-head': {
            fontWeight: TYPOGRAPHY.weights.bold,
            fontSize: TYPOGRAPHY.sizes.xs,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: COLORS.textSecondary,
            borderBottom: `1.5px solid ${COLORS.border}`,
          },
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: 'background-color 0.2s ease',
          '&:hover': {
            backgroundColor: COLORS.primaryBg,
          },
          '&:last-child td': {
            borderBottom: 0,
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          fontSize: TYPOGRAPHY.sizes.sm,
          color: COLORS.textPrimary,
          borderBottom: `1px solid ${COLORS.divider}`,
          padding: '12px 16px',
        },
      },
    },

    // ── Chip ─────────────────────────────────────────────
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: RADIUS.full,
          fontWeight: TYPOGRAPHY.weights.semibold,
          fontSize: TYPOGRAPHY.sizes.xs,
        },
      },
    },

    // ── Tooltip ───────────────────────────────────────────
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: COLORS.textPrimary,
          fontSize: TYPOGRAPHY.sizes.xs,
          borderRadius: RADIUS.sm,
        },
      },
    },

    // ── Tabs ─────────────────────────────────────────────
    MuiTab: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: TYPOGRAPHY.weights.medium,
          fontSize: TYPOGRAPHY.sizes.sm,
        },
      },
    },
  },
});

export default muiTheme;
