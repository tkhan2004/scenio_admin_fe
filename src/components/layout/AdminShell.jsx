import { Box } from '@mui/material';
import Sidebar from './Sidebar.jsx';
import { COLORS } from '../../config/theme.js';

const SIDEBAR_WIDTH = 260;

/**
 * AdminShell — main fixed layout wrapper.
 * Sidebar fixed left, scrollable content right.
 */
const AdminShell = ({ children }) => {
  return (
    <Box className="flex min-h-screen" sx={{ backgroundColor: COLORS.bgPage }}>
      {/* Fixed sidebar */}
      <Box
        component="nav"
        sx={{
          width: SIDEBAR_WIDTH,
          flexShrink: 0,
          position: 'fixed',
          top: 0,
          left: 0,
          height: '100vh',
          zIndex: 200,
        }}
      >
        <Sidebar />
      </Box>

      {/* Scrollable content area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          marginLeft: `${SIDEBAR_WIDTH}px`,
          minHeight: '100vh',
          padding: '28px 32px',
          backgroundColor: COLORS.bgPage,
          overflowY: 'auto',
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default AdminShell;
