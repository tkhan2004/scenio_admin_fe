import { useEffect, useState } from 'react';
import { Box, Grid, Typography, CircularProgress } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import AdminShell from '../../components/layout/AdminShell.jsx';
import PageHeader from '../../components/common/PageHeader.jsx';
import KpiCard from '../../components/common/KpiCard.jsx';
import { getOverview } from '../../services/dashboard.service.js';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../../config/theme.js';

const LEVEL_COLORS = [COLORS.primary, COLORS.primaryLight, COLORS.success, COLORS.accent];

const Dashboard = () => {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOverview()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AdminShell>
        <Box className="flex items-center justify-center" sx={{ minHeight: '60vh' }}>
          <CircularProgress sx={{ color: COLORS.primary }} />
        </Box>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of the Scenio learning ecosystem"
      />

      {/* ── KPI Row — Balanced 5-column grid ────────────────── */}
      <Box 
        sx={{ 
          display: 'grid', 
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(5, 1fr)'
          },
          gap: '16px',
          mb: 4 
        }}
      >
        {[
          { label: 'Total Learners',       value: data.summary.totalLearners,              icon: 'mdi:account-group-outline', variant: 'primary' },
          { label: 'Active Today',          value: data.summary.activeToday,                icon: 'mdi:lightning-bolt',        variant: 'success' },
          { label: 'Total Scenes',          value: data.summary.totalScenes,                icon: 'mdi:movie-open-outline',    variant: 'primary' },
          { label: 'Custom Sessions',       value: data.summary.totalCustomPracticeSessions, icon: 'mdi:chat-processing-outline', variant: 'warning' },
          { label: 'Vocabulary Saved',      value: data.summary.totalVocabularySaved,        icon: 'mdi:book-alphabet',         variant: 'primary' },
        ].map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </Box>

      {/* ── Charts Row ────────────────────────── */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Sessions by day — bar chart */}
        <Grid item xs={12} md={8}>
          <Box
            sx={{
              backgroundColor: COLORS.bgCard,
              borderRadius: RADIUS.lg,
              boxShadow: SHADOWS.card,
              border: `1px solid rgba(255,255,255,0.6)`,
              padding: '24px',
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: TYPOGRAPHY.sizes.h4, color: COLORS.textPrimary, mb: 3 }}>
              Sessions per day
            </Typography>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data.sessionsByDay} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" stroke={COLORS.divider} vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: COLORS.textMuted, fontSize: 12 }}
                  tickFormatter={(d) => new Date(d).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis tick={{ fill: COLORS.textMuted, fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: RADIUS.sm, border: `1px solid ${COLORS.border}`, boxShadow: SHADOWS.card }}
                  labelFormatter={(d) => new Date(d).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })}
                />
                <Bar dataKey="count" fill={COLORS.primary} radius={[6, 6, 0, 0]} name="Sessions" />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </Grid>

        {/* Level distribution — pie chart */}
        <Grid item xs={12} md={4}>
          <Box
            sx={{
              backgroundColor: COLORS.bgCard,
              borderRadius: RADIUS.lg,
              boxShadow: SHADOWS.card,
              border: `1px solid rgba(255,255,255,0.6)`,
              padding: '24px',
              height: '100%',
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: TYPOGRAPHY.sizes.h4, color: COLORS.textPrimary, mb: 3 }}>
              Level distribution
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={data.levelDistribution}
                  dataKey="count"
                  nameKey="level"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                >
                  {data.levelDistribution.map((_, i) => (
                    <Cell key={i} fill={LEVEL_COLORS[i % LEVEL_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: RADIUS.sm }} />
                <Legend
                  formatter={(value) => <span style={{ color: COLORS.textSecondary, fontSize: 12 }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </Box>
        </Grid>
      </Grid>

      {/* ── Recent Learners ──────────────────── */}
      <Box
        sx={{
          backgroundColor: COLORS.bgCard,
          borderRadius: RADIUS.lg,
          boxShadow: SHADOWS.card,
          border: `1px solid rgba(255,255,255,0.6)`,
          padding: '24px',
        }}
      >
        <Typography sx={{ fontWeight: 600, fontSize: TYPOGRAPHY.sizes.h4, color: COLORS.textPrimary, mb: 2 }}>
          Recent learners
        </Typography>
        <Box className="flex flex-col gap-3">
          {data.recentLearners.map((u) => (
            <Box
              key={u.id}
              className="flex items-center justify-between"
              sx={{
                padding: '10px 12px',
                borderRadius: RADIUS.sm,
                backgroundColor: COLORS.bgPage,
              }}
            >
              <Box className="flex items-center gap-3">
                <Box
                  sx={{
                    width: 36, height: 36, borderRadius: RADIUS.full,
                    // REMOVED background behind avatar character
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: `1px solid ${COLORS.divider}`,
                  }}
                >
                  <Typography sx={{ fontSize: 14, fontWeight: 700, color: COLORS.primary }}>
                    {u.displayName.charAt(0)}
                  </Typography>
                </Box>
                <Box>
                  <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 600, color: COLORS.textPrimary }}>
                    {u.displayName}
                  </Typography>
                  <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, color: COLORS.textMuted }}>
                    {u.email}
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  backgroundColor: COLORS.primaryBg, color: COLORS.primary,
                  borderRadius: RADIUS.full, padding: '2px 10px',
                  fontSize: TYPOGRAPHY.sizes.xs, fontWeight: 600,
                }}
              >
                {u.level}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </AdminShell>
  );
};

export default Dashboard;
