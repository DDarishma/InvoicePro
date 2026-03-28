package com.invoicepro.controller;

import com.invoicepro.entity.Invoice;
import com.invoicepro.entity.InvoiceItem;
import com.invoicepro.service.InvoiceService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/invoices")
public class InvoiceController {

    private final InvoiceService invoiceService;

    public InvoiceController(InvoiceService invoiceService) {
        this.invoiceService = invoiceService;
    }

    /**
     * GET /api/invoices
     * Retrieve all invoices
     */
    @GetMapping
    public ResponseEntity<List<Invoice>> getAllInvoices() {
        List<Invoice> invoices = invoiceService.getAllInvoices();
        return ResponseEntity.ok(invoices);
    }

    /**
     * GET /api/invoices/{id}
     * Retrieve an invoice by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<Invoice> getInvoiceById(@PathVariable Long id) {
        try {
            Invoice invoice = invoiceService.getInvoiceById(id);
            return ResponseEntity.ok(invoice);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * GET /api/invoices/client/{clientId}
     * Retrieve all invoices for a specific client
     */
    @GetMapping("/client/{clientId}")
    public ResponseEntity<List<Invoice>> getInvoicesByClientId(@PathVariable Long clientId) {
        List<Invoice> invoices = invoiceService.getInvoicesByClientId(clientId);
        return ResponseEntity.ok(invoices);
    }

    /**
     * GET /api/invoices/status/{status}
     * Retrieve invoices by status (DRAFT, SENT, PAID, OVERDUE, PENDING)
     */
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Invoice>> getInvoicesByStatus(@PathVariable String status) {
        List<Invoice> invoices = invoiceService.getInvoicesByStatus(status);
        return ResponseEntity.ok(invoices);
    }

    /**
     * GET /api/invoices/unpaid
     * Retrieve all unpaid invoices
     */
    @GetMapping("/unpaid")
    public ResponseEntity<List<Invoice>> getUnpaidInvoices() {
        List<Invoice> invoices = invoiceService.getUnpaidInvoices();
        return ResponseEntity.ok(invoices);
    }

    /**
     * GET /api/invoices/paid
     * Retrieve all paid invoices
     */
    @GetMapping("/paid")
    public ResponseEntity<List<Invoice>> getPaidInvoices() {
        List<Invoice> invoices = invoiceService.getPaidInvoices();
        return ResponseEntity.ok(invoices);
    }

    /**
     * GET /api/invoices/overdue
     * Retrieve all overdue invoices
     */
    @GetMapping("/overdue")
    public ResponseEntity<List<Invoice>> getOverdueInvoices() {
        List<Invoice> invoices = invoiceService.getOverdueInvoices();
        return ResponseEntity.ok(invoices);
    }

    /**
     * POST /api/invoices
     * Create a new invoice
     */
    @PostMapping
    public ResponseEntity<Invoice> createInvoice(@RequestBody Invoice invoice) {
        try {
            Invoice createdInvoice = invoiceService.createInvoice(invoice);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdInvoice);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }
    }

    /**
     * PUT /api/invoices/{id}
     * Update an existing invoice
     */
    @PutMapping("/{id}")
    public ResponseEntity<Invoice> updateInvoice(@PathVariable Long id, @RequestBody Invoice invoiceDetails) {
        try {
            Invoice updatedInvoice = invoiceService.updateInvoice(id, invoiceDetails);
            return ResponseEntity.ok(updatedInvoice);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }
    }

    /**
     * PUT /api/invoices/{id}/pay
     * Mark an invoice as paid
     */
    @PutMapping("/{id}/pay")
    public ResponseEntity<Invoice> markInvoiceAsPaid(@PathVariable Long id) {
        try {
            Invoice invoice = invoiceService.markInvoiceAsPaid(id);
            return ResponseEntity.ok(invoice);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * POST /api/invoices/{id}/items
     * Add an item to an invoice
     */
    @PostMapping("/{id}/items")
    public ResponseEntity<Invoice> addItemToInvoice(@PathVariable Long id, @RequestBody InvoiceItem item) {
        try {
            Invoice invoice = invoiceService.addItemToInvoice(id, item);
            return ResponseEntity.status(HttpStatus.CREATED).body(invoice);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * DELETE /api/invoices/{invoiceId}/items/{itemId}
     * Remove an item from an invoice
     */
    @DeleteMapping("/{invoiceId}/items/{itemId}")
    public ResponseEntity<Invoice> removeItemFromInvoice(@PathVariable Long invoiceId, @PathVariable Long itemId) {
        try {
            Invoice invoice = invoiceService.removeItemFromInvoice(invoiceId, itemId);
            return ResponseEntity.ok(invoice);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * DELETE /api/invoices/{id}
     * Delete an invoice by ID
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteInvoice(@PathVariable Long id) {
        try {
            invoiceService.deleteInvoice(id);
            return ResponseEntity.noContent().build();
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
