import api from './api.js';
import { MOCK_BADGES } from './mock.service.js';

const USE_MOCK = {
  getBadges:   true,  // TODO: implement GET /api/admin/badges
  toggleBadge: true,  // TODO: implement PATCH /api/admin/badges/:id/toggle
};

/** @returns {Promise<{badges}>} */
export const getBadges = () =>
  USE_MOCK.getBadges
    ? Promise.resolve(MOCK_BADGES)
    : api.get('/admin/badges');

export const toggleBadge = (id, isActive) =>
  USE_MOCK.toggleBadge
    ? Promise.resolve({ badge: { id, isActive } })
    : api.patch(`/admin/badges/${id}/toggle`, { isActive });
