import React, { useState, useEffect } from 'react';
import invoiceService from '../services/invoiceService';
import clientService from '../services/clientService';
import { useNavigate } from 'react-router-dom';
import './Pages.css';

/**
 * CreateInvoice Page Component
 * Multi-step form to create invoices with line items and automatic calculations
 */
function CreateInvoice() {
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: '',
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    taxPercent: 10,
    client: { id: '' },
    notes: '',
  });
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({
    description: '',
    quantity: '',
    unitPrice: '',
  });

  useEffect(() => {
    fetchClients();
  }, []);

  /**
   * Fetch all clients for the dropdown
   */
  const fetchClients = async () => {
    try {
      const data = await clientService.getAll();
      setClients(data || []);
    } catch (err) {
      console.error('Error fetching clients:', err);
      setError('Failed to load clients');
    }
  };

  const handleInvoiceChange = (e) => {
    const { name, value } = e.target;
    if (name === 'clientId') {
      setInvoiceData(prev => ({
        ...prev,
        client: { id: value },
      }));
    } else {
      setInvoiceData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleItemChange = (e) => {
    const { name, value } = e.target;
    setNewItem(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Add a new line item to the invoice
   */
  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.description || !newItem.quantity || !newItem.unitPrice) {
      setError('Please fill in all item fields');
      return;
    }

    const item = {
      description: newItem.description,
      quantity: parseFloat(newItem.quantity),
      unitPrice: parseFloat(newItem.unitPrice),
      amount: parseFloat(newItem.quantity) * parseFloat(newItem.unitPrice),
    };

    setItems([...items, item]);
    setNewItem({
      description: '',
      quantity: '',
      unitPrice: '',
    });
    setError(null);
  };

  /**
   * Remove an item from the invoice
   */
  const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  /**
   * Calculate subtotal, tax, and total amount
   */
  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => sum + (item.amount || 0), 0);
    const tax = subtotal * (parseFloat(invoiceData.taxPercent) / 100);
    const total = subtotal + tax;
    return { subtotal, tax, total };
  };

  /**
   * Submit form to create invoice and add all items
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError(null);

      // Validate required fields
      if (!invoiceData.invoiceNumber || !invoiceData.client.id || !invoiceData.dueDate) {
        setError('Please fill in all required fields (Invoice Number, Client, Due Date)');
        setSubmitting(false);
        return;
      }

      if (items.length === 0) {
        setError('Please add at least one line item to the invoice');
        setSubmitting(false);
        return;
      }

      const { subtotal, total } = calculateTotals();

      // Create invoice object
      const invoicePayload = {
        invoiceNumber: invoiceData.invoiceNumber,
        issueDate: invoiceData.issueDate,
        dueDate: invoiceData.dueDate,
        taxPercent: parseFloat(invoiceData.taxPercent),
        subtotal: subtotal,
        totalAmount: total,
        notes: invoiceData.notes,
        client: {
          id: invoiceData.client.id,
        },
      };

      // Create invoice first
      const createdInvoice = await invoiceService.create(invoicePayload);
      const createdInvoiceId = createdInvoice.id;

      // Add items to the created invoice
      for (let item of items) {
        await invoiceService.addItem(createdInvoiceId, {
          description: item.description,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        });
      }

      // Navigate to invoice details page
      navigate(`/invoices/${createdInvoiceId}`);
    } catch (err) {
      console.error('Error creating invoice:', err);
      setError(err.response?.data?.message || 'Failed to create invoice. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const { subtotal, tax, total } = calculateTotals();

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Create Invoice</h1>
        <p className="subtitle">Create a new invoice for your clients</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-section">
          <h2>Invoice Details</h2>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="invoiceNumber">Invoice Number *</label>
              <input
                type="text"
                id="invoiceNumber"
                name="invoiceNumber"
                value={invoiceData.invoiceNumber}
                onChange={handleInvoiceChange}
                placeholder="e.g., INV-2026-001"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="clientId">Client *</label>
              <select
                id="clientId"
                name="clientId"
                value={invoiceData.client.id}
                onChange={handleInvoiceChange}
                required
              >
                <option value="">Select a client</option>
                {clients.map(client => (
                  <option key={client.id} value={client.id}>
                    {client.clientName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="issueDate">Issue Date *</label>
              <input
                type="date"
                id="issueDate"
                name="issueDate"
                value={invoiceData.issueDate}
                onChange={handleInvoiceChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="dueDate">Due Date *</label>
              <input
                type="date"
                id="dueDate"
                name="dueDate"
                value={invoiceData.dueDate}
                onChange={handleInvoiceChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="taxPercent">Tax Percent</label>
              <input
                type="number"
                id="taxPercent"
                name="taxPercent"
                value={invoiceData.taxPercent}
                onChange={handleInvoiceChange}
                step="0.01"
                min="0"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              value={invoiceData.notes}
              onChange={handleInvoiceChange}
              placeholder="Payment terms, additional notes..."
              rows="3"
            ></textarea>
          </div>
        </div>

        <div className="form-section">
          <h2>Invoice Items</h2>

          <div className="item-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <input
                  type="text"
                  id="description"
                  name="description"
                  value={newItem.description}
                  onChange={handleItemChange}
                  placeholder="e.g., Web Development Services"
                />
              </div>

              <div className="form-group">
                <label htmlFor="quantity">Quantity</label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  value={newItem.quantity}
                  onChange={handleItemChange}
                  step="0.01"
                  min="0"
                  placeholder="1"
                />
              </div>

              <div className="form-group">
                <label htmlFor="unitPrice">Unit Price</label>
                <input
                  type="number"
                  id="unitPrice"
                  name="unitPrice"
                  value={newItem.unitPrice}
                  onChange={handleItemChange}
                  step="0.01"
                  min="0"
                  placeholder="100.00"
                />
              </div>

              <button type="button" onClick={handleAddItem} className="btn btn-secondary">
                Add Item
              </button>
            </div>
          </div>

          {items.length > 0 && (
            <table className="data-table items-table">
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
                {items.map((item, index) => (
                  <tr key={index}>
                    <td>{item.description}</td>
                    <td>{item.quantity}</td>
                    <td>${parseFloat(item.unitPrice).toFixed(2)}</td>
                    <td className="amount">${item.amount.toFixed(2)}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(index)}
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

        <div className="form-section">
          <h2>Summary</h2>
          <div className="summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax ({invoiceData.taxPercent}%):</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-success btn-large" disabled={submitting}>
            {submitting ? 'Creating Invoice...' : 'Create Invoice'}
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/invoices')} 
            className="btn btn-secondary btn-large"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateInvoice;
