import { useState, useEffect } from 'react';
import {
  Drawer, Box, Typography, TextField, Button,
  Divider, IconButton, CircularProgress, Switch, FormControlLabel,
  Select, MenuItem, InputLabel, FormControl,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { getSceneById, createScene, updateScene } from '../../services/scene.service.js';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../../config/theme.js';

const CATEGORIES = ['TRAVEL', 'DAILY', 'WORK', 'HEALTH', 'EDUCATION', 'SOCIAL'];
const DIFFICULTIES = ['A1', 'A2', 'B1', 'B2', 'C1'];

const FieldLabel = ({ children }) => (
  <Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, fontWeight: 500, color: COLORS.textPrimary, mb: 0.5 }}>
    {children}
  </Typography>
);

/**
 * SceneFormDrawer — Create or Edit a scene
 *
 * @param {'create'|string|null} sceneId  — null = closed, 'create' = new, else = edit mode
 * @param {Function} onClose
 * @param {Function} onSaved  — called after successful save
 */
const SceneFormDrawer = ({ sceneId, onClose, onSaved }) => {
  const isEdit = sceneId && sceneId !== 'create';
  const isOpen = !!sceneId;

  const DEFAULT_FORM = { title: '', category: 'TRAVEL', difficulty: 'A2', description: '', missionText: '', estimatedMinutes: 7, characterName: '', characterRole: '', systemPrompt: '', isActive: true };
  const [form, setForm] = useState(DEFAULT_FORM);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Load existing scene in edit mode
  useEffect(() => {
    if (!isOpen) { setForm(DEFAULT_FORM); return; }
    if (!isEdit) return;
    setLoading(true);
    getSceneById(sceneId)
      .then((d) => setForm({ ...DEFAULT_FORM, ...d.scene }))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneId]);

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      if (isEdit) {
        await updateScene(sceneId, form);
      } else {
        await createScene(form);
      }
      onSaved?.();
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 480 },
          backgroundColor: '#FFFFFF',
          boxShadow: SHADOWS.modal
        }
      }}
    >
      {/* Header */}
      <Box sx={{ p: '20px 24px', borderBottom: `1px solid ${COLORS.divider}`, display: 'flex', alignItems: 'center', gap: 2 }}>
        <IconButton onClick={onClose} size="small" sx={{ color: COLORS.textMuted }}>
          <Icon icon="mdi:close" width={20} />
        </IconButton>
        <Typography sx={{ fontWeight: 700, fontSize: TYPOGRAPHY.sizes.h4, color: COLORS.textPrimary }}>
          {isEdit ? 'Edit Scene' : 'New Scene'}
        </Typography>
      </Box>

      {loading ? (
        <Box className="flex justify-center items-center" sx={{ height: '60vh' }}>
          <CircularProgress sx={{ color: COLORS.primary }} />
        </Box>
      ) : (
        <Box sx={{ overflowY: 'auto', height: 'calc(100vh - 128px)', p: '24px' }}>
          {/* General */}
          <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, fontWeight: 700, color: COLORS.textMuted, letterSpacing: '0.08em', textTransform: 'uppercase', mb: 2 }}>
            General Info
          </Typography>

          <Box className="flex flex-col gap-4">
            <Box>
              <FieldLabel>Title *</FieldLabel>
              <TextField fullWidth size="small" value={form.title} onChange={handleChange('title')} placeholder="e.g. Airport Check-in" />
            </Box>

            <Box className="grid grid-cols-2 gap-3">
              <Box>
                <FieldLabel>Category</FieldLabel>
                <FormControl fullWidth size="small">
                  <Select value={form.category} onChange={handleChange('category')}>
                    {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                  </Select>
                </FormControl>
              </Box>
              <Box>
                <FieldLabel>Difficulty</FieldLabel>
                <FormControl fullWidth size="small">
                  <Select value={form.difficulty} onChange={handleChange('difficulty')}>
                    {DIFFICULTIES.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
                  </Select>
                </FormControl>
              </Box>
            </Box>

            <Box>
              <FieldLabel>Description</FieldLabel>
              <TextField fullWidth size="small" multiline rows={2} value={form.description} onChange={handleChange('description')} placeholder="Brief description for learners" />
            </Box>

            <Box>
              <FieldLabel>Mission Text</FieldLabel>
              <TextField fullWidth size="small" value={form.missionText} onChange={handleChange('missionText')} placeholder="What the learner needs to accomplish" />
            </Box>

            <Box>
              <FieldLabel>Estimated Duration (minutes)</FieldLabel>
              <TextField fullWidth size="small" type="number" value={form.estimatedMinutes} onChange={handleChange('estimatedMinutes')} inputProps={{ min: 1, max: 60 }} />
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Character */}
          <Typography sx={{ fontSize: TYPOGRAPHY.sizes.xs, fontWeight: 700, color: COLORS.textMuted, letterSpacing: '0.08em', textTransform: 'uppercase', mb: 2 }}>
            AI Character
          </Typography>
          <Box className="flex flex-col gap-4">
            <Box className="grid grid-cols-2 gap-3">
              <Box>
                <FieldLabel>Character Name</FieldLabel>
                <TextField fullWidth size="small" value={form.characterName} onChange={handleChange('characterName')} placeholder="e.g. David" />
              </Box>
              <Box>
                <FieldLabel>Character Role</FieldLabel>
                <TextField fullWidth size="small" value={form.characterRole} onChange={handleChange('characterRole')} placeholder="e.g. Check-in Staff" />
              </Box>
            </Box>

            <Box>
              <FieldLabel>System Prompt</FieldLabel>
              <TextField fullWidth size="small" multiline rows={4} value={form.systemPrompt} onChange={handleChange('systemPrompt')} placeholder="Instructions for the AI character..." />
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Status */}
          <FormControlLabel
            control={<Switch checked={form.isActive} onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))} sx={{ '& .MuiSwitch-thumb': { backgroundColor: form.isActive ? COLORS.primary : COLORS.textMuted } }} />}
            label={<Typography sx={{ fontSize: TYPOGRAPHY.sizes.sm, color: COLORS.textPrimary }}>Scene is Active</Typography>}
          />
        </Box>
      )}

      {/* Footer */}
      <Box sx={{ p: '16px 24px', borderTop: `1px solid ${COLORS.divider}`, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
        <Button variant="outlined" onClick={onClose} sx={{ borderColor: COLORS.border, color: COLORS.textSecondary }}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSave} disabled={saving || !form.title}
          sx={{ backgroundColor: COLORS.primary, minWidth: 120 }}>
          {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Scene'}
        </Button>
      </Box>
    </Drawer>
  );
};

export default SceneFormDrawer;
