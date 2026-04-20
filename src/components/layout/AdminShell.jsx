import { useState } from 'react';
import { Box, useMediaQuery, useTheme, Drawer, IconButton, AppBar, Toolbar, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import Sidebar from './Sidebar.jsx';
import { COLORS, TRANSITIONS, RADIUS, SHADOWS } from '../../config/theme.js';

const SIDEBAR_WIDTH_FULL = 260;
const SIDEBAR_WIDTH_COLLAPSED = 80;

/**
 * AdminShell — main fixed layout wrapper.
 * Sidebar fixed left on desktop, drawer on mobile.
 * Scrollable content right.
 */
const AdminShell = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSidebar = () => {
    if (isMobile) {
      setMobileOpen(!mobileOpen);
    } else {
      setIsCollapsed(!isCollapsed);
    }
  };

  const currentWidth = isMobile ? 0 : (isCollapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_FULL);

  return (
    <Box className="flex min-h-screen" sx={{ backgroundColor: COLORS.bgPage }}>
      {/* ── Mobile Top Bar ────────────────────────── */}
      {isMobile && (
        <AppBar
          position="fixed"
          sx={{
            backgroundColor: COLORS.primary, // Brand blue
            boxShadow: '0 4px 18px rgba(0,0,0,0.18)',
            zIndex: 1100
          }}
        >
          <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Box className="flex items-center gap-2">
              <IconButton onClick={() => setMobileOpen(true)} sx={{ color: '#FFFFFF' }}>
                <Icon icon="mdi:menu" width={24} />
              </IconButton>
              <img
                src="/logo-text.svg"
                alt="Scenio"
                height={26}
                style={{
                  display: 'block',
                  filter: 'brightness(0) invert(1)' // Make logo white on blue bg
                }}
              />
            </Box>

            <Box sx={{ width: 32, height: 32, borderRadius: RADIUS.full, backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon icon="mdi:account" width={18} color="#FFFFFF" />
            </Box>
          </Toolbar>
        </AppBar>
      )}

      {/* ── Sidebar (Desktop: Fixed, Mobile: Drawer) ── */}
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }} // Better open performance on mobile.
          PaperProps={{
            sx: { width: SIDEBAR_WIDTH_FULL, border: 'none', boxShadow: 'none' }
          }}
        >
          <Sidebar isCollapsed={false} onToggle={() => setMobileOpen(false)} />
        </Drawer>
      ) : (
        <Box
          component="nav"
          sx={{
            width: currentWidth,
            flexShrink: 0,
            position: 'fixed',
            top: 0,
            left: 0,
            height: '100vh',
            zIndex: 200,
            transition: TRANSITIONS.standard,
          }}
        >
          <Sidebar isCollapsed={isCollapsed} onToggle={toggleSidebar} />
        </Box>
      )}

      {/* ── Main Content Area ────────────────────── */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          marginLeft: `${currentWidth}px`,
          mt: isMobile ? '64px' : 0, // Space for AppBar on mobile
          minHeight: '100vh',
          padding: isMobile ? '20px 16px' : '28px 32px',
          backgroundColor: COLORS.bgPage,
          overflowY: 'auto',
          transition: TRANSITIONS.standard,
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default AdminShell;
