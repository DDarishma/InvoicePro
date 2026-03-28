package com.invoicepro.repository;

import com.invoicepro.entity.Invoice;
import com.invoicepro.entity.Client;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long> {

    /**
     * Find invoices by status (e.g., DRAFT, SENT, PAID, OVERDUE, CANCELLED)
     */
    List<Invoice> findByStatus(String status);

    /**
     * Find invoices by client
     */
    List<Invoice> findByClient(Client client);

    /**
     * Find invoices by client ID
     */
    List<Invoice> findByClientId(Long clientId);

    /**
     * Find invoice by invoice number (unique)
     */
    Optional<Invoice> findByInvoiceNumber(String invoiceNumber);

    /**
     * Find unpaid invoices
     */
    List<Invoice> findByPaidFalse();

    /**
     * Find paid invoices
     */
    List<Invoice> findByPaidTrue();

    /**
     * Find overdue invoices (due date before today and unpaid)
     */
    @Query("SELECT i FROM Invoice i WHERE i.dueDate < :today AND i.paid = false")
    List<Invoice> findOverdueInvoices(@Param("today") LocalDate today);

    /**
     * Find invoices due within a date range
     */
    List<Invoice> findByDueDateBetween(LocalDate startDate, LocalDate endDate);

    /**
     * Find invoices issued within a date range
     */
    List<Invoice> findByIssueDateBetween(LocalDate startDate, LocalDate endDate);

    /**
     * Check if invoice number already exists
     */
    boolean existsByInvoiceNumber(String invoiceNumber);
}
