import { Box, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY, TRANSITIONS } from '../../config/theme.js';

/**
 * KpiCard — compact metric card used in the dashboard KPI row
 *
 * @param {string} label
 * @param {string|number} value
 * @param {string} icon        — Iconify icon name
 * @param {'primary'|'success'|'warning'|'error'} [variant='primary']
 */
const VARIANT_MAP = {
  primary: { icon: COLORS.primary },
  success: { icon: COLORS.success },
  warning: { icon: COLORS.warning },
  error: { icon: COLORS.error },
};

const KpiCard = ({ label, value, icon, variant = 'primary' }) => {
  const v = VARIANT_MAP[variant] ?? VARIANT_MAP.primary;

  return (
    <Box
      sx={{
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.lg,
        boxShadow: SHADOWS.card,
        border: `1px solid rgba(255, 255, 255, 0.6)`,
        padding: '16px 20px', // Slightly more vertical padding, more horizontal
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        minHeight: '88px', // Ensure consistent height across row
        transition: TRANSITIONS.standard,
        '&:hover': {
          boxShadow: SHADOWS.cardHover,
          transform: 'translateY(-2px)',
        },
      }}
    >
      {/* Icon — No background, larger icon */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Icon icon={icon} width={28} color={v.icon} />
      </Box>

      {/* Content */}
      <Box sx={{ overflow: 'hidden' }}>
        <Typography
          sx={{
            fontSize: '13px',
            fontWeight: 500,
            color: COLORS.textSecondary,
            lineHeight: 1.2,
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            overflow: 'hidden',
            display: 'block',
            mb: '4px'
          }}
        >
          {label}
        </Typography>
        <Typography
          sx={{
            fontSize: '26px', // Increased slightly for impact
            fontWeight: TYPOGRAPHY.weights.bold,
            color: COLORS.textPrimary,
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
          }}
        >
          {value}
        </Typography>
      </Box>
    </Box>
  );
};

export default KpiCard;
