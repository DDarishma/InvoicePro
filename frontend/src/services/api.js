import axios from 'axios';

/**
 * Base Axios Instance Configuration
 * Serves as the foundation for all API service methods
 * Uses environment variable or defaults to localhost
 */
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

/**
 * Response Interceptor
 * Handles all API responses and errors consistently
 * Logs errors for debugging purposes
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Comprehensive error logging for debugging
    console.error('API Error:', {
      status: error.response?.status,
      message: error.response?.data?.message || error.message,
      data: error.response?.data,
    });
    
    // Return rejected promise to allow proper error handling in components
    return Promise.reject(error);
  }
);

// ============================================
// Client API Endpoints
// ============================================
export const clientAPI = {
  getAll: () => apiClient.get('/clients'),
  getById: (id) => apiClient.get(`/clients/${id}`),
  getByEmail: (email) => apiClient.get(`/clients/email/${email}`),
  search: (company) => apiClient.get('/clients/search', { params: { company } }),
  create: (client) => apiClient.post('/clients', client),
  update: (id, client) => apiClient.put(`/clients/${id}`, client),
  delete: (id) => apiClient.delete(`/clients/${id}`),
};

// ============================================
// Invoice API Endpoints
// ============================================
export const invoiceAPI = {
  getAll: () => apiClient.get('/invoices'),
  getById: (id) => apiClient.get(`/invoices/${id}`),
  getByClientId: (clientId) => apiClient.get(`/invoices/client/${clientId}`),
  getByStatus: (status) => apiClient.get(`/invoices/status/${status}`),
  getUnpaid: () => apiClient.get('/invoices/unpaid'),
  getPaid: () => apiClient.get('/invoices/paid'),
  getOverdue: () => apiClient.get('/invoices/overdue'),
  create: (invoice) => apiClient.post('/invoices', invoice),
  update: (id, invoice) => apiClient.put(`/invoices/${id}`, invoice),
  markAsPaid: (id) => apiClient.put(`/invoices/${id}/pay`),
  delete: (id) => apiClient.delete(`/invoices/${id}`),
};

// ============================================
// Invoice Item API Endpoints
// ============================================
export const invoiceItemAPI = {
  getAll: () => apiClient.get('/items'),
  getById: (id) => apiClient.get(`/items/${id}`),
  getByInvoice: (invoiceId) => apiClient.get(`/items/invoice/${invoiceId}`),
  create: (item) => apiClient.post('/items', item),
  update: (id, item) => apiClient.put(`/items/${id}`, item),
  delete: (id) => apiClient.delete(`/items/${id}`),
  addToInvoice: (invoiceId, item) => apiClient.post(`/invoices/${invoiceId}/items`, item),
  removeFromInvoice: (invoiceId, itemId) => apiClient.delete(`/invoices/${invoiceId}/items/${itemId}`),
};

// ============================================
// Reminder API Endpoints
// ============================================
export const reminderAPI = {
  getAll: () => apiClient.get('/reminders'),
  getById: (id) => apiClient.get(`/reminders/${id}`),
  getByInvoice: (invoiceId) => apiClient.get(`/reminders/invoice/${invoiceId}`),
  getByStatus: (status) => apiClient.get(`/reminders/status/${status}`),
  getPending: () => apiClient.get('/reminders/pending-to-send'),
  getPendingByInvoice: (invoiceId) => apiClient.get(`/reminders/pending/invoice/${invoiceId}`),
  create: (reminder) => apiClient.post('/reminders', reminder),
  update: (id, reminder) => apiClient.put(`/reminders/${id}`, reminder),
  markAsSent: (id) => apiClient.put(`/reminders/${id}/send`),
  delete: (id) => apiClient.delete(`/reminders/${id}`),
};

export default apiClient;
