import { Box, Typography } from '@mui/material';
import { COLORS, TYPOGRAPHY } from '../../config/theme.js';

/**
 * PageHeader — standard page title + optional right-side action
 *
 * @param {string} title
 * @param {string} [subtitle]
 * @param {React.ReactNode} [action]
 */
const PageHeader = ({ title, subtitle, action }) => {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'flex-start', sm: 'center' },
        justifyContent: 'space-between',
        gap: 2,
        mb: 6 
      }}
    >
      <Box>
        <Typography
          variant="h2"
          sx={{ 
            fontSize: { xs: TYPOGRAPHY.sizes.h3, sm: TYPOGRAPHY.sizes.h2 },
            fontWeight: TYPOGRAPHY.weights.bold, 
            color: COLORS.textPrimary, 
            lineHeight: 1.3 
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography
            sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textSecondary, marginTop: '4px' }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>

      {action && <Box className="flex-shrink-0">{action}</Box>}
    </Box>
  );
};

export default PageHeader;
