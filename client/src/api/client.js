export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://laventra.onrender.com/api/v1';
export const SOCKET_URL =
  import.meta.env.VITE_SOCKET_URL || 'https://laventra.onrender.com';

const TOKEN_KEY = 'laventra_access_token';
const REFRESH_KEY = 'laventra_refresh_token';

export function getAccessToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_KEY);
}

export function setTokens(accessToken, refreshToken) {
  if (accessToken) localStorage.setItem(TOKEN_KEY, accessToken);
  if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken);
}

export function clearTokens() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('laventra:auth-cleared'));
  }
}

async function refreshAccessToken() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  try {
    const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });

    if (!res.ok) {
      // Only log out if the refresh token itself is rejected (401/403), not on 5xx cold starts
      if (res.status === 401 || res.status === 403) {
        clearTokens();
      }
      return null;
    }

    const data = await res.json();
    const nextAccess =
      data?.accessToken ||
      data?.data?.accessToken ||
      data?.tokens?.accessToken ||
      data?.data?.tokens?.accessToken;
    const nextRefresh =
      data?.refreshToken ||
      data?.data?.refreshToken ||
      data?.tokens?.refreshToken ||
      data?.data?.tokens?.refreshToken;
    if (nextAccess) setTokens(nextAccess, nextRefresh || refreshToken);
    return nextAccess || null;
  } catch {
    return null;
  }
}

export async function apiRequest(path, options = {}) {
  const { auth = true, body, headers = {}, ...rest } = options;

  const reqHeaders = { ...headers };
  const isFormData = body instanceof FormData;
  if (!isFormData && !reqHeaders['Content-Type']) {
    reqHeaders['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = getAccessToken();
    if (token) {
      reqHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const config = {
    ...rest,
    headers: reqHeaders,
    body: isFormData ? body : body !== undefined ? JSON.stringify(body) : undefined,
  };

  let res = await fetch(`${API_BASE_URL}${path}`, config);

  if (res.status === 401 && auth) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${newToken}`,
      };
      res = await fetch(`${API_BASE_URL}${path}`, config);
    }
  }

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }

  if (!res.ok) {
    const err = new Error(data?.message || data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}
