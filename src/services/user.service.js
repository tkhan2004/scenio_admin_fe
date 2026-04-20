import api from './api.js';
import { MOCK_USER_DETAIL, MOCK_USER_SESSIONS } from './mock.service.js';

// ── USE_MOCK flags ─────────────────────────────────────────
const USE_MOCK = {
  getUserById:      true,   // TODO: implement GET /api/admin/users/:id
  getUserSessions:  true,   // TODO: implement GET /api/admin/users/:id/sessions
};

// ── User Services ──────────────────────────────────────────

/**
 * Fetch paginated list of learners.
 * Real backend endpoint ─ already implemented.
 * @param {{ search?: string, page?: number, limit?: number }} params
 */
export const getUsers = (params = {}) =>
  api.get('/admin/users', { params });

/**
 * Fetch a single learner's profile + summary.
 * Real endpoint: GET /api/admin/users/:id
 *
 * @param {string} id
 * @returns {Promise<{user, summary}>}
 */
export const getUserById = (id) =>
  USE_MOCK.getUserById
    ? Promise.resolve(MOCK_USER_DETAIL)
    : api.get(`/admin/users/${id}`);

/**
 * Fetch a learner's session history.
 * Real endpoint: GET /api/admin/users/:id/sessions
 *
 * @param {string} id
 * @returns {Promise<{sessions, total}>}
 */
export const getUserSessions = (id) =>
  USE_MOCK.getUserSessions
    ? Promise.resolve(MOCK_USER_SESSIONS)
    : api.get(`/admin/users/${id}/sessions`);
