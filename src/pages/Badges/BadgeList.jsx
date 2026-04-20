import { useEffect, useState } from 'react';
import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Typography, Switch, Tooltip, Chip } from '@mui/material';
import { Icon } from '@iconify/react';
import AdminShell from '../../components/layout/AdminShell.jsx';
import PageHeader from '../../components/common/PageHeader.jsx';
import { getBadges, toggleBadge } from '../../services/badge.service.js';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../../config/theme.js';

const CONDITION_TYPE_LABELS = {
  FIRST_SESSION: { label: 'First Session', icon: 'mdi:flag-checkered' },
  VOCAB_SAVED: { label: 'Vocab Saved', icon: 'mdi:book-alphabet' },
  STREAK_DAYS: { label: 'Streak Days', icon: 'mdi:fire' },
};

const BadgeList = () => {
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBadges().then((d) => setBadges(d.badges ?? [])).finally(() => setLoading(false));
  }, []);

  const handleToggle = async (b) => {
    await toggleBadge(b.id, !b.isActive);
    setBadges((prev) => prev.map((x) => x.id === b.id ? { ...x, isActive: !x.isActive } : x));
  };

  return (
    <AdminShell>
      <PageHeader title="Badges" subtitle="Achievement badges earnable by learners" />

      <Box sx={{ backgroundColor: COLORS.bgCard, borderRadius: RADIUS.lg, boxShadow: SHADOWS.card, border: `1px solid rgba(255,255,255,0.6)`, overflow: 'hidden' }}>
        {loading ? (
          <Box className="flex justify-center" sx={{ py: 8 }}><CircularProgress sx={{ color: COLORS.primary }} /></Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {['Badge', 'Condition', 'Target', 'XP Reward', 'Active'].map((c) => <TableCell key={c}>{c}</TableCell>)}
                </TableRow>
              </TableHead>
              <TableBody>
                {badges.map((b) => {
                  const ct = CONDITION_TYPE_LABELS[b.conditionType] ?? { label: b.conditionType, icon: 'mdi:trophy' };
                  return (
                    <TableRow key={b.id}>
                      <TableCell>
                        <Box className="flex items-center gap-2">
                          <Icon icon="mdi:trophy-outline" width={24} color={COLORS.accent} />
                          <Box>
                            <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 600, color: COLORS.textPrimary }}>{b.title}</Typography>
                            <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, color: COLORS.textMuted }}>{b.description}</Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip label={ct.label} size="small" icon={<Icon icon={ct.icon} width={12} />}
                          sx={{ fontSize: '11px', height: 22, backgroundColor: COLORS.primaryBg, color: COLORS.primary, fontWeight: 600 }} />
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 600, color: COLORS.textPrimary }}>{b.conditionValue}</Typography>
                      </TableCell>
                      <TableCell>
                        <Box className="flex items-center gap-1">
                          <Icon icon="mdi:star-circle" width={14} color={COLORS.accent} />
                          <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 600, color: COLORS.accent }}>{b.xpReward}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Tooltip title={b.isActive ? 'Deactivate' : 'Activate'}>
                          <Switch size="small" checked={b.isActive} onChange={() => handleToggle(b)}
                            sx={{ '& .MuiSwitch-thumb': { backgroundColor: b.isActive ? COLORS.primary : COLORS.textMuted } }} />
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

export default BadgeList;
