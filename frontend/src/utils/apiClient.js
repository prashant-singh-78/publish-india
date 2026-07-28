const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

/**
 * A wrapper around the native fetch API to handle common tasks like
 * setting headers, authentication tokens, and error handling.
 */
export const apiClient = async (endpoint, options = {}) => {
  const { method = 'GET', body, headers = {}, requireAuth = true, ...customConfig } = options;

  const config = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    ...customConfig,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  // Handle Authentication Token
  if (requireAuth) {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, config);
    const data = await response.json().catch(() => null);

    if (response.ok) {
      return data;
    }

    // Handle standard errors (e.g., 401 Unauthorized)
    if (response.status === 401) {
      // Logic for token refresh or redirect to login could go here
      console.warn('Unauthorized access, redirecting to login...');
      // window.location.href = '/login';
    }

    const error = new Error(data?.detail || response.statusText);
    error.response = response;
    error.data = data;
    throw error;
  } catch (error) {
    // Network or other errors
    console.error('API Client Error:', error.message);
    throw error;
  }
};

// Convenience methods
export const get = (endpoint, options) => apiClient(endpoint, { ...options, method: 'GET' });
export const post = (endpoint, body, options) => apiClient(endpoint, { ...options, method: 'POST', body });
export const put = (endpoint, body, options) => apiClient(endpoint, { ...options, method: 'PUT', body });
export const del = (endpoint, options) => apiClient(endpoint, { ...options, method: 'DELETE' });

export default apiClient;
