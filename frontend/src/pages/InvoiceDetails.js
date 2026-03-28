import React, { useState, useEffect } from 'react';
import invoiceService from '../services/invoiceService';
import { useParams, useNavigate } from 'react-router-dom';
import './Pages.css';

/**
 * InvoiceDetails Page Component
 * Displays full invoice details, items, and enables payment/removal actions
 */
function InvoiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchInvoiceDetails();
  }, [id]);

  /**
   * Fetch invoice details and items from backend
   */
  const fetchInvoiceDetails = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch invoice details
      const invoiceData = await invoiceService.getById(id);
      setInvoice(invoiceData);

      // Fetch invoice items (if available in response, otherwise set empty)
      setItems(invoiceData.items || []);
    } catch (err) {
      console.error('Error fetching invoice details:', err);
      setError('Failed to load invoice details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Mark invoice as paid
   */
  const handleMarkAsPaid = async () => {
    try {
      setUpdating(true);
      setError(null);
      await invoiceService.markAsPaid(id);
      await fetchInvoiceDetails();
    } catch (err) {
      console.error('Error marking invoice as paid:', err);
      setError('Failed to update invoice');
    } finally {
      setUpdating(false);
    }
  };

  /**
   * Remove an item from the invoice
   */
  const handleDeleteItem = async (itemId) => {
    if (window.confirm('Are you sure you want to remove this item? This will recalculate the invoice totals.')) {
      try {
        setError(null);
        await invoiceService.removeItem(id, itemId);
        await fetchInvoiceDetails();
      } catch (err) {
        console.error('Error deleting item:', err);
        setError('Failed to remove item');
      }
    }
  };

  if (loading) {
    return (
      <div className="page-content">
        <h1>Invoice Details</h1>
        <p className="loading">Loading invoice details...</p>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="page-content">
        <h1>Invoice Not Found</h1>
        <p>The invoice you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/invoices')} className="btn btn-primary">
          Back to Invoices
        </button>
      </div>
    );
  }

  const getStatusBadge = (status, paid) => {
    if (paid) {
      return <span className="badge badge-success">Paid</span>;
    }
    if (status === 'Overdue') {
      return <span className="badge badge-danger">Overdue</span>;
    }
    return <span className="badge badge-warning">Pending</span>;
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Invoice {invoice.invoiceNumber}</h1>
        <p className="subtitle">Invoice Details & Management</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="invoice-details">
        <div className="detail-grid">
          <div className="detail-item">
            <label>Invoice Number</label>
            <p>{invoice.invoiceNumber}</p>
          </div>
          <div className="detail-item">
            <label>Status</label>
            <p>{getStatusBadge(invoice.status, invoice.paid)}</p>
          </div>
          <div className="detail-item">
            <label>Client</label>
            <p>{invoice.client?.clientName || 'N/A'}</p>
          </div>
          <div className="detail-item">
            <label>Issue Date</label>
            <p>{new Date(invoice.issueDate).toLocaleDateString()}</p>
          </div>
          <div className="detail-item">
            <label>Due Date</label>
            <p>{new Date(invoice.dueDate).toLocaleDateString()}</p>
          </div>
          <div className="detail-item">
            <label>Subtotal</label>
            <p className="amount">${parseFloat(invoice.subtotal || 0).toFixed(2)}</p>
          </div>
          <div className="detail-item">
            <label>Tax ({invoice.taxPercent}%)</label>
            <p className="amount">
              ${(parseFloat(invoice.subtotal || 0) * (parseFloat(invoice.taxPercent || 0) / 100)).toFixed(2)}
            </p>
          </div>
          <div className="detail-item">
            <label>Total Amount</label>
            <p className="amount total">${parseFloat(invoice.totalAmount || 0).toFixed(2)}</p>
          </div>
        </div>

        {invoice.notes && (
          <div className="notes-section">
            <h3>Notes</h3>
            <p>{invoice.notes}</p>
          </div>
        )}

        <div className="items-section">
          <h2>Invoice Items</h2>
          {items.length === 0 ? (
            <p className="empty-state">No items in this invoice</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Amount</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id}>
                    <td>{item.description}</td>
                    <td>{item.quantity}</td>
                    <td>${parseFloat(item.unitPrice || 0).toFixed(2)}</td>
                    <td className="amount">${parseFloat(item.amount || 0).toFixed(2)}</td>
                    <td>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="btn btn-small btn-danger"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="action-buttons">
          <button
            onClick={() => navigate('/invoices')}
            className="btn btn-secondary"
          >
            ← Back to Invoices
          </button>

          {!invoice.paid && (
            <button
              onClick={handleMarkAsPaid}
              className="btn btn-success"
              disabled={updating}
            >
              {updating ? 'Updating...' : '✓ Mark as Paid'}
            </button>
          )}

          <button
            onClick={() => window.print()}
            className="btn btn-primary"
          >
            🖨️ Print Invoice
          </button>
        </div>
      </div>
    </div>
  );
}

export default InvoiceDetails;
