import { useEffect, useState } from 'react';
import {
  Drawer, Box, Typography, Avatar, Divider, Tab, Tabs,
  CircularProgress, IconButton, Chip,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { getUserById, getUserSessions } from '../../services/user.service.js';
import { COLORS, RADIUS, SHADOWS, SPACING, TYPOGRAPHY, TRANSITIONS } from '../../config/theme.js';

// ── Helpers ────────────────────────────────────────────────
const InfoRow = ({ label, value }) => (
  <Box className="flex justify-between items-start py-2" sx={{ borderBottom: `1px solid ${COLORS.divider}` }}>
    <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textMuted, minWidth: 140 }}>{label}</Typography>
    <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textPrimary, fontWeight: 500, textAlign: 'right' }}>{value ?? '—'}</Typography>
  </Box>
);

const ScoreBar = ({ label, score }) => (
  <Box sx={{ mb: 1.5 }}>
    <Box className="flex justify-between mb-1">
      <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, color: COLORS.textSecondary }}>{label}</Typography>
      <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, fontWeight: 600, color: COLORS.primary }}>{score ?? '—'}</Typography>
    </Box>
    <Box sx={{ height: 6, borderRadius: RADIUS.full, backgroundColor: COLORS.primaryBg, overflow: 'hidden' }}>
      <Box sx={{ height: '100%', width: `${score ?? 0}%`, borderRadius: RADIUS.full, backgroundColor: COLORS.primary, transition: TRANSITIONS.standard }} />
    </Box>
  </Box>
);

// ── Profile Tab ────────────────────────────────────────────
const ProfileTab = ({ data }) => {
  if (!data) return null;
  const { user, summary } = data;
  return (
    <Box>
      {/* Summary cards */}
      <Box className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: 'XP', value: user.totalXp, icon: 'mdi:star-circle', color: COLORS.accent },
          { label: 'Streak', value: `${user.streakDays}d`, icon: 'mdi:fire', color: COLORS.warning },
          { label: 'Sessions', value: summary.completedSessions, icon: 'mdi:chat-processing', color: COLORS.success },
        ].map((s) => (
          <Box key={s.label} sx={{ backgroundColor: COLORS.bgPage, borderRadius: RADIUS.sm, p: SPACING.md, textAlign: 'center', border: `1px solid ${COLORS.border}` }}>
            <Icon icon={s.icon} width={20} color={s.color} />
            <Typography sx={{ fontSize: '18px', fontWeight: 700, color: COLORS.textPrimary, mt: 0.5 }}>{s.value}</Typography>
            <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, color: COLORS.textMuted }}>{s.label}</Typography>
          </Box>
        ))}
      </Box>

      {/* Profile info */}
      <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, fontWeight: 700, color: COLORS.textMuted, letterSpacing: '0.08em', textTransform: 'uppercase', mb: 1 }}>
        Profile
      </Typography>
      <Box sx={{ mb: 3 }}>
        <InfoRow label="Level" value={user.level} />
        <InfoRow label="Learning Goal" value={user.learningGoal?.replace('_', ' ')} />
        <InfoRow label="Study Frequency" value={user.studyFrequency} />
        <InfoRow label="Self Assessment" value={user.selfAssessment} />
        <InfoRow label="Needs Level Test" value={user.needsLevelTest ? 'Yes' : 'No'} />
        <InfoRow label="Joined" value={new Date(user.createdAt).toLocaleDateString()} />
        <InfoRow label="Last Active" value={user.lastActiveDate ? new Date(user.lastActiveDate).toLocaleDateString() : '—'} />
      </Box>

      {/* Learning Summary */}
      <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, fontWeight: 700, color: COLORS.textMuted, letterSpacing: '0.08em', textTransform: 'uppercase', mb: 1 }}>
        Summary
      </Typography>
      <Box>
        <InfoRow label="Completed Sessions" value={summary.completedSessions} />
        <InfoRow label="Abandoned Sessions" value={summary.abandonedSessions} />
        <InfoRow label="Custom Practices" value={summary.customPracticeSessions} />
        <InfoRow label="Words Saved" value={summary.savedVocabularyCount} />
        <InfoRow label="Badges Earned" value={summary.earnedBadgesCount} />
      </Box>
    </Box>
  );
};

// ── Sessions Tab ───────────────────────────────────────────
const SessionsTab = ({ userId }) => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    getUserSessions(userId)
      .then((d) => setSessions(d.sessions ?? []))
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) return <Box className="flex justify-center py-8"><CircularProgress size={24} sx={{ color: COLORS.primary }} /></Box>;

  return (
    <Box className="flex flex-col gap-3">
      {sessions.map((s) => (
        <Box key={s.id} sx={{ backgroundColor: COLORS.bgPage, borderRadius: RADIUS.sm, p: SPACING.lg, border: `1px solid ${COLORS.border}` }}>
          <Box className="flex items-center justify-between mb-2">
            <Box>
              <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 600, color: COLORS.textPrimary }}>{s.title}</Typography>
              <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, color: COLORS.textMuted }}>
                {new Date(s.startedAt).toLocaleString()} · {s.modality}
              </Typography>
            </Box>
            <Box className="flex gap-1">
              <Chip label={s.sourceType === 'CUSTOM_PRACTICE' ? 'Custom' : 'Scene'} size="small"
                sx={{ fontSize: '11px', height: 20, backgroundColor: s.sourceType === 'CUSTOM_PRACTICE' ? COLORS.accentBg : COLORS.primaryBg, color: s.sourceType === 'CUSTOM_PRACTICE' ? COLORS.accent : COLORS.primary }} />
              <Chip label={`+${s.xpEarned} XP`} size="small"
                sx={{ fontSize: '11px', height: 20, backgroundColor: COLORS.successLight, color: COLORS.success }} />
            </Box>
          </Box>
          <ScoreBar label="Grammar" score={s.grammarScore} />
          <ScoreBar label="Vocabulary" score={s.vocabularyScore} />
          <ScoreBar label="Naturalness" score={s.naturalnessScore} />
        </Box>
      ))}
    </Box>
  );
};

// ── Main Drawer ────────────────────────────────────────────

/**
 * UserDetailDrawer — slide-in panel with learner profile + session history tabs
 *
 * @param {string|null} userId   — null = drawer closed
 * @param {Function}    onClose
 */
const UserDetailDrawer = ({ userId, onClose }) => {
  const [tab, setTab] = useState(0);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userId) { setData(null); setTab(0); return; }
    setLoading(true);
    getUserById(userId)
      .then(setData)
      .finally(() => setLoading(false));
  }, [userId]);

  const user = data?.user;

  return (
    <Drawer
      anchor="right"
      open={!!userId}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 480 },
          backgroundColor: '#FFFFFF',
          boxShadow: SHADOWS.modal,
          p: 0,
        },
      }}
    >
      {/* Header */}
      <Box sx={{ p: '20px 24px', borderBottom: `1px solid ${COLORS.divider}`, display: 'flex', alignItems: 'center', gap: 2 }}>
        <IconButton onClick={onClose} size="small" sx={{ color: COLORS.textMuted }}>
          <Icon icon="mdi:close" width={20} />
        </IconButton>
        <Typography sx={{ fontWeight: 700, fontSize: TYPOGRAPHY.sizes.h4, color: COLORS.textPrimary }}>
          Learner Detail
        </Typography>
      </Box>

      {loading ? (
        <Box className="flex justify-center items-center" sx={{ height: '60vh' }}>
          <CircularProgress sx={{ color: COLORS.primary }} />
        </Box>
      ) : user ? (
        <Box sx={{ overflow: 'auto', height: 'calc(100vh - 64px)' }}>
          {/* Avatar + name block */}
          <Box className="flex flex-col items-center" sx={{ p: '24px 24px 16px', backgroundColor: COLORS.primaryBg }}>
            <Avatar sx={{ width: 64, height: 64, backgroundColor: COLORS.primary, fontSize: 24, fontWeight: 700, mb: 1.5 }}>
              {user.displayName?.charAt(0)}
            </Avatar>
            <Typography sx={{ fontWeight: 700, fontSize: TYPOGRAPHY.sizes.h4, color: COLORS.textPrimary }}>
              {user.displayName}
            </Typography>
            <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textSecondary }}>{user.email}</Typography>
            <Chip label={user.level} size="small" sx={{ mt: 1, backgroundColor: COLORS.primary, color: '#fff', fontWeight: 600 }} />
          </Box>

          {/* Tabs */}
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            sx={{
              px: 2,
              borderBottom: `1px solid ${COLORS.divider}`,
              '& .MuiTab-root': { fontSize: TYPOGRAPHY.sizes.sm, textTransform: 'none', fontWeight: 500, minHeight: 44 },
              '& .Mui-selected': { color: COLORS.primary, fontWeight: 600 },
              '& .MuiTabs-indicator': { backgroundColor: COLORS.primary },
            }}
          >
            <Tab label="Profile" />
            <Tab label="Sessions" />
          </Tabs>

          <Box sx={{ p: '20px 24px' }}>
            {tab === 0 && <ProfileTab data={data} />}
            {tab === 1 && <SessionsTab userId={userId} />}
          </Box>
        </Box>
      ) : null}
    </Drawer>
  );
};

export default UserDetailDrawer;
