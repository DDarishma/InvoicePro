import React, { useState, useEffect } from 'react';
import invoiceService from '../services/invoiceService';
import { useNavigate } from 'react-router-dom';
import './Pages.css';

/**
 * Invoices Page Component
 * Displays all invoices with filtering, status tracking, and CRUD operations
 */
function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    fetchInvoices();
  }, [filterStatus]);

  /**
   * Fetch invoices based on selected filter
   */
  const fetchInvoices = async () => {
    try {
      setLoading(true);
      setError(null);

      let data;
      if (filterStatus === 'all') {
        data = await invoiceService.getAll();
      } else if (filterStatus === 'paid') {
        data = await invoiceService.getPaid();
      } else if (filterStatus === 'unpaid') {
        data = await invoiceService.getUnpaid();
      } else if (filterStatus === 'overdue') {
        data = await invoiceService.getOverdue();
      }

      setInvoices(data || []);
    } catch (err) {
      console.error('Error fetching invoices:', err);
      setError('Failed to load invoices. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Delete an invoice with confirmation
   */
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this invoice? This action cannot be undone.')) {
      try {
        setError(null);
        await invoiceService.delete(id);
        await fetchInvoices();
      } catch (err) {
        console.error('Error deleting invoice:', err);
        setError('Failed to delete invoice');
      }
    }
  };

  /**
   * Mark invoice as paid
   */
  const handleMarkAsPaid = async (id) => {
    try {
      setError(null);
      await invoiceService.markAsPaid(id);
      await fetchInvoices();
    } catch (err) {
      console.error('Error marking invoice as paid:', err);
      setError('Failed to update invoice');
    }
  };

  const getStatusBadge = (status, paid) => {
    if (paid) {
      return <span className="badge badge-success">Paid</span>;
    }
    if (status === 'Overdue') {
      return <span className="badge badge-danger">Overdue</span>;
    }
    return <span className="badge badge-warning">Pending</span>;
  };

  if (loading) {
    return (
      <div className="page-content">
        <h1>Invoices</h1>
        <p className="loading">Loading invoices...</p>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Invoices</h1>
        <p className="subtitle">Manage and track your invoices</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="action-bar">
        <button 
          onClick={() => navigate('/invoices/create')}
          className="btn btn-primary"
        >
          ➕ Create New Invoice
        </button>
      </div>

      <div className="filter-bar">
        <label htmlFor="filterStatus">Filter by Status:</label>
        <select 
          id="filterStatus"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Invoices</option>
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>

      <div className="table-container">
        {invoices.length === 0 ? (
          <p className="empty-state">No invoices found. Create your first invoice to get started.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Invoice Number</th>
                <th>Client</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(invoice => (
                <tr key={invoice.id}>
                  <td className="bold">{invoice.invoiceNumber}</td>
                  <td>{invoice.client?.clientName || '-'}</td>
                  <td>{new Date(invoice.issueDate).toLocaleDateString()}</td>
                  <td>{new Date(invoice.dueDate).toLocaleDateString()}</td>
                  <td className="amount">${parseFloat(invoice.totalAmount || 0).toFixed(2)}</td>
                  <td>{getStatusBadge(invoice.status, invoice.paid)}</td>
                  <td className="actions">
                    <button 
                      onClick={() => navigate(`/invoices/${invoice.id}`)}
                      className="btn btn-small btn-info"
                    >
                      View
                    </button>
                    {!invoice.paid && (
                      <button 
                        onClick={() => handleMarkAsPaid(invoice.id)}
                        className="btn btn-small btn-success"
                      >
                        Pay
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(invoice.id)}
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

export default Invoices;
