import api from './api.js';

// ── Auth Services ──────────────────────────────────────────

/**
 * Login with email + password.
 * Returns { accessToken, user } on success.
 */
export const login = (email, password) =>
  api.post('/auth/login', { email, password });

/**
 * Verify the current token and return user info.
 */
export const verifyToken = () =>
  api.get('/auth/verify-token');
