import { useEffect, useState } from 'react';
import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, CircularProgress, Typography, Switch, Tooltip, Chip } from '@mui/material';
import { Icon } from '@iconify/react';
import AdminShell from '../../components/layout/AdminShell.jsx';
import PageHeader from '../../components/common/PageHeader.jsx';
import { getMissions, toggleMission } from '../../services/mission.service.js';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../../config/theme.js';

const MISSION_TYPE_LABELS = {
  COMPLETE_SCENE:  { label: 'Complete Scene',    color: COLORS.primary,  bg: COLORS.primaryBg },
  SAVE_VOCABULARY: { label: 'Save Vocabulary',   color: COLORS.success,  bg: COLORS.successLight },
  STREAK_DAYS:     { label: 'Streak Days',        color: COLORS.warning,  bg: COLORS.warningLight },
};

const MissionList = () => {
  const [missions, setMissions] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    getMissions().then((d) => setMissions(d.missions ?? [])).finally(() => setLoading(false));
  }, []);

  const handleToggle = async (m) => {
    await toggleMission(m.id, !m.isActive);
    setMissions((prev) => prev.map((x) => x.id === m.id ? { ...x, isActive: !x.isActive } : x));
  };

  return (
    <AdminShell>
      <PageHeader
        title="Missions"
        subtitle="Daily missions assigned to learners"
        action={
          <Button variant="contained" startIcon={<Icon icon="mdi:plus" width={18} />} sx={{ backgroundColor: COLORS.primary }}>
            New Mission
          </Button>
        }
      />

      <Box sx={{ backgroundColor: COLORS.bgCard, borderRadius: RADIUS.lg, boxShadow: SHADOWS.card, border: `1px solid rgba(255,255,255,0.6)`, overflow: 'hidden' }}>
        {loading ? (
          <Box className="flex justify-center" sx={{ py: 8 }}><CircularProgress sx={{ color: COLORS.primary }} /></Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {['Title', 'Type', 'Target', 'XP Reward', 'Active'].map((c) => <TableCell key={c}>{c}</TableCell>)}
                </TableRow>
              </TableHead>
              <TableBody>
                {missions.map((m) => {
                  const typeInfo = MISSION_TYPE_LABELS[m.missionType] ?? { label: m.missionType, color: COLORS.primary, bg: COLORS.primaryBg };
                  return (
                    <TableRow key={m.id}>
                      <TableCell>
                        <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 600, color: COLORS.textPrimary }}>{m.title}</Typography>
                        <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, color: COLORS.textMuted }}>{m.description}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip label={typeInfo.label} size="small"
                          sx={{ fontSize: '11px', height: 22, backgroundColor: typeInfo.bg, color: typeInfo.color, fontWeight: 600 }} />
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textPrimary, fontWeight: 600 }}>{m.targetValue}</Typography>
                      </TableCell>
                      <TableCell>
                        <Box className="flex items-center gap-1">
                          <Icon icon="mdi:star-circle" width={14} color={COLORS.accent} />
                          <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 600, color: COLORS.accent }}>{m.xpReward}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Tooltip title={m.isActive ? 'Deactivate' : 'Activate'}>
                          <Switch size="small" checked={m.isActive} onChange={() => handleToggle(m)}
                            sx={{ '& .MuiSwitch-thumb': { backgroundColor: m.isActive ? COLORS.primary : COLORS.textMuted } }} />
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

export default MissionList;
