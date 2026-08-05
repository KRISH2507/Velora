// API client for backend communication
const API_BASE = 'http://localhost:5000/api';

// Get auth token from localStorage
function getToken(): string | null {
  return localStorage.getItem('velora_token');
}

// Set auth token in localStorage
export function setToken(token: string): void {
  localStorage.setItem('velora_token', token);
}

// Clear auth token
export function clearToken(): void {
  localStorage.removeItem('velora_token');
  localStorage.removeItem('velora_user');
}

// Get current user from localStorage
export function getUser(): any | null {
  const userStr = localStorage.getItem('velora_user');
  return userStr ? JSON.parse(userStr) : null;
}

// Set current user in localStorage
export function setUser(user: any): void {
  localStorage.setItem('velora_user', JSON.stringify(user));
}

// Generic fetch wrapper with auth
async function apiFetch(endpoint: string, options: RequestInit = {}): Promise<any> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    // Include validation errors in the error message
    let errorMessage = error.message || `HTTP ${response.status}`;
    if (error.errors && error.errors.length > 0) {
      const validationErrors = error.errors.map((e: any) => 
        `${e.path?.join('.') || 'Field'}: ${e.message}`
      ).join(', ');
      errorMessage = `${errorMessage} - ${validationErrors}`;
    }
    throw new Error(errorMessage);
  }

  return response.json();
}

// Auth APIs
export const authAPI = {
  login: (email: string, password: string) =>
    apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
};

// Reservations APIs
export const reservationsAPI = {
  getAll: () => apiFetch('/reservations'),
  getById: (id: string) => apiFetch(`/reservations/${id}`),
  create: (data: any) =>
    apiFetch('/reservations', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiFetch(`/reservations/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiFetch(`/reservations/${id}`, {
      method: 'DELETE',
    }),
};

// Tables APIs
export const tablesAPI = {
  getAll: () => apiFetch('/tables'),
  getById: (id: string) => apiFetch(`/tables/${id}`),
  updateStatus: (id: string, status: string) =>
    apiFetch(`/tables/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
};

// Service APIs
export const serviceAPI = {
  getLive: () => apiFetch('/service/live'),
  updateTableStatus: (id: string, status: string) =>
    apiFetch(`/service/table/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  getTimeline: () => apiFetch('/service/timeline'),
};

// Staff APIs
export const staffAPI = {
  getAll: () => apiFetch('/staff/all'),
  getAllShifts: () => apiFetch('/staff'),
  getHours: (staffId: string) => apiFetch(`/staff/${staffId}/hours`),
  create: (data: any) =>
    apiFetch('/staff', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiFetch(`/staff/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiFetch(`/staff/${id}`, {
      method: 'DELETE',
    }),
  createShift: (data: any) =>
    apiFetch('/staff/shifts', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  toggleShift: (shiftId: string) =>
    apiFetch(`/staff/shifts/${shiftId}/toggle`, {
      method: 'POST',
    }),
  checkIn: (shiftId: string) =>
    apiFetch(`/staff/shifts/${shiftId}/check-in`, {
      method: 'POST',
    }),
};

// Menu APIs
export const menuAPI = {
  getAll: () => apiFetch('/menu'),
  getPublic: () => apiFetch('/menu/public'),
  updateAvailability: (id: string, isAvailable: boolean) =>
    apiFetch(`/menu/${id}/availability`, {
      method: 'PATCH',
      body: JSON.stringify({ isAvailable }),
    }),
};

// Owner APIs
export const ownerAPI = {
  getOverview: () => apiFetch('/owner/overview'),
  getSatisfaction: () => apiFetch('/owner/satisfaction'),
  getSatisfactionInsight: () => apiFetch('/owner/satisfaction/insight'),
  getAnalytics: (range?: string) =>
    apiFetch(`/owner/analytics${range ? `?range=${range}` : ''}`),
  getStaff: () => apiFetch('/owner/staff'),
  getManagers: () => apiFetch('/owner/managers'),
  getManagerInvites: () => apiFetch('/owner/manager-invites'),
  createManagerInvite: (email: string) =>
    apiFetch('/owner/manager-invites', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
  deleteManagerInvite: (id: string) =>
    apiFetch(`/owner/manager-invites/${id}`, {
      method: 'DELETE',
    }),
  deactivateManager: (id: string) =>
    apiFetch(`/owner/managers/${id}/deactivate`, {
      method: 'PATCH',
    }),
  updateProfile: (data: any) =>
    apiFetch('/auth/profile', {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  updatePassword: (currentPassword: string, newPassword: string) =>
    apiFetch('/auth/password', {
      method: 'PATCH',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),
};

// Alerts APIs
export const alertsAPI = {
  getOperational: () => apiFetch('/alerts'),
};
