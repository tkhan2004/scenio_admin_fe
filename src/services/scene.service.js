import api from './api.js';
import { MOCK_SCENES, MOCK_SCENE_DETAIL } from './mock.service.js';

// ── USE_MOCK flags ─────────────────────────────────────────
const USE_MOCK = {
  getScenes:    true,   // TODO: implement GET /api/admin/scenes
  getSceneById: true,   // TODO: implement GET /api/admin/scenes/:id
  createScene:  true,   // TODO: implement POST /api/admin/scenes
  updateScene:  true,   // TODO: implement PATCH /api/admin/scenes/:id
  toggleScene:  true,   // TODO: implement PATCH /api/admin/scenes/:id/toggle
};

// ── Scene Services ─────────────────────────────────────────

/**
 * Fetch list of all scenes.
 * Real endpoint: GET /api/admin/scenes
 *
 * @returns {Promise<{summary, scenes}>}
 */
export const getScenes = () =>
  USE_MOCK.getScenes
    ? Promise.resolve(MOCK_SCENES)
    : api.get('/admin/scenes');

/**
 * Fetch a scene's full detail including vocabulary and voice preset.
 * Real endpoint: GET /api/admin/scenes/:id
 *
 * @param {string} id
 * @returns {Promise<{scene, vocabulary, voicePreset}>}
 */
export const getSceneById = (id) =>
  USE_MOCK.getSceneById
    ? Promise.resolve(MOCK_SCENE_DETAIL)
    : api.get(`/admin/scenes/${id}`);

/**
 * Create a new scene.
 * Real endpoint: POST /api/admin/scenes
 *
 * @param {object} payload
 * @returns {Promise<{scene}>}
 */
export const createScene = (payload) =>
  USE_MOCK.createScene
    ? Promise.resolve({ scene: { ...payload, id: `scene_mock_${Date.now()}`, isActive: true, sessionsCount: 0 } })
    : api.post('/admin/scenes', payload);

/**
 * Update an existing scene.
 * Real endpoint: PATCH /api/admin/scenes/:id
 *
 * @param {string} id
 * @param {object} payload
 * @returns {Promise<{scene}>}
 */
export const updateScene = (id, payload) =>
  USE_MOCK.updateScene
    ? Promise.resolve({ scene: { ...MOCK_SCENE_DETAIL.scene, ...payload, id } })
    : api.patch(`/admin/scenes/${id}`, payload);

/**
 * Toggle scene active/inactive.
 * Real endpoint: PATCH /api/admin/scenes/:id/toggle
 *
 * @param {string} id
 * @param {boolean} isActive
 */
export const toggleScene = (id, isActive) =>
  USE_MOCK.toggleScene
    ? Promise.resolve({ scene: { id, isActive } })
    : api.patch(`/admin/scenes/${id}/toggle`, { isActive });
