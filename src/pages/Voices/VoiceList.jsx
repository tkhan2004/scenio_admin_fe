import { useEffect, useState } from 'react';
import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Typography, Switch, Tooltip, Chip } from '@mui/material';
import { Icon } from '@iconify/react';
import AdminShell from '../../components/layout/AdminShell.jsx';
import PageHeader from '../../components/common/PageHeader.jsx';
import { getVoices, toggleVoice } from '../../services/voice.service.js';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../../config/theme.js';

const GENDER_MAP = {
  FEMALE: { icon: 'mdi:gender-female', color: COLORS.primary },
  MALE:   { icon: 'mdi:gender-male',   color: COLORS.info },
};

const LATENCY_MAP = {
  LOW: { label: 'Low',    bg: COLORS.successLight, color: COLORS.success },
  MED: { label: 'Medium', bg: COLORS.warningLight,  color: COLORS.warning },
  HIGH:{ label: 'High',   bg: COLORS.errorLight,    color: COLORS.error },
};

const VoiceList = () => {
  const [voices, setVoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getVoices().then((d) => setVoices(d.voices ?? [])).finally(() => setLoading(false));
  }, []);

  const handleToggle = async (v) => {
    await toggleVoice(v.id, !v.isActive);
    setVoices((prev) => prev.map((x) => x.id === v.id ? { ...x, isActive: !x.isActive } : x));
  };

  return (
    <AdminShell>
      <PageHeader title="Voices" subtitle="AI voice catalog for practice sessions" />

      <Box sx={{ backgroundColor: COLORS.bgCard, borderRadius: RADIUS.lg, boxShadow: SHADOWS.card, border: `1px solid rgba(255,255,255,0.6)`, overflow: 'hidden' }}>
        {loading ? (
          <Box className="flex justify-center" sx={{ py: 8 }}><CircularProgress sx={{ color: COLORS.primary }} /></Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {['Voice', 'Gender', 'Locale / Accent', 'Provider', 'RT Provider', 'Latency', 'Active'].map((c) => <TableCell key={c}>{c}</TableCell>)}
                </TableRow>
              </TableHead>
              <TableBody>
                {voices.map((v) => {
                  const gm = GENDER_MAP[v.gender] ?? GENDER_MAP.FEMALE;
                  const lm = LATENCY_MAP[v.latencyTier] ?? { label: v.latencyTier, bg: COLORS.primaryBg, color: COLORS.primary };
                  return (
                    <TableRow key={v.id}>
                      <TableCell>
                        <Box className="flex items-center gap-2">
                          <Icon icon={v.icon === 'ELEVENLABS' ? 'mdi:account-voice' : 'mdi:microphone'} width={22} color={COLORS.primary} />
                          <Box>
                            <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 600, color: COLORS.textPrimary }}>{v.displayName}</Typography>
                            <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, color: COLORS.textMuted }}>{v.description}</Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Icon icon={gm.icon} width={18} color={gm.color} />
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textPrimary }}>{v.locale}</Typography>
                        <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, color: COLORS.textMuted }}>{v.accent}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip label={v.provider} size="small" sx={{ fontSize: '11px', height: 20, backgroundColor: COLORS.primaryBg, color: COLORS.primary }} />
                      </TableCell>
                      <TableCell>
                        <Chip label={v.realtimeProvider} size="small" sx={{ fontSize: '11px', height: 20, backgroundColor: COLORS.bgDisabled, color: COLORS.textMuted }} />
                      </TableCell>
                      <TableCell>
                        <Chip label={lm.label} size="small" sx={{ fontSize: '11px', height: 20, backgroundColor: lm.bg, color: lm.color, fontWeight: 600 }} />
                      </TableCell>
                      <TableCell>
                        <Tooltip title={v.isActive ? 'Deactivate' : 'Activate'}>
                          <Switch size="small" checked={v.isActive} onChange={() => handleToggle(v)}
                            sx={{ '& .MuiSwitch-thumb': { backgroundColor: v.isActive ? COLORS.primary : COLORS.textMuted } }} />
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </AdminShell>
  );
};

export default VoiceList;
