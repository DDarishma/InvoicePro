import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import page components
import Dashboard from '../pages/Dashboard';
import Clients from '../pages/Clients';
import Invoices from '../pages/Invoices';
import CreateInvoice from '../pages/CreateInvoice';
import InvoiceDetails from '../pages/InvoiceDetails';
import Reminders from '../pages/Reminders';

/**
 * AppRoutes Component
 * Centralized route definitions for the application
 * Manages all page transitions and URL patterns
 */
function AppRoutes() {
  return (
    <Routes>
      {/* Dashboard Route */}
      <Route path="/" element={<Dashboard />} />
      
      {/* Client Routes */}
      <Route path="/clients" element={<Clients />} />
      
      {/* Invoice Routes */}
      <Route path="/invoices" element={<Invoices />} />
      <Route path="/invoices/create" element={<CreateInvoice />} />
      <Route path="/invoices/:id" element={<InvoiceDetails />} />
      
      {/* Reminder Routes */}
      <Route path="/reminders" element={<Reminders />} />
      
      {/* 404 - Not Found Route (optional) */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

/**
 * NotFound Component
 * Displayed when user navigates to non-existent route
 */
function NotFound() {
  return (
    <div className="page-header">
      <h1>Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <a href="/" className="btn btn-primary">Return to Dashboard</a>
    </div>
  );
}

export default AppRoutes;
