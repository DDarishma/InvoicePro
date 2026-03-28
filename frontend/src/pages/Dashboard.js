import React, { useState, useEffect } from 'react';
import clientService from '../services/clientService';
import invoiceService from '../services/invoiceService';
import './Pages.css';

/**
 * Dashboard Page Component
 * Displays summary statistics and quick actions for the application
 */
function Dashboard() {
  const [stats, setStats] = useState({
    totalInvoices: 0,
    pendingInvoices: 0,
    overdueInvoices: 0,
    paidInvoices: 0,
    totalClients: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  /**
   * Fetch all data needed for dashboard statistics
   */
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all invoices
      const allInvoices = await invoiceService.getAll();
      const invoices = allInvoices || [];

      // Fetch unpaid invoices (pending)
      const unpaidData = await invoiceService.getUnpaid();
      const unpaidInvoices = unpaidData || [];

      // Fetch overdue invoices
      const overdueData = await invoiceService.getOverdue();
      const overdueInvoices = overdueData || [];

      // Fetch paid invoices
      const paidData = await invoiceService.getPaid();
      const paidInvoices = paidData || [];

      // Fetch all clients
      const clientsData = await clientService.getAll();
      const clients = clientsData || [];

      // Calculate total revenue from all invoices
      const totalRevenue = invoices.reduce((sum, invoice) => {
        return sum + (invoice.totalAmount ? parseFloat(invoice.totalAmount) : 0);
      }, 0);

      // Update stats
      setStats({
        totalInvoices: invoices.length,
        pendingInvoices: unpaidInvoices.length,
        overdueInvoices: overdueInvoices.length,
        paidInvoices: paidInvoices.length,
        totalClients: clients.length,
        totalRevenue: totalRevenue.toFixed(2),
      });
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page-content">
        <h1>Dashboard</h1>
        <p className="loading">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p className="subtitle">Welcome to InvoicePro</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-icon">�</div>
          <h3>Total Clients</h3>
          <p className="stat-value">{stats.totalClients}</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📄</div>
          <h3>Total Invoices</h3>
          <p className="stat-value">{stats.totalInvoices}</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <h3>Paid Invoices</h3>
          <p className="stat-value">{stats.paidInvoices}</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⚠️</div>
          <h3>Overdue Invoices</h3>
          <p className="stat-value">{stats.overdueInvoices}</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <h3>Total Revenue</h3>
          <p className="stat-value">${stats.totalRevenue}</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <h3>Pending Invoices</h3>
          <p className="stat-value">{stats.pendingInvoices}</p>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Quick Actions</h2>
        <p className="subtitle">Navigate to key sections of InvoicePro</p>
        <div className="action-buttons">
          <a href="/clients" className="btn btn-primary">
            👥 Manage Clients
          </a>
          <a href="/invoices" className="btn btn-primary">
            📄 View All Invoices
          </a>
          <a href="/invoices/create" className="btn btn-success">
            ➕ Create New Invoice
          </a>
          <a href="/reminders" className="btn btn-primary">
            🔔 Payment Reminders
          </a>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Data Management</h2>
        <button onClick={fetchDashboardData} className="btn btn-secondary">
          🔄 Refresh Dashboard
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
