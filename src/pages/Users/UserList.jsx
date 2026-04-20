import { useState, useEffect, useCallback } from 'react';
import {
  Box, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TextField, InputAdornment,
  Button, Tooltip, Pagination, CircularProgress, Typography, Avatar,
} from '@mui/material';
import { Icon } from '@iconify/react';
import AdminShell from '../../components/layout/AdminShell.jsx';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusChip from '../../components/common/StatusChip.jsx';
import UserDetailDrawer from './UserDetailDrawer.jsx';
import { getUsers } from '../../services/user.service.js';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../../config/theme.js';

const LEVEL_COLORS = { A1: 'success', A2: 'primary', B1: 'warning', B2: 'error' };

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const fetchUsers = useCallback(async (page = 1, searchVal = '') => {
    setLoading(true);
    try {
      const data = await getUsers({ page, limit: 10, search: searchVal || undefined });
      setUsers(data.users ?? []);
      setPagination({ page, totalPages: data.pagination.totalPages, total: data.pagination.total });
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers(1, '');
  }, [fetchUsers]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => fetchUsers(1, search), 350);
    return () => clearTimeout(timer);
  }, [search, fetchUsers]);

  return (
    <AdminShell>
      <PageHeader
        title="Learners"
        subtitle={`${pagination.total} total learners registered`}
      />

      {/* ── Toolbar ─────────────────────────── */}
      <Box className="flex items-center gap-3 mb-4">
        <TextField
          size="small"
          placeholder="Search by name or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: 320 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Icon icon="mdi:magnify" width={18} color={COLORS.textMuted} />
              </InputAdornment>
            ),
          }}
        />
        <Button
          variant="outlined"
          startIcon={<Icon icon="mdi:filter-outline" width={16} />}
          sx={{ borderColor: COLORS.border, color: COLORS.textSecondary }}
        >
          Filter
        </Button>
      </Box>

      {/* ── Table ───────────────────────────── */}
      <Box
        sx={{
          backgroundColor: COLORS.bgCard,
          borderRadius: RADIUS.lg,
          boxShadow: SHADOWS.card,
          border: `1px solid rgba(255,255,255,0.6)`,
          overflow: 'hidden',
        }}
      >
        {loading ? (
          <Box className="flex justify-center items-center" sx={{ py: 8 }}>
            <CircularProgress sx={{ color: COLORS.primary }} />
          </Box>
        ) : users.length === 0 ? (
          <Box className="flex flex-col items-center" sx={{ py: 8 }}>
            <Icon icon="mdi:account-search-outline" width={64} color={COLORS.textMuted} />
            <Typography sx={{ mt: 2, fontWeight: 600, color: COLORS.textPrimary }}>No learners found</Typography>
            <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textSecondary }}>
              Try adjusting your search filter
            </Typography>
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {['Learner', 'Level', 'Goal', 'XP', 'Streak', 'Sessions', 'Last active', 'Status', ''].map((col) => (
                    <TableCell key={col}>{col}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>
                      <Box className="flex items-center gap-3">
                        <Avatar
                          src={u.avatarUrl}
                          sx={{ width: 34, height: 34, bgcolor: COLORS.primaryBg, color: COLORS.primary, fontSize: 13, fontWeight: 600 }}
                        >
                          {u.displayName?.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 600, color: COLORS.textPrimary }}>
                            {u.displayName}
                          </Typography>
                          <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, color: COLORS.textMuted }}>
                            {u.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <StatusChip status={LEVEL_COLORS[u.level] ?? 'default'} label={u.level} />
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textSecondary }}>
                        {u.learningGoal?.replace('_', ' ')}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box className="flex items-center gap-1">
                        <Icon icon="mdi:star-circle" width={14} color={COLORS.accent} />
                        <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 600, color: COLORS.accent }}>
                          {u.totalXp}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box className="flex items-center gap-1">
                        <Icon icon="mdi:fire" width={14} color={u.streakDays > 0 ? COLORS.warning : COLORS.textMuted} />
                        <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textPrimary }}>
                          {u.streakDays}d
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textPrimary }}>
                        {u.sessionsCount}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, color: COLORS.textMuted }}>
                        {u.lastActiveDate ? new Date(u.lastActiveDate).toLocaleDateString() : '—'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <StatusChip status={u.needsLevelTest ? 'pending' : 'active'} label={u.needsLevelTest ? 'Needs test' : 'Active'} />
                    </TableCell>
                    <TableCell>
                      <Tooltip title="View detail">
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => setSelectedUserId(u.id)}
                          sx={{ minWidth: 0, px: 1, borderColor: COLORS.border, color: COLORS.textSecondary }}
                        >
                          <Icon icon="mdi:eye-outline" width={16} />
                        </Button>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* ── Pagination ──────────────────── */}
        {!loading && users.length > 0 && (
          <Box className="flex justify-between items-center px-4 py-3" sx={{ borderTop: `1px solid ${COLORS.divider}` }}>
            <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textMuted }}>
              Page {pagination.page} of {pagination.totalPages} · {pagination.total} total
            </Typography>
            <Pagination
              count={pagination.totalPages}
              page={pagination.page}
              onChange={(_, p) => fetchUsers(p, search)}
              shape="rounded"
              size="small"
              sx={{
                '& .MuiPaginationItem-root': { borderRadius: RADIUS.sm },
                '& .Mui-selected': { backgroundColor: COLORS.primary, color: '#fff' },
              }}
            />
          </Box>
        )}
      </Box>

      {/* Learner detail slide-in */}
      <UserDetailDrawer
        userId={selectedUserId}
        onClose={() => setSelectedUserId(null)}
      />
    </AdminShell>
  );
};

export default UserList;
