import { NavLink, useNavigate } from 'react-router-dom';
import { Box, Typography, Divider, IconButton, Tooltip } from '@mui/material';
import { Icon } from '@iconify/react';
import { useAuth } from '../../contexts/AuthContext.jsx';
import { COLORS, RADIUS, SHADOWS, TRANSITIONS, TYPOGRAPHY } from '../../config/theme.js';

// ── Sidebar colors (on blue background) ────────────────────
const SB = {
  bg: COLORS.primary,          // #457FAF — sidebar background
  textPrimary: '#FFFFFF',               // white text for labels
  textMuted: 'rgba(255,255,255,0.55)',// dimmed for muted text
  navDefault: 'rgba(255,255,255,0.0)', // transparent bg for default nav item
  navText: 'rgba(255,255,255,0.75)',// slightly dimmed white for inactive nav
  navHoverBg: 'rgba(255,255,255,0.12)',// hover highlight
  navActiveBg: 'rgba(255,255,255,0.20)',// active highlight
  navActiveText: '#FFFFFF',              // bright white for active item
  divider: 'rgba(255,255,255,0.15)',
  avatarBg: 'rgba(255,255,255,0.15)',
  logoutColor: 'rgba(255,255,255,0.55)',
};

const NAV_ITEMS = [
  { icon: 'mdi:view-dashboard-outline', label: 'Dashboard', path: '/dashboard' },
  { icon: 'mdi:account-group-outline', label: 'Learners', path: '/users' },
  { icon: 'mdi:movie-open-outline', label: 'Scenes', path: '/scenes' },
  { icon: 'mdi:target', label: 'Missions', path: '/missions' },
  { icon: 'mdi:trophy-outline', label: 'Badges', path: '/badges' },
  { icon: 'mdi:microphone-outline', label: 'Voices', path: '/voices' },
];

/**
 * Sidebar component.
 * @param {boolean} isCollapsed
 * @param {function} onToggle
 */
const Sidebar = ({ isCollapsed, onToggle }) => {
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
        backgroundColor: SB.bg,
        boxShadow: SHADOWS.side,
        position: 'relative',
        transition: TRANSITIONS.standard,
        // CRITICAL: No overflow hidden here, so the toggle button can float OVERSIDE
      }}
    >
      {/* ── Inner Content Wrapper (clips text during transition) ── */}
      <Box
        sx={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: isCollapsed ? '20px 8px' : '20px 12px',
          overflowX: 'hidden',
        }}
      >
        {/* ── Logo ─────────────────────────────────── */}
        <Box
          className="flex mb-10 items-center justify-center"
          sx={{
            pt: '16px',
            minHeight: '40px',
          }}
        >
          {!isCollapsed ? (
            <img src="/logo-text.svg" alt="Scenio" height={26} style={{ display: 'block' }} />
          ) : (
            <Box sx={{
              width: 32,
              height: 32,
              backgroundColor: 'rgba(255,255,255,0.15)',
              borderRadius: RADIUS.sm,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '18px' }}>S</Typography>
            </Box>
          )}
        </Box>

        {/* ── Navigation ────────────────────────────── */}
        <Box
          className="flex flex-col gap-1 flex-grow"
          sx={{
            overflowY: 'auto',
            overflowX: 'hidden',
            scrollbarWidth: 'none', // Hide for Firefox
            '&::-webkit-scrollbar': { display: 'none' }, // Hide for Chrome/Safari
          }}
        >
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.path} to={item.path} style={{ textDecoration: 'none' }}>
              {({ isActive }) => (
                <Tooltip title={isCollapsed ? item.label : ''} placement="right">
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: isCollapsed ? 'center' : 'flex-start',
                      gap: isCollapsed ? 0 : '10px',
                      padding: '10px',
                      borderRadius: RADIUS.md,
                      cursor: 'pointer',
                      transition: TRANSITIONS.standard,
                      backgroundColor: isActive ? SB.navActiveBg : SB.navDefault,
                      color: isActive ? SB.navActiveText : SB.navText,
                      fontWeight: isActive ? TYPOGRAPHY.weights.semibold : TYPOGRAPHY.weights.medium,
                      fontSize: TYPOGRAPHY.sizes.sm,
                      '&:hover': {
                        backgroundColor: isActive ? SB.navActiveBg : SB.navHoverBg,
                        color: SB.navActiveText,
                      },
                    }}
                  >
                    <Icon icon={item.icon} width={22} />
                    {!isCollapsed && (
                      <Typography sx={{ fontSize: 'inherit', fontWeight: 'inherit', whiteSpace: 'nowrap' }}>
                        {item.label}
                      </Typography>
                    )}
                  </Box>
                </Tooltip>
              )}
            </NavLink>
          ))}
        </Box>

        <Divider sx={{ my: 2, borderColor: SB.divider }} />

        {/* ── User + Logout ────────────────────────── */}
        <Box
          className={`flex ${isCollapsed ? 'flex-col' : 'items-center'} justify-between px-1 pb-4`}
          sx={{ gap: isCollapsed ? 2 : 1 }}
        >
          <Box className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-2'}`} sx={{ flexGrow: 1, minWidth: 0 }}>
            <Tooltip title={isCollapsed ? (user?.displayName ?? 'Admin') : ''} placement="right">
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: RADIUS.full,
                  backgroundColor: SB.avatarBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon icon="mdi:account" width={18} color="rgba(255,255,255,0.9)" />
              </Box>
            </Tooltip>
            {!isCollapsed && (
              <Box sx={{ minWidth: 0, overflow: 'hidden' }}>
                <Typography sx={{ fontSize: '13px', fontWeight: 600, color: SB.textPrimary, lineHeight: 1.2, whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                  {user?.displayName ?? 'Admin'}
                </Typography>
                <Typography sx={{ fontSize: '11px', color: SB.textMuted, whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                  {user?.email ?? ''}
                </Typography>
              </Box>
            )}
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Tooltip title="Logout">
              <IconButton
                onClick={handleLogout}
                size="small"
                sx={{
                  color: SB.logoutColor,
                  '&:hover': { color: '#fff', backgroundColor: 'rgba(255,255,255,0.12)' },
                }}
              >
                <Icon icon="mdi:logout" width={18} />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Box>

      {/* ── Toggle Button (Floating OUTSIDE content wrapper) ── */}
      <IconButton
        onClick={onToggle}
        size="small"
        sx={{
          position: 'absolute',
          right: '-14px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 100, // Very high z-index
          backgroundColor: '#FFFFFF',
          color: COLORS.primary,
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)', // Stronger shadow
          border: `1px solid ${COLORS.border}`,
          width: 28,
          height: 28,
          '&:hover': {
            backgroundColor: COLORS.primaryBg,
            transform: 'translateY(-50%) scale(1.1)'
          },
          transition: TRANSITIONS.fast,
        }}
      >
        <Icon icon={isCollapsed ? 'mdi:chevron-right' : 'mdi:chevron-left'} width={18} />
      </IconButton>
    </Box>
  );
};

export default Sidebar;
