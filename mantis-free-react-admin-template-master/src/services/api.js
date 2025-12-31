import { API_BASE_URL } from '../config';

// Get token from localStorage
const getToken = () => {
  return localStorage.getItem('token');
};

// API request helper
const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();
  const url = `${API_BASE_URL}${endpoint}`;

  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  const response = await fetch(url, config);
  
  if (!response.ok) {
    if (response.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || 'Request failed');
  }

  // Handle 204 No Content and other empty responses
  if (response.status === 204 || response.headers.get('content-length') === '0') {
    return null;
  }

  // Check if response has content
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  }

  return response.json();
};

// Auth API
export const authAPI = {
  login: async (userName, password) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ userName, password }),
    });
  },
};

// Users API
export const usersAPI = {
  getAll: async () => apiRequest('/users'),
  getById: async (id) => apiRequest(`/users/${id}`),
  create: async (data) => apiRequest('/users', { method: 'POST', body: JSON.stringify(data) }),
  update: async (id, data) => apiRequest(`/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: async (id) => apiRequest(`/users/${id}`, { method: 'DELETE' }),
};

// Land Owners API
export const landOwnersAPI = {
  getAll: async () => apiRequest('/landowners'),
  getById: async (id) => apiRequest(`/landowners/${id}`),
  create: async (data) => apiRequest('/landowners', { method: 'POST', body: JSON.stringify(data) }),
  update: async (id, data) => apiRequest(`/landowners/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: async (id) => apiRequest(`/landowners/${id}`, { method: 'DELETE' }),
};

// Forest Areas API
export const forestAreasAPI = {
  getAll: async () => apiRequest('/forestareas'),
  getById: async (id) => apiRequest(`/forestareas/${id}`),
  create: async (data) => apiRequest('/forestareas', { method: 'POST', body: JSON.stringify(data) }),
  update: async (id, data) => apiRequest(`/forestareas/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: async (id) => apiRequest(`/forestareas/${id}`, { method: 'DELETE' }),
};

