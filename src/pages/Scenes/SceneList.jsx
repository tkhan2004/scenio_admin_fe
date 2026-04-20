import { useEffect, useState } from 'react';
import {
  Box, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Button, CircularProgress, Typography, Switch, Tooltip,
} from '@mui/material';
import { Icon } from '@iconify/react';
import AdminShell from '../../components/layout/AdminShell.jsx';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusChip from '../../components/common/StatusChip.jsx';
import SceneFormDrawer from './SceneFormDrawer.jsx';
import { getScenes, toggleScene } from '../../services/scene.service.js';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../../config/theme.js';

const SceneList = () => {
  const [data, setData]         = useState(null);
  const [loading, setLoading]   = useState(true);
  const [formScene, setFormScene] = useState(null); // null | 'create' | id

  const fetchScenes = () => {
    setLoading(true);
    getScenes().then(setData).finally(() => setLoading(false));
  };

  useEffect(() => { fetchScenes(); }, []);

  const handleToggle = async (scene) => {
    await toggleScene(scene.id, !scene.isActive);
    // Optimistic update
    setData((prev) => ({
      ...prev,
      scenes: prev.scenes.map((s) => s.id === scene.id ? { ...s, isActive: !s.isActive } : s),
    }));
  };

  return (
    <AdminShell>
      <PageHeader
        title="Scenes"
        subtitle={data ? `${data.summary.totalScenes} total · ${data.summary.activeScenes} active` : 'Loading…'}
        action={
          <Button
            variant="contained"
            startIcon={<Icon icon="mdi:plus" width={18} />}
            onClick={() => setFormScene('create')}
            sx={{ backgroundColor: COLORS.primary }}
          >
            New Scene
          </Button>
        }
      />

      <Box sx={{ backgroundColor: COLORS.bgCard, borderRadius: RADIUS.lg, boxShadow: SHADOWS.card, border: `1px solid rgba(255,255,255,0.6)`, overflow: 'hidden' }}>
        {loading ? (
          <Box className="flex justify-center items-center" sx={{ py: 8 }}>
            <CircularProgress sx={{ color: COLORS.primary }} />
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {['Title', 'Category', 'Difficulty', 'Duration', 'Character', 'Sessions', 'Active', ''].map((col) => (
                    <TableCell key={col}>{col}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {data?.scenes.map((scene) => (
                  <TableRow key={scene.id}>
                    <TableCell>
                      <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 600, color: COLORS.textPrimary }}>
                        {scene.title}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textSecondary }}>{scene.category}</Typography>
                    </TableCell>
                    <TableCell>
                      <StatusChip status="default" label={scene.difficulty} />
                    </TableCell>
                    <TableCell>
                      <Box className="flex items-center gap-1">
                        <Icon icon="mdi:clock-outline" width={14} color={COLORS.textMuted} />
                        <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textSecondary }}>{scene.estimatedMinutes}m</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textSecondary }}>
                        {scene.characterName}
                        <Typography component="span" sx={{ fontSize: TYPOGRAPHY.sizes.xs, color: COLORS.textMuted, ml: 0.5 }}>
                          · {scene.characterRole}
                        </Typography>
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 600, color: COLORS.textPrimary }}>{scene.sessionsCount}</Typography>
                    </TableCell>
                    <TableCell>
                      <Tooltip title={scene.isActive ? 'Deactivate' : 'Activate'}>
                        <Switch
                          size="small"
                          checked={scene.isActive}
                          onChange={() => handleToggle(scene)}
                          sx={{ '& .MuiSwitch-thumb': { backgroundColor: scene.isActive ? COLORS.primary : COLORS.textMuted } }}
                        />
                      </Tooltip>
                    </TableCell>
                    <TableCell>
                      <Button size="small" variant="outlined" onClick={() => setFormScene(scene.id)}
                        sx={{ minWidth: 0, px: 1, borderColor: COLORS.border, color: COLORS.textSecondary }}>
                        <Icon icon="mdi:pencil-outline" width={16} />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>

      <SceneFormDrawer
        sceneId={formScene}
        onClose={() => setFormScene(null)}
        onSaved={fetchScenes}
      />
    </AdminShell>
  );
};

export default SceneList;
