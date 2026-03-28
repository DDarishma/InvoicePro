package com.invoicepro.service;

import com.invoicepro.entity.Invoice;
import com.invoicepro.entity.InvoiceItem;
import com.invoicepro.repository.InvoiceRepository;
import com.invoicepro.repository.InvoiceItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.NoSuchElementException;

@Service
@Transactional
public class InvoiceService {

    private final InvoiceRepository invoiceRepository;
    private final InvoiceItemRepository invoiceItemRepository;

    public InvoiceService(InvoiceRepository invoiceRepository, InvoiceItemRepository invoiceItemRepository) {
        this.invoiceRepository = invoiceRepository;
        this.invoiceItemRepository = invoiceItemRepository;
    }

    /**
     * Create a new invoice
     */
    public Invoice createInvoice(Invoice invoice) {
        // Check if invoice number already exists
        if (invoiceRepository.existsByInvoiceNumber(invoice.getInvoiceNumber())) {
            throw new IllegalArgumentException("Invoice number already exists: " + invoice.getInvoiceNumber());
        }

        // Initialize default values
        if (invoice.getStatus() == null) {
            invoice.setStatus("DRAFT");
        }
        if (invoice.getPaid() == null) {
            invoice.setPaid(false);
        }

        return invoiceRepository.save(invoice);
    }

    /**
     * Get invoice by ID
     */
    public Invoice getInvoiceById(Long id) {
        return invoiceRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Invoice not found with ID: " + id));
    }

    /**
     * Get all invoices
     */
    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }

    /**
     * Get invoices by client ID
     */
    public List<Invoice> getInvoicesByClientId(Long clientId) {
        return invoiceRepository.findByClientId(clientId);
    }

    /**
     * Get invoices by status
     */
    public List<Invoice> getInvoicesByStatus(String status) {
        return invoiceRepository.findByStatus(status);
    }

    /**
     * Get unpaid invoices
     */
    public List<Invoice> getUnpaidInvoices() {
        return invoiceRepository.findByPaidFalse();
    }

    /**
     * Get paid invoices
     */
    public List<Invoice> getPaidInvoices() {
        return invoiceRepository.findByPaidTrue();
    }

    /**
     * Get overdue invoices
     */
    public List<Invoice> getOverdueInvoices() {
        return invoiceRepository.findOverdueInvoices(LocalDate.now());
    }

    /**
     * Get invoices by due date range
     */
    public List<Invoice> getInvoicesByDueDateRange(LocalDate startDate, LocalDate endDate) {
        return invoiceRepository.findByDueDateBetween(startDate, endDate);
    }

    /**
     * Get invoices by issue date range
     */
    public List<Invoice> getInvoicesByIssueDateRange(LocalDate startDate, LocalDate endDate) {
        return invoiceRepository.findByIssueDateBetween(startDate, endDate);
    }

    /**
     * Add an item to an invoice and recalculate totals
     */
    public Invoice addItemToInvoice(Long invoiceId, InvoiceItem item) {
        Invoice invoice = getInvoiceById(invoiceId);

        // Set the invoice reference
        item.setInvoice(invoice);

        // Calculate item amount
        item.calculateAmount();

        // Save the item
        invoiceItemRepository.save(item);

        // Add item to invoice's item list
        invoice.getItems().add(item);

        // Recalculate invoice totals
        recalculateInvoiceTotals(invoice);

        return invoiceRepository.save(invoice);
    }

    /**
     * Remove an item from an invoice and recalculate totals
     */
    public Invoice removeItemFromInvoice(Long invoiceId, Long itemId) {
        Invoice invoice = getInvoiceById(invoiceId);
        InvoiceItem item = invoiceItemRepository.findById(itemId)
                .orElseThrow(() -> new NoSuchElementException("Invoice item not found with ID: " + itemId));

        // Remove the item
        invoice.getItems().remove(item);
        invoiceItemRepository.delete(item);

        // Recalculate invoice totals
        recalculateInvoiceTotals(invoice);

        return invoiceRepository.save(invoice);
    }

    /**
     * Recalculate invoice totals based on items
     * Business Logic:
     * 1. Subtotal = sum of all item amounts (quantity × unitPrice)
     * 2. Total Amount = subtotal + tax amount (subtotal × taxPercent / 100)
     */
    private void recalculateInvoiceTotals(Invoice invoice) {
        BigDecimal subtotal = BigDecimal.ZERO;

        // Calculate subtotal from all items
        for (InvoiceItem item : invoice.getItems()) {
            if (item.getAmount() != null) {
                subtotal = subtotal.add(item.getAmount());
            }
        }

        invoice.setSubtotal(subtotal);

        // Calculate total with tax
        BigDecimal taxAmount = BigDecimal.ZERO;
        if (invoice.getTaxPercent() != null && invoice.getTaxPercent().compareTo(BigDecimal.ZERO) > 0) {
            // taxAmount = subtotal × (taxPercent / 100)
            taxAmount = subtotal.multiply(invoice.getTaxPercent()).divide(new BigDecimal("100"));
        }

        BigDecimal totalAmount = subtotal.add(taxAmount);
        invoice.setTotalAmount(totalAmount);
    }

    /**
     * Update invoice status based on business rules:
     * - If paid = true → status = "Paid"
     * - Else if dueDate < today → status = "Overdue"
     * - Else → status = "Pending"
     */
    private void updateInvoiceStatus(Invoice invoice) {
        if (invoice.getPaid() != null && invoice.getPaid()) {
            invoice.setStatus("Paid");
        } else if (invoice.getDueDate() != null && invoice.getDueDate().isBefore(LocalDate.now())) {
            invoice.setStatus("Overdue");
        } else {
            invoice.setStatus("Pending");
        }
    }

    /**
     * Update an existing invoice
     */
    public Invoice updateInvoice(Long id, Invoice invoiceDetails) {
        Invoice invoice = getInvoiceById(id);

        // Check if changed invoice number conflicts
        if (!invoice.getInvoiceNumber().equals(invoiceDetails.getInvoiceNumber()) &&
                invoiceRepository.existsByInvoiceNumber(invoiceDetails.getInvoiceNumber())) {
            throw new IllegalArgumentException("Invoice number already exists: " + invoiceDetails.getInvoiceNumber());
        }

        invoice.setInvoiceNumber(invoiceDetails.getInvoiceNumber());
        invoice.setIssueDate(invoiceDetails.getIssueDate());
        invoice.setDueDate(invoiceDetails.getDueDate());
        invoice.setTaxPercent(invoiceDetails.getTaxPercent());
        invoice.setNotes(invoiceDetails.getNotes());

        // Update paid status and status field
        invoice.setPaid(invoiceDetails.getPaid());
        updateInvoiceStatus(invoice);

        // Recalculate totals in case tax changed
        recalculateInvoiceTotals(invoice);

        return invoiceRepository.save(invoice);
    }

    /**
     * Mark invoice as paid and update status
     */
    public Invoice markInvoiceAsPaid(Long id) {
        Invoice invoice = getInvoiceById(id);
        invoice.setPaid(true);
        invoice.setStatus("Paid");
        return invoiceRepository.save(invoice);
    }

    /**
     * Delete an invoice by ID
     */
    public void deleteInvoice(Long id) {
        Invoice invoice = getInvoiceById(id);
        invoiceRepository.delete(invoice);
    }

    /**
     * Check if invoice exists
     */
    public boolean invoiceExists(Long id) {
        return invoiceRepository.existsById(id);
    }
}
