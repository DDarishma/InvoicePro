package com.invoicepro.repository;

import com.invoicepro.entity.Reminder;
import com.invoicepro.entity.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface ReminderRepository extends JpaRepository<Reminder, Long> {

    /**
     * Find all reminders for a specific invoice
     */
    List<Reminder> findByInvoice(Invoice invoice);

    /**
     * Find all reminders for a specific invoice by invoice ID
     */
    List<Reminder> findByInvoiceId(Long invoiceId);

    /**
     * Find reminders by status (e.g., PENDING, SENT, ACKNOWLEDGED, CANCELLED)
     */
    List<Reminder> findByReminderStatus(String reminderStatus);

    /**
     * Find pending reminders for a specific invoice
     */
    List<Reminder> findByInvoiceIdAndReminderStatus(Long invoiceId, String reminderStatus);

    /**
     * Find reminders scheduled for today or earlier (pending)
     */
    @Query("SELECT r FROM Reminder r WHERE r.reminderDate <= :today AND r.reminderStatus = 'PENDING'")
    List<Reminder> findPendingRemindersToSend(@Param("today") LocalDate today);

    /**
     * Find reminders due on a specific date
     */
    List<Reminder> findByReminderDate(LocalDate reminderDate);

    /**
     * Count pending reminders for an invoice
     */
    long countByInvoiceIdAndReminderStatus(Long invoiceId, String reminderStatus);
}
