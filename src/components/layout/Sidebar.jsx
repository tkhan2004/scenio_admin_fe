import { NavLink, useNavigate } from 'react-router-dom';
import { Box, Typography, Divider, IconButton, Tooltip } from '@mui/material';
import { Icon } from '@iconify/react';
import { useAuth } from '../../contexts/AuthContext.jsx';
import { COLORS, RADIUS, TRANSITIONS, TYPOGRAPHY } from '../../config/theme.js';

const NAV_ITEMS = [
  { icon: 'mdi:view-dashboard-outline', label: 'Dashboard',  path: '/dashboard' },
  { icon: 'mdi:account-group-outline',  label: 'Learners',   path: '/users' },
  { icon: 'mdi:movie-open-outline',     label: 'Scenes',     path: '/scenes' },
  { icon: 'mdi:target',                 label: 'Missions',   path: '/missions' },
  { icon: 'mdi:trophy-outline',         label: 'Badges',     path: '/badges' },
  { icon: 'mdi:microphone-outline',     label: 'Voices',     path: '/voices' },
];

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#FFFFFF',
        borderRight: `1px solid ${COLORS.border}`,
        padding: '20px 12px',
        boxShadow: '2px 0 16px rgba(46, 98, 141, 0.04)',
      }}
    >
      {/* ── Logo ─────────────────────────────────── */}
      <Box className="flex items-center gap-3 px-3 mb-6">
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: RADIUS.sm,
            background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primaryLight} 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon icon="mdi:book-open-variant" width={20} color="#fff" />
        </Box>
        <Box>
          <Typography
            sx={{
              fontWeight: TYPOGRAPHY.weights.bold,
              fontSize: '16px',
              color: COLORS.textPrimary,
              lineHeight: 1.2,
            }}
          >
            Scenio
          </Typography>
          <Typography sx={{ fontSize: '11px', color: COLORS.textMuted, letterSpacing: '0.04em' }}>
            Admin Portal
          </Typography>
        </Box>
      </Box>

      {/* ── Navigation ────────────────────────────── */}
      <Box className="flex flex-col gap-1 flex-grow">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.path} to={item.path} style={{ textDecoration: 'none' }}>
            {({ isActive }) => (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '9px 12px',
                  borderRadius: RADIUS.md,
                  cursor: 'pointer',
                  transition: TRANSITIONS.standard,
                  backgroundColor: isActive ? `${COLORS.primary}18` : 'transparent',
                  color: isActive ? COLORS.primary : COLORS.textSecondary,
                  fontWeight: isActive ? TYPOGRAPHY.weights.semibold : TYPOGRAPHY.weights.medium,
                  fontSize: TYPOGRAPHY.sizes.sm,
                  '&:hover': {
                    backgroundColor: isActive ? `${COLORS.primary}18` : COLORS.primaryBg,
                    color: isActive ? COLORS.primary : COLORS.textPrimary,
                  },
                }}
              >
                <Icon icon={item.icon} width={18} />
                {item.label}
              </Box>
            )}
          </NavLink>
        ))}
      </Box>

      <Divider sx={{ my: 2, borderColor: COLORS.divider }} />

      {/* ── User + Logout ────────────────────────── */}
      <Box className="flex items-center justify-between px-2">
        <Box className="flex items-center gap-2">
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: RADIUS.full,
              backgroundColor: COLORS.primaryBg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Icon icon="mdi:account" width={18} color={COLORS.primary} />
          </Box>
          <Box>
            <Typography sx={{ fontSize: '13px', fontWeight: 600, color: COLORS.textPrimary, lineHeight: 1.2 }}>
              {user?.displayName ?? 'Admin'}
            </Typography>
            <Typography sx={{ fontSize: '11px', color: COLORS.textMuted }}>
              {user?.email ?? ''}
            </Typography>
          </Box>
        </Box>

        <Tooltip title="Logout">
          <IconButton onClick={handleLogout} size="small" sx={{ color: COLORS.textMuted }}>
            <Icon icon="mdi:logout" width={18} />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
};

export default Sidebar;
