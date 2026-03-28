import apiClient from './api';

/**
 * Invoice Service
 * Handles all invoice-related API operations with error handling
 * Methods: getAll, getById, create, update, delete, markAsPaid, and filtering
 */
const invoiceService = {
  /**
   * Get all invoices
   * @returns {Promise} Array of invoice objects
   */
  getAll: async () => {
    try {
      const response = await apiClient.get('/invoices');
      return response.data;
    } catch (error) {
      console.error('Error fetching invoices:', error);
      throw error;
    }
  },

  /**
   * Get invoice by ID
   * @param {number} id - Invoice ID
   * @returns {Promise} Invoice object with details
   */
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/invoices/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching invoice with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Get invoices by client ID
   * @param {number} clientId - Client ID
   * @returns {Promise} Array of invoices for the client
   */
  getByClientId: async (clientId) => {
    try {
      const response = await apiClient.get(`/invoices/client/${clientId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching invoices for client ${clientId}:`, error);
      throw error;
    }
  },

  /**
   * Get invoices by status
   * @param {string} status - Invoice status (Pending, Paid, Overdue)
   * @returns {Promise} Array of invoices with the specified status
   */
  getByStatus: async (status) => {
    try {
      const response = await apiClient.get(`/invoices/status/${status}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching invoices with status ${status}:`, error);
      throw error;
    }
  },

  /**
   * Get all unpaid invoices
   * @returns {Promise} Array of unpaid invoices
   */
  getUnpaid: async () => {
    try {
      const response = await apiClient.get('/invoices/unpaid');
      return response.data;
    } catch (error) {
      console.error('Error fetching unpaid invoices:', error);
      throw error;
    }
  },

  /**
   * Get all paid invoices
   * @returns {Promise} Array of paid invoices
   */
  getPaid: async () => {
    try {
      const response = await apiClient.get('/invoices/paid');
      return response.data;
    } catch (error) {
      console.error('Error fetching paid invoices:', error);
      throw error;
    }
  },

  /**
   * Get all overdue invoices
   * @returns {Promise} Array of overdue invoices
   */
  getOverdue: async () => {
    try {
      const response = await apiClient.get('/invoices/overdue');
      return response.data;
    } catch (error) {
      console.error('Error fetching overdue invoices:', error);
      throw error;
    }
  },

  /**
   * Create a new invoice
   * @param {Object} invoiceData - Invoice object (number, clientId, dates, amount, etc.)
   * @returns {Promise} Created invoice with ID
   */
  create: async (invoiceData) => {
    try {
      const response = await apiClient.post('/invoices', invoiceData);
      return response.data;
    } catch (error) {
      console.error('Error creating invoice:', error);
      throw error;
    }
  },

  /**
   * Update an existing invoice
   * @param {number} id - Invoice ID
   * @param {Object} invoiceData - Updated invoice data
   * @returns {Promise} Updated invoice object
   */
  update: async (id, invoiceData) => {
    try {
      const response = await apiClient.put(`/invoices/${id}`, invoiceData);
      return response.data;
    } catch (error) {
      console.error(`Error updating invoice with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Mark invoice as paid
   * @param {number} id - Invoice ID
   * @returns {Promise} Updated invoice object
   */
  markAsPaid: async (id) => {
    try {
      const response = await apiClient.put(`/invoices/${id}/pay`);
      return response.data;
    } catch (error) {
      console.error(`Error marking invoice ${id} as paid:`, error);
      throw error;
    }
  },

  /**
   * Delete an invoice
   * @param {number} id - Invoice ID
   * @returns {Promise} Success response
   */
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/invoices/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting invoice with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Add item to invoice
   * @param {number} invoiceId - Invoice ID
   * @param {Object} itemData - Invoice item data
   * @returns {Promise} Updated invoice with new item
   */
  addItem: async (invoiceId, itemData) => {
    try {
      const response = await apiClient.post(`/invoices/${invoiceId}/items`, itemData);
      return response.data;
    } catch (error) {
      console.error(`Error adding item to invoice ${invoiceId}:`, error);
      throw error;
    }
  },

  /**
   * Remove item from invoice
   * @param {number} invoiceId - Invoice ID
   * @param {number} itemId - Invoice item ID
   * @returns {Promise} Updated invoice without the item
   */
  removeItem: async (invoiceId, itemId) => {
    try {
      const response = await apiClient.delete(`/invoices/${invoiceId}/items/${itemId}`);
      return response.data;
    } catch (error) {
      console.error(`Error removing item ${itemId} from invoice ${invoiceId}:`, error);
      throw error;
    }
  },
};

export default invoiceService;
