import { useState } from 'react';
import {
  Box, Card, CardContent, TextField, Button,
  Typography, InputAdornment, Alert, IconButton
} from '@mui/material';
import { Icon } from '@iconify/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import { COLORS, TYPOGRAPHY, RADIUS, SHADOWS } from '../../config/theme.js';

// ── Floating Animation Keyframes ──────────────────────────
const float = {
  '@keyframes float': {
    '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
    '50%': { transform: 'translateY(-20px) rotate(5deg)' },
  }
};

const drift = {
  '@keyframes drift': {
    '0%': { transform: 'translate(0, 0)' },
    '50%': { transform: 'translate(30px, 20px)' },
    '100%': { transform: 'translate(0, 0)' },
  }
};

// ── Background Learning Icon Component ───────────────────
const FloatingIcon = ({ icon, top, left, delay, size = 48, opacity = 0.15 }) => (
  <Box
    sx={{
      position: 'absolute',
      top,
      left,
      zIndex: 2,
      opacity,
      animation: `float 6s ease-in-out infinite`,
      animationDelay: delay,
      color: COLORS.primary,
      ...float
    }}
  >
    <Icon icon={icon} width={size} />
  </Box>
);

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100vw',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        overflow: 'hidden',
        backgroundColor: '#F0F4F8',
        ...drift
      }}
    >
      {/* ── Animated Liquid Blobs ────────────────────────── */}
      <Box sx={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${COLORS.primaryLight} 0%, rgba(255,255,255,0) 70%)`,
        filter: 'blur(80px)',
        zIndex: 1,
        animation: 'drift 12s ease-in-out infinite',
      }} />
      <Box sx={{
        position: 'absolute',
        bottom: '-15%',
        left: '-5%',
        width: '700px',
        height: '700px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${COLORS.successLight} 0%, rgba(255,255,255,0) 70%)`,
        filter: 'blur(100px)',
        zIndex: 1,
        animation: 'drift 15s ease-in-out infinite reverse',
      }} />
      <Box sx={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${COLORS.accentBg} 0%, rgba(255,255,255,0) 70%)`,
        filter: 'blur(60px)',
        zIndex: 1,
        animation: 'drift 10s ease-in-out infinite 2s',
      }} />

      {/* ── Floating English Learning Symbols ────────────── */}
      <FloatingIcon icon="mdi:book-open-variant" top="15%" left="8%" delay="0s" size={56} />
      <FloatingIcon icon="mdi:chat-processing-outline" top="65%" left="15%" delay="1s" size={44} />
      <FloatingIcon icon="mdi:earth" top="10%" left="80%" delay="2s" size={60} />
      <FloatingIcon icon="mdi:microphone" top="75%" left="85%" delay="1.5s" size={48} opacity={0.1} />
      <FloatingIcon icon="mdi:translate" top="40%" left="90%" delay="0.5s" size={50} />
      <FloatingIcon icon="mdi:alphabet-latin" top="85%" left="30%" delay="2.5s" size={40} />
      <FloatingIcon icon="mdi:school-outline" top="25%" left="70%" delay="3s" size={52} />

      <Card
        sx={{
          width: '100%',
          maxWidth: 420,
          borderRadius: RADIUS['2xl'],
          boxShadow: '0 32px 80px rgba(0,0,0,0.12)',
          backgroundColor: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.5)',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <CardContent sx={{ padding: '48px 40px !important' }}>
          {/* Logo area */}
          <Box className="flex flex-col items-center mb-10">
            <img
              src="/logo.svg"
              alt="Scenio"
              width={140}
              style={{ marginBottom: '12px', display: 'block' }}
            />
            <Typography sx={{
              fontSize: '11px',
              fontWeight: 800,
              color: COLORS.primary,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              opacity: 0.8
            }}>
              English Admin Portal
            </Typography>
          </Box>

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit} className="flex flex-col gap-5">
            {error && (
              <Alert severity="error" sx={{ borderRadius: RADIUS.sm, fontSize: '13px' }}>
                {error}
              </Alert>
            )}

            <Box>
              <Typography sx={{ fontSize: '13px', fontWeight: 600, color: COLORS.textPrimary, mb: 1 }}>
                Email Address
              </Typography>
              <TextField
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@scenio.dev"
                sx={{ '& .MuiOutlinedInput-root': { backgroundColor: '#fff' } }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Icon icon="mdi:email-outline" width={18} color={COLORS.textMuted} />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            <Box>
              <Typography sx={{ fontSize: '13px', fontWeight: 600, color: COLORS.textPrimary, mb: 1 }}>
                Password
              </Typography>
              <TextField
                type={showPw ? 'text' : 'password'}
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                sx={{ '& .MuiOutlinedInput-root': { backgroundColor: '#fff' } }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Icon icon="mdi:lock-outline" width={18} color={COLORS.textMuted} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPw(!showPw)} size="small" sx={{ color: COLORS.textMuted }}>
                        <Icon icon={showPw ? 'mdi:eye-off-outline' : 'mdi:eye-outline'} width={18} />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                mt: 1,
                height: 52,
                fontSize: '16px',
                fontWeight: 700,
                backgroundColor: COLORS.primary,
                borderRadius: RADIUS.md,
                boxShadow: SHADOWS.card,
                '&:hover': {
                  backgroundColor: COLORS.primaryDark,
                  boxShadow: SHADOWS.cardHover,
                  transform: 'translateY(-1px)',
                }
              }}
            >
              {loading ? 'Authenticating…' : 'Log In to Console'}
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Footer copyright */}
      <Typography sx={{ position: 'absolute', bottom: 24, fontSize: '11px', color: COLORS.textMuted, zIndex: 10, fontWeight: 500 }}>
        © {new Date().getFullYear()} SCENIO AI LEARNING. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Login;
