import apiClient from './api';

/**
 * Reminder Service
 * Handles all reminder-related API operations with error handling
 * Methods: getAll, getById, create, update, delete, markAsSent, and filtering
 */
const reminderService = {
  /**
   * Get all reminders
   * @returns {Promise} Array of reminder objects
   */
  getAll: async () => {
    try {
      const response = await apiClient.get('/reminders');
      return response.data;
    } catch (error) {
      console.error('Error fetching reminders:', error);
      throw error;
    }
  },

  /**
   * Get reminder by ID
   * @param {number} id - Reminder ID
   * @returns {Promise} Reminder object
   */
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/reminders/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching reminder with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Get reminders by invoice ID
   * @param {number} invoiceId - Invoice ID
   * @returns {Promise} Array of reminders for the invoice
   */
  getByInvoice: async (invoiceId) => {
    try {
      const response = await apiClient.get(`/reminders/invoice/${invoiceId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching reminders for invoice ${invoiceId}:`, error);
      throw error;
    }
  },

  /**
   * Get reminders by status
   * @param {string} status - Reminder status (PENDING, SENT, ACKNOWLEDGED, CANCELLED)
   * @returns {Promise} Array of reminders with specified status
   */
  getByStatus: async (status) => {
    try {
      const response = await apiClient.get(`/reminders/status/${status}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching reminders with status ${status}:`, error);
      throw error;
    }
  },

  /**
   * Get all pending reminders to send
   * @returns {Promise} Array of pending reminders
   */
  getPending: async () => {
    try {
      const response = await apiClient.get('/reminders/pending-to-send');
      return response.data;
    } catch (error) {
      console.error('Error fetching pending reminders:', error);
      throw error;
    }
  },

  /**
   * Get pending reminders for a specific invoice
   * @param {number} invoiceId - Invoice ID
   * @returns {Promise} Array of pending reminders for the invoice
   */
  getPendingByInvoice: async (invoiceId) => {
    try {
      const response = await apiClient.get(`/reminders/pending/invoice/${invoiceId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching pending reminders for invoice ${invoiceId}:`, error);
      throw error;
    }
  },

  /**
   * Create a new reminder
   * @param {Object} reminderData - Reminder object (invoiceId, reminderDate, message, status)
   * @returns {Promise} Created reminder with ID
   */
  create: async (reminderData) => {
    try {
      const response = await apiClient.post('/reminders', reminderData);
      return response.data;
    } catch (error) {
      console.error('Error creating reminder:', error);
      throw error;
    }
  },

  /**
   * Update an existing reminder
   * @param {number} id - Reminder ID
   * @param {Object} reminderData - Updated reminder data
   * @returns {Promise} Updated reminder object
   */
  update: async (id, reminderData) => {
    try {
      const response = await apiClient.put(`/reminders/${id}`, reminderData);
      return response.data;
    } catch (error) {
      console.error(`Error updating reminder with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Mark reminder as sent
   * @param {number} id - Reminder ID
   * @returns {Promise} Updated reminder object
   */
  markAsSent: async (id) => {
    try {
      const response = await apiClient.put(`/reminders/${id}/send`);
      return response.data;
    } catch (error) {
      console.error(`Error marking reminder ${id} as sent:`, error);
      throw error;
    }
  },

  /**
   * Delete a reminder
   * @param {number} id - Reminder ID
   * @returns {Promise} Success response
   */
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/reminders/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting reminder with ID ${id}:`, error);
      throw error;
    }
  },
};

export default reminderService;
