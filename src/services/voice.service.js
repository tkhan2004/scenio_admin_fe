import api from './api.js';
import { MOCK_VOICES } from './mock.service.js';

const USE_MOCK = {
  getVoices:   true,  // TODO: implement GET /api/admin/voices
  toggleVoice: true,  // TODO: implement PATCH /api/admin/voices/:id/toggle
};

/** @returns {Promise<{voices}>} */
export const getVoices = () =>
  USE_MOCK.getVoices
    ? Promise.resolve(MOCK_VOICES)
    : api.get('/admin/voices');

export const toggleVoice = (id, isActive) =>
  USE_MOCK.toggleVoice
    ? Promise.resolve({ voice: { id, isActive } })
    : api.patch(`/admin/voices/${id}/toggle`, { isActive });
