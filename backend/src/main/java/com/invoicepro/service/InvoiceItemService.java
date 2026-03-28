package com.invoicepro.service;

import com.invoicepro.entity.InvoiceItem;
import com.invoicepro.repository.InvoiceItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.NoSuchElementException;

@Service
@Transactional
public class InvoiceItemService {

    private final InvoiceItemRepository invoiceItemRepository;

    public InvoiceItemService(InvoiceItemRepository invoiceItemRepository) {
        this.invoiceItemRepository = invoiceItemRepository;
    }

    /**
     * Create a new invoice item
     */
    public InvoiceItem createInvoiceItem(InvoiceItem item) {
        item.calculateAmount();
        return invoiceItemRepository.save(item);
    }

    /**
     * Get invoice item by ID
     */
    public InvoiceItem getInvoiceItemById(Long id) {
        return invoiceItemRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Invoice item not found with ID: " + id));
    }

    /**
     * Get all invoice items
     */
    public List<InvoiceItem> getAllInvoiceItems() {
        return invoiceItemRepository.findAll();
    }

    /**
     * Get all items for a specific invoice
     */
    public List<InvoiceItem> getItemsByInvoice(Long invoiceId) {
        return invoiceItemRepository.findByInvoiceId(invoiceId);
    }

    /**
     * Update an existing invoice item
     */
    public InvoiceItem updateInvoiceItem(Long id, InvoiceItem itemDetails) {
        InvoiceItem item = getInvoiceItemById(id);

        item.setDescription(itemDetails.getDescription());
        item.setQuantity(itemDetails.getQuantity());
        item.setUnitPrice(itemDetails.getUnitPrice());
        item.calculateAmount();

        return invoiceItemRepository.save(item);
    }

    /**
     * Delete an invoice item by ID
     */
    public void deleteInvoiceItem(Long id) {
        InvoiceItem item = getInvoiceItemById(id);
        invoiceItemRepository.delete(item);
    }

    /**
     * Count items in an invoice
     */
    public long countItemsByInvoice(Long invoiceId) {
        return invoiceItemRepository.countByInvoiceId(invoiceId);
    }
}
