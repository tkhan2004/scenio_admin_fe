import { Chip } from '@mui/material';
import { COLORS, RADIUS, TYPOGRAPHY } from '../../config/theme.js';

const STATUS_MAP = {
  active:   { bg: COLORS.successLight, color: COLORS.success },
  inactive: { bg: COLORS.bgDisabled,   color: COLORS.textMuted },
  pending:  { bg: COLORS.warningLight,  color: COLORS.warning },
  draft:    { bg: COLORS.warningLight,  color: COLORS.warning },
  error:    { bg: COLORS.errorLight,    color: COLORS.error },
  default:  { bg: COLORS.primaryBg,     color: COLORS.primary },
};

/**
 * StatusChip — semantic status badge
 *
 * @param {string} status  — 'active' | 'inactive' | 'pending' | 'draft' | 'error'
 * @param {string} [label] — Override the displayed text
 */
const StatusChip = ({ status = 'default', label }) => {
  const s = STATUS_MAP[status] ?? STATUS_MAP.default;
  const displayLabel = label ?? status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <Chip
      label={displayLabel}
      size="small"
      sx={{
        backgroundColor: s.bg,
        color: s.color,
        fontWeight: TYPOGRAPHY.weights.semibold,
        fontSize: TYPOGRAPHY.sizes.xs,
        borderRadius: RADIUS.full,
        height: '22px',
        '& .MuiChip-label': { px: '10px' },
      }}
    />
  );
};

export default StatusChip;
