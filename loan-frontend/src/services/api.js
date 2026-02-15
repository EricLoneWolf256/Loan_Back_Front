const API_BASE = process.env.REACT_APP_API_BASE || 'http://127.0.0.1:8000/api/v1';

async function request(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const token = localStorage.getItem('token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    let errorMessage = 'Something went wrong';
    if (data.detail) {
      if (Array.isArray(data.detail)) {
        // Handle Pydantic validation errors (array of objects)
        errorMessage = data.detail.map(err => err.msg || JSON.stringify(err)).join(', ');
      } else if (typeof data.detail === 'object') {
        errorMessage = JSON.stringify(data.detail);
      } else {
        errorMessage = data.detail;
      }
    }
    throw new Error(errorMessage);
  }

  return data;
}

export const api = {
  login: (credentials) => request('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(credentials),
  }),
  register: (userData) => request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  getMe: () => request('/auth/me'),
  getLoans: () => request('/loans'),
  getLoansByUser: (userId) => request(`/loans/user/${userId}`),
  applyLoan: (loanData) => request('/loans', {
    method: 'POST',
    body: JSON.stringify(loanData),
  }),
  getLoanDetails: (id) => request(`/loans/${id}`),
  updateLoanStatus: (id, status) => request(`/loans/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  }),
};

export default api;
