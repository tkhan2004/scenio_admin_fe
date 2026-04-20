import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AuthProvider } from './contexts/AuthContext.jsx';
import muiTheme from './config/muiTheme.js';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';

// Pages
import Login       from './pages/Auth/Login.jsx';
import Dashboard   from './pages/Dashboard/Dashboard.jsx';
import UserList    from './pages/Users/UserList.jsx';
import SceneList   from './pages/Scenes/SceneList.jsx';
import MissionList from './pages/Missions/MissionList.jsx';
import BadgeList   from './pages/Badges/BadgeList.jsx';
import VoiceList   from './pages/Voices/VoiceList.jsx';

const App = () => {
  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public */}
            <Route path="/login" element={<Login />} />

            {/* Protected admin routes */}
            <Route
              path="/dashboard"
              element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
            />
            <Route
              path="/users"
              element={<ProtectedRoute><UserList /></ProtectedRoute>}
            />
            <Route
              path="/scenes"
              element={<ProtectedRoute><SceneList /></ProtectedRoute>}
            />
            <Route
              path="/missions"
              element={<ProtectedRoute><MissionList /></ProtectedRoute>}
            />
            <Route
              path="/badges"
              element={<ProtectedRoute><BadgeList /></ProtectedRoute>}
            />
            <Route
              path="/voices"
              element={<ProtectedRoute><VoiceList /></ProtectedRoute>}
            />

            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
