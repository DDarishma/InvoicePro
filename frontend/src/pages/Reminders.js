import React, { useState, useEffect } from 'react';
import reminderService from '../services/reminderService';
import './Pages.css';

/**
 * Reminders Page Component
 * Displays payment reminders with filtering and CRUD operations
 */
function Reminders() {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    invoiceId: '',
    reminderDate: '',
    message: '',
  });

  useEffect(() => {
    fetchReminders();
  }, [filterStatus]);

  /**
   * Fetch reminders based on selected filter
   */
  const fetchReminders = async () => {
    try {
      setLoading(true);
      setError(null);

      let data;
      if (filterStatus === 'all') {
        data = await reminderService.getAll();
      } else if (filterStatus === 'pending') {
        data = await reminderService.getPending();
      } else if (filterStatus === 'sent') {
        data = await reminderService.getByStatus('SENT');
      }

      setReminders(data || []);
    } catch (err) {
      console.error('Error fetching reminders:', err);
      setError('Failed to load reminders. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle form input changes
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Submit form to create a new reminder
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError(null);

      if (!formData.invoiceId || !formData.reminderDate || !formData.message) {
        setError('Please fill in all required fields');
        setSubmitting(false);
        return;
      }

      await reminderService.create({
        invoiceId: parseInt(formData.invoiceId),
        reminderDate: formData.reminderDate,
        message: formData.message,
        reminderStatus: 'PENDING',
      });

      // Reset form
      setFormData({
        invoiceId: '',
        reminderDate: '',
        message: '',
      });
      setShowForm(false);

      // Refresh list
      await fetchReminders();
    } catch (err) {
      console.error('Error creating reminder:', err);
      setError(err.response?.data?.message || 'Failed to create reminder. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Mark a reminder as sent
   */
  const handleMarkAsSent = async (id) => {
    try {
      setError(null);
      await reminderService.markAsSent(id);
      await fetchReminders();
    } catch (err) {
      console.error('Error updating reminder:', err);
      setError('Failed to update reminder');
    }
  };

  /**
   * Delete a reminder with confirmation
   */
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this reminder? This action cannot be undone.')) {
      try {
        setError(null);
        await reminderService.delete(id);
        await fetchReminders();
      } catch (err) {
        console.error('Error deleting reminder:', err);
        setError('Failed to delete reminder');
      }
    }
  };

  /**
   * Get status badge component for reminder status display
   */
  const getStatusBadge = (status) => {
    if (status === 'SENT') {
      return <span className="badge badge-success">Sent</span>;
    } else if (status === 'ACKNOWLEDGED') {
      return <span className="badge badge-info">Acknowledged</span>;
    } else if (status === 'CANCELLED') {
      return <span className="badge badge-secondary">Cancelled</span>;
    }
    return <span className="badge badge-warning">Pending</span>;
  };

  if (loading) {
    return (
      <div className="page-content">
        <h1>Reminders</h1>
        <p className="loading">Loading reminders...</p>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Payment Reminders</h1>
        <p className="subtitle">Schedule and manage payment reminders</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="action-bar">
        <button 
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary"
        >
          {showForm ? '✕ Cancel' : '+ Schedule Reminder'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>Schedule New Reminder</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="invoiceId">Invoice ID *</label>
              <input
                type="number"
                id="invoiceId"
                name="invoiceId"
                value={formData.invoiceId}
                onChange={handleInputChange}
                placeholder="Enter invoice ID (e.g., 1)"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reminderDate">Reminder Date *</label>
                <input
                  type="date"
                  id="reminderDate"
                  name="reminderDate"
                  value={formData.reminderDate}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="e.g., Please send payment for invoice #INV-001"
                rows="3"
                required
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-success" disabled={submitting}>
                {submitting ? 'Scheduling...' : 'Schedule Reminder'}
              </button>
              <button 
                type="button" 
                onClick={() => setShowForm(false)} 
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="filter-bar">
        <label htmlFor="filterStatus">Filter by Status:</label>
        <select 
          id="filterStatus"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Reminders</option>
          <option value="pending">Pending</option>
          <option value="sent">Sent</option>
        </select>
      </div>

      <div className="table-container">
        {reminders.length === 0 ? (
          <p className="empty-state">No reminders scheduled. Create your first reminder to get started.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Reminder Date</th>
                <th>Message</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reminders.map(reminder => (
                <tr key={reminder.id}>
                  <td className="bold">#{reminder.invoice?.id || reminder.invoiceId}</td>
                  <td>{new Date(reminder.reminderDate).toLocaleDateString()}</td>
                  <td>{reminder.message}</td>
                  <td>{getStatusBadge(reminder.reminderStatus)}</td>
                  <td className="actions">
                    {reminder.reminderStatus === 'PENDING' && (
                      <button 
                        onClick={() => handleMarkAsSent(reminder.id)}
                        className="btn btn-small btn-success"
                      >
                        Send
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(reminder.id)}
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

export default Reminders;
