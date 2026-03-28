import React, { useState, useEffect } from 'react';
import clientService from '../services/clientService';
import './Pages.css';

/**
 * Clients Page Component
 * Displays all clients in a table and provides CRUD operations
 */
function Clients() {
  // State for clients list
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for form
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    clientName: '',
    email: '',
    phone: '',
    companyName: '',
    address: '',
  });
  const [submitting, setSubmitting] = useState(false);

  // Fetch clients on component mount
  useEffect(() => {
    fetchClients();
  }, []);

  /**
   * Fetch all clients from backend
   */
  const fetchClients = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await clientService.getAll();
      setClients(data || []);
    } catch (err) {
      console.error('Error fetching clients:', err);
      setError('Failed to load clients. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle input changes in the form
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Open form for creating a new client
   */
  const handleAddNew = () => {
    setEditingId(null);
    setFormData({
      clientName: '',
      email: '',
      phone: '',
      companyName: '',
      address: '',
    });
    setShowForm(true);
  };

  /**
   * Open form for editing an existing client
   */
  const handleEdit = (client) => {
    setEditingId(client.id);
    setFormData({
      clientName: client.clientName,
      email: client.email,
      phone: client.phone || '',
      companyName: client.companyName || '',
      address: client.address || '',
    });
    setShowForm(true);
  };

  /**
   * Cancel form and reset state
   */
  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      clientName: '',
      email: '',
      phone: '',
      companyName: '',
      address: '',
    });
  };

  /**
   * Submit form - creates or updates client
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError(null);

      // Validate required fields
      if (!formData.clientName || !formData.email) {
        setError('Client name and email are required');
        setSubmitting(false);
        return;
      }

      // Create or update based on editingId
      if (editingId) {
        await clientService.update(editingId, formData);
      } else {
        await clientService.create(formData);
      }

      // Reset form and refreshlist
      handleCancel();
      await fetchClients();
    } catch (err) {
      console.error('Error saving client:', err);
      setError(err.response?.data?.message || 'Failed to save client');
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Delete a client with confirmation
   */
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this client? This action cannot be undone.')) {
      try {
        setError(null);
        await clientService.delete(id);
        await fetchClients();
      } catch (err) {
        console.error('Error deleting client:', err);
        setError('Failed to delete client');
      }
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="page-content">
        <h1>Clients</h1>
        <p className="loading">Loading clients...</p>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Clients</h1>
        <p className="subtitle">Manage your clients</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="action-bar">
        <button 
          onClick={showForm ? handleCancel : handleAddNew}
          className="btn btn-primary"
        >
          {showForm ? '✕ Cancel' : '+ Add New Client'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>{editingId ? 'Edit Client' : 'Add New Client'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="clientName">Client Name *</label>
              <input
                type="text"
                id="clientName"
                name="clientName"
                value={formData.clientName}
                onChange={handleInputChange}
                placeholder="e.g., Acme Corporation"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="e.g., contact@acme.com"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1-555-0100"
                />
              </div>

              <div className="form-group">
                <label htmlFor="companyName">Company Name</label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="e.g., Acme Inc."
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address">Address</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="123 Business Ave, Commerce City"
                rows="3"
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-success" disabled={submitting}>
                {submitting ? 'Saving...' : editingId ? 'Update Client' : 'Create Client'}
              </button>
              <button type="button" onClick={handleCancel} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-container">
        {clients.length === 0 ? (
          <p className="empty-state">No clients found. Create your first client to get started.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Company</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map(client => (
                <tr key={client.id}>
                  <td className="bold">{client.clientName}</td>
                  <td>{client.email}</td>
                  <td>{client.phone || '-'}</td>
                  <td>{client.companyName || '-'}</td>
                  <td className="actions">
                    <button 
                      onClick={() => handleEdit(client)}
                      className="btn btn-small btn-info"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(client.id)}
                      className="btn btn-small btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Clients;
