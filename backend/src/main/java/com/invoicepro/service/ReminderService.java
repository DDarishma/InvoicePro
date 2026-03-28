package com.invoicepro.service;

import com.invoicepro.dto.CreateReminderRequest;
import com.invoicepro.entity.Invoice;
import com.invoicepro.entity.Reminder;
import com.invoicepro.repository.InvoiceRepository;
import com.invoicepro.repository.ReminderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;
import java.util.NoSuchElementException;

@Service
@Transactional
public class ReminderService {

    private final ReminderRepository reminderRepository;
    private final InvoiceRepository invoiceRepository;

    public ReminderService(ReminderRepository reminderRepository, InvoiceRepository invoiceRepository) {
        this.reminderRepository = reminderRepository;
        this.invoiceRepository = invoiceRepository;
    }

    /**
     * Create a new reminder from a CreateReminderRequest DTO
     * Fetches the Invoice and sets it on the Reminder before saving
     */
    public Reminder createReminder(CreateReminderRequest request) {
        // Fetch the Invoice from database
        Invoice invoice = invoiceRepository.findById(request.getInvoiceId())
                .orElseThrow(() -> new NoSuchElementException("Invoice not found with ID: " + request.getInvoiceId()));

        // Create Reminder entity
        Reminder reminder = new Reminder();
        reminder.setReminderDate(request.getReminderDate());
        reminder.setMessage(request.getMessage());
        reminder.setReminderStatus(request.getReminderStatus() != null ? request.getReminderStatus() : "PENDING");
        reminder.setInvoice(invoice);

        // Save and return
        return reminderRepository.save(reminder);
    }

    /**
     * Create a new reminder (legacy method for backward compatibility)
     */
    public Reminder createReminder(Reminder reminder) {
        return reminderRepository.save(reminder);
    }

    /**
     * Get reminder by ID
     */
    public Reminder getReminderById(Long id) {
        return reminderRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Reminder not found with ID: " + id));
    }

    /**
     * Get all reminders
     */
    public List<Reminder> getAllReminders() {
        return reminderRepository.findAll();
    }

    /**
     * Get all reminders for a specific invoice
     */
    public List<Reminder> getRemindersByInvoice(Long invoiceId) {
        return reminderRepository.findByInvoiceId(invoiceId);
    }

    /**
     * Get pending reminders that need to be sent (scheduled for today or earlier)
     */
    public List<Reminder> getPendingRemindersToSend() {
        return reminderRepository.findPendingRemindersToSend(LocalDate.now());
    }

    /**
     * Get reminders by status
     */
    public List<Reminder> getRemindersByStatus(String status) {
        return reminderRepository.findByReminderStatus(status);
    }

    /**
     * Get pending reminders for a specific invoice
     */
    public List<Reminder> getPendingRemindersByInvoice(Long invoiceId) {
        return reminderRepository.findByInvoiceIdAndReminderStatus(invoiceId, "PENDING");
    }

    /**
     * Get reminders by date
     */
    public List<Reminder> getRemindersByDate(LocalDate date) {
        return reminderRepository.findByReminderDate(date);
    }

    /**
     * Update an existing reminder
     */
    public Reminder updateReminder(Long id, Reminder reminderDetails) {
        Reminder reminder = getReminderById(id);

        reminder.setReminderDate(reminderDetails.getReminderDate());
        reminder.setMessage(reminderDetails.getMessage());
        reminder.setReminderStatus(reminderDetails.getReminderStatus());

        return reminderRepository.save(reminder);
    }

    /**
     * Mark a reminder as sent
     */
    public Reminder markReminderAsSent(Long id) {
        Reminder reminder = getReminderById(id);
        reminder.setReminderStatus("SENT");
        return reminderRepository.save(reminder);
    }

    /**
     * Delete a reminder by ID
     */
    public void deleteReminder(Long id) {
        Reminder reminder = getReminderById(id);
        reminderRepository.delete(reminder);
    }

    /**
     * Count pending reminders for an invoice
     */
    public long countPendingRemindersByInvoice(Long invoiceId) {
        return reminderRepository.countByInvoiceIdAndReminderStatus(invoiceId, "PENDING");
    }
}
