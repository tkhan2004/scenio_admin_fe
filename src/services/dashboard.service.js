import api from './api.js';
import { MOCK_OVERVIEW } from './mock.service.js';

// ── USE_MOCK flags ─────────────────────────────────────────
// Set to false when the real backend endpoint is ready.
// The function signature stays IDENTICAL — pages need zero changes.
const USE_MOCK = {
  getOverview: true,   // TODO: implement GET /api/admin/overview
};

// ── Dashboard ──────────────────────────────────────────────

/**
 * Fetch admin overview data (KPIs, charts, recent activity).
 * Real endpoint: GET /api/admin/overview
 *
 * @returns {Promise<{summary, levelDistribution, recentLearners, sessionsByDay}>}
 */
export const getOverview = () =>
  USE_MOCK.getOverview
    ? Promise.resolve(MOCK_OVERVIEW)
    : api.get('/admin/overview');
