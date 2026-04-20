import api from './api.js';
import { MOCK_MISSIONS } from './mock.service.js';

const USE_MOCK = {
  getMissions:   true,   // TODO: implement GET /api/admin/missions
  createMission: true,   // TODO: implement POST /api/admin/missions
  updateMission: true,   // TODO: implement PATCH /api/admin/missions/:id
  toggleMission: true,   // TODO: implement PATCH /api/admin/missions/:id/toggle
};

/** @returns {Promise<{missions}>} */
export const getMissions = () =>
  USE_MOCK.getMissions
    ? Promise.resolve(MOCK_MISSIONS)
    : api.get('/admin/missions');

export const createMission = (payload) =>
  USE_MOCK.createMission
    ? Promise.resolve({ mission: { ...payload, id: `m_mock_${Date.now()}` } })
    : api.post('/admin/missions', payload);

export const updateMission = (id, payload) =>
  USE_MOCK.updateMission
    ? Promise.resolve({ mission: { id, ...payload } })
    : api.patch(`/admin/missions/${id}`, payload);

export const toggleMission = (id, isActive) =>
  USE_MOCK.toggleMission
    ? Promise.resolve({ mission: { id, isActive } })
    : api.patch(`/admin/missions/${id}/toggle`, { isActive });
