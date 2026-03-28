package com.invoicepro.controller;

import com.invoicepro.entity.InvoiceItem;
import com.invoicepro.service.InvoiceItemService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/items")
public class InvoiceItemController {

    private final InvoiceItemService invoiceItemService;

    public InvoiceItemController(InvoiceItemService invoiceItemService) {
        this.invoiceItemService = invoiceItemService;
    }

    /**
     * GET /api/items
     * Retrieve all invoice items
     */
    @GetMapping
    public ResponseEntity<List<InvoiceItem>> getAllInvoiceItems() {
        List<InvoiceItem> items = invoiceItemService.getAllInvoiceItems();
        return ResponseEntity.ok(items);
    }

    /**
     * GET /api/items/{id}
     * Retrieve an invoice item by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<InvoiceItem> getInvoiceItemById(@PathVariable Long id) {
        try {
            InvoiceItem item = invoiceItemService.getInvoiceItemById(id);
            return ResponseEntity.ok(item);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * GET /api/items/invoice/{invoiceId}
     * Retrieve all items for a specific invoice
     */
    @GetMapping("/invoice/{invoiceId}")
    public ResponseEntity<List<InvoiceItem>> getItemsByInvoice(@PathVariable Long invoiceId) {
        List<InvoiceItem> items = invoiceItemService.getItemsByInvoice(invoiceId);
        return ResponseEntity.ok(items);
    }

    /**
     * POST /api/items
     * Create a new invoice item (Note: Use /api/invoices/{id}/items instead for proper hierarchy)
     */
    @PostMapping
    public ResponseEntity<InvoiceItem> createInvoiceItem(@RequestBody InvoiceItem item) {
        InvoiceItem createdItem = invoiceItemService.createInvoiceItem(item);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdItem);
    }

    /**
     * PUT /api/items/{id}
     * Update an existing invoice item
     */
    @PutMapping("/{id}")
    public ResponseEntity<InvoiceItem> updateInvoiceItem(@PathVariable Long id, @RequestBody InvoiceItem itemDetails) {
        try {
            InvoiceItem updatedItem = invoiceItemService.updateInvoiceItem(id, itemDetails);
            return ResponseEntity.ok(updatedItem);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * DELETE /api/items/{id}
     * Delete an invoice item by ID
     * Note: Use /api/invoices/{invoiceId}/items/{itemId} instead for proper hierarchy and auto-calculation
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteInvoiceItem(@PathVariable Long id) {
        try {
            invoiceItemService.deleteInvoiceItem(id);
            return ResponseEntity.noContent().build();
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
