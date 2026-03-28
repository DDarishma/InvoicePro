package com.invoicepro.repository;

import com.invoicepro.entity.InvoiceItem;
import com.invoicepro.entity.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface InvoiceItemRepository extends JpaRepository<InvoiceItem, Long> {

    /**
     * Find all items for a specific invoice
     */
    List<InvoiceItem> findByInvoice(Invoice invoice);

    /**
     * Find all items for a specific invoice by invoice ID
     */
    List<InvoiceItem> findByInvoiceId(Long invoiceId);

    /**
     * Count items in an invoice
     */
    long countByInvoiceId(Long invoiceId);
}
