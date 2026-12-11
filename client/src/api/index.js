import { apiRequest } from './client';

export const healthApi = {
  check: () => apiRequest('/health', { auth: false }),
};

export const authApi = {
  sendOtp: (phone, dialCode = '+91') =>
    apiRequest('/auth/send-otp', {
      method: 'POST',
      auth: false,
      body: { dialCode, phone },
    }),
  verifyOtp: (phone, otp, dialCode = '+91') =>
    apiRequest('/auth/verify-otp', {
      method: 'POST',
      auth: false,
      body: { dialCode, phone, otp },
    }),
  refresh: (refreshToken) =>
    apiRequest('/auth/refresh', {
      method: 'POST',
      auth: false,
      body: { refreshToken },
    }),
  logout: () => apiRequest('/auth/logout', { method: 'POST' }),
  me: () => apiRequest('/auth/me'),
};

export const profilesApi = {
  getMe: () => apiRequest('/profiles/me'),
  updateMe: (payload) =>
    apiRequest('/profiles/me', { method: 'PUT', body: payload }),
  uploadPhoto: (file) => {
    const formData = new FormData();
    formData.append('photo', file);
    return apiRequest('/profiles/me/photos', {
      method: 'POST',
      body: formData,
    });
  },
  verifyMe: () => apiRequest('/profiles/me/verify', { method: 'POST' }),
  updateSettings: (settings) =>
    apiRequest('/profiles/me/settings', { method: 'PATCH', body: settings }),
  deleteMe: () => apiRequest('/profiles/me', { method: 'DELETE' }),
};

export const matchesApi = {
  discover: () => apiRequest('/matches/discover'),
  search: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
    });
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return apiRequest(`/matches/search${suffix}`);
  },
  getShortlist: () => apiRequest('/matches/shortlist'),
  toggleShortlist: (id) =>
    apiRequest(`/matches/shortlist/${id}`, { method: 'POST' }),
  skip: (id) => apiRequest(`/matches/skip/${id}`, { method: 'POST' }),
  resetSkips: () => apiRequest('/matches/skip', { method: 'DELETE' }),
  block: (id) => apiRequest(`/matches/block/${id}`, { method: 'POST' }),
  report: (id, reason) =>
    apiRequest(`/matches/report/${id}`, { method: 'POST', body: { reason } }),
  getById: (id) => apiRequest(`/matches/${id}`),
};

export const interestsApi = {
  list: () => apiRequest('/interests'),
  send: (targetProfileId, note = '') =>
    apiRequest('/interests', {
      method: 'POST',
      body: { targetProfileId, note },
    }),
  respond: (id, action) =>
    apiRequest(`/interests/${id}`, {
      method: 'PATCH',
      body: { action },
    }),
};

export const chatsApi = {
  list: () => apiRequest('/chats'),
  markRead: (profileId) =>
    apiRequest(`/chats/${profileId}/read`, { method: 'PATCH' }),
  sendMessage: (profileId, text) =>
    apiRequest(`/chats/${profileId}/messages`, {
      method: 'POST',
      body: { text },
    }),
};

export const subscriptionsApi = {
  getPlans: () => apiRequest('/subscriptions/plans', { auth: false }),
  createPaymentIntent: (tier) =>
    apiRequest('/subscriptions/create-payment-intent', {
      method: 'POST',
      body: { tier },
    }),
  confirmPayment: (paymentIntentId) =>
    apiRequest('/subscriptions/confirm-payment', {
      method: 'POST',
      body: { paymentIntentId },
    }),
  history: () => apiRequest('/subscriptions/history'),
  selectPlan: (tier) =>
    apiRequest('/subscriptions/select', {
      method: 'POST',
      body: { tier },
    }),
};

export const notificationsApi = {
  list: () => apiRequest('/notifications'),
  readAll: () => apiRequest('/notifications/read-all', { method: 'PATCH' }),
  readOne: (id) => apiRequest(`/notifications/${id}/read`, { method: 'PATCH' }),
  clearAll: () => apiRequest('/notifications', { method: 'DELETE' }),
};
