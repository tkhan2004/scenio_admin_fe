import { Box, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../../config/theme.js';

/**
 * KpiCard — compact metric card used in the dashboard KPI row
 *
 * @param {string} label
 * @param {string|number} value
 * @param {string} icon        — Iconify icon name
 * @param {'primary'|'success'|'warning'|'error'} [variant='primary']
 */
const VARIANT_MAP = {
  primary: { icon: COLORS.primary,    bg: COLORS.primaryBg },
  success: { icon: COLORS.success,    bg: COLORS.successLight },
  warning: { icon: COLORS.warning,    bg: COLORS.accentBg },
  error:   { icon: COLORS.error,      bg: COLORS.errorLight },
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
        padding: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
      }}
    >
      {/* Icon badge */}
      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: RADIUS.sm,
          backgroundColor: v.bg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Icon icon={icon} width={22} color={v.icon} />
      </Box>

      {/* Content */}
      <Box>
        <Typography
          sx={{
            fontSize: '26px',
            fontWeight: TYPOGRAPHY.weights.bold,
            color: COLORS.textPrimary,
            lineHeight: 1.2,
          }}
        >
          {value}
        </Typography>
        <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textSecondary, marginTop: '2px' }}>
          {label}
        </Typography>
      </Box>
    </Box>
  );
};

export default KpiCard;
