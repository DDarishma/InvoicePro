import apiClient from './api';

/**
 * Client Service
 * Handles all client-related API operations with error handling
 * Methods: getAll, getById, create, update, delete, search
 */
const clientService = {
  /**
   * Get all clients
   * @returns {Promise} Array of client objects
   */
  getAll: async () => {
    try {
      const response = await apiClient.get('/clients');
      return response.data;
    } catch (error) {
      console.error('Error fetching clients:', error);
      throw error;
    }
  },

  /**
   * Get client by ID
   * @param {number} id - Client ID
   * @returns {Promise} Client object
   */
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/clients/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching client with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Get client by email
   * @param {string} email - Client email address
   * @returns {Promise} Client object
   */
  getByEmail: async (email) => {
    try {
      const response = await apiClient.get(`/clients/email/${email}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching client with email ${email}:`, error);
      throw error;
    }
  },

  /**
   * Search clients by company name
   * @param {string} company - Company name to search for
   * @returns {Promise} Array of matching clients
   */
  search: async (company) => {
    try {
      const response = await apiClient.get('/clients/search', {
        params: { company },
      });
      return response.data;
    } catch (error) {
      console.error(`Error searching clients for company ${company}:`, error);
      throw error;
    }
  },

  /**
   * Create a new client
   * @param {Object} clientData - Client object with properties (name, email, phone, etc.)
   * @returns {Promise} Created client with ID
   */
  create: async (clientData) => {
    try {
      const response = await apiClient.post('/clients', clientData);
      return response.data;
    } catch (error) {
      console.error('Error creating client:', error);
      throw error;
    }
  },

  /**
   * Update an existing client
   * @param {number} id - Client ID
   * @param {Object} clientData - Updated client data
   * @returns {Promise} Updated client object
   */
  update: async (id, clientData) => {
    try {
      const response = await apiClient.put(`/clients/${id}`, clientData);
      return response.data;
    } catch (error) {
      console.error(`Error updating client with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Delete a client
   * @param {number} id - Client ID
   * @returns {Promise} Success response
   */
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/clients/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting client with ID ${id}:`, error);
      throw error;
    }
  },
};

export default clientService;
