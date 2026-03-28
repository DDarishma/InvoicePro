package com.invoicepro.controller;

import com.invoicepro.dto.CreateReminderRequest;
import com.invoicepro.entity.Reminder;
import com.invoicepro.service.ReminderService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/reminders")
public class ReminderController {

    private final ReminderService reminderService;

    public ReminderController(ReminderService reminderService) {
        this.reminderService = reminderService;
    }

    /**
     * GET /api/reminders
     * Retrieve all reminders
     */
    @GetMapping
    public ResponseEntity<List<Reminder>> getAllReminders() {
        List<Reminder> reminders = reminderService.getAllReminders();
        return ResponseEntity.ok(reminders);
    }

    /**
     * GET /api/reminders/{id}
     * Retrieve a reminder by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<Reminder> getReminderById(@PathVariable Long id) {
        try {
            Reminder reminder = reminderService.getReminderById(id);
            return ResponseEntity.ok(reminder);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * GET /api/reminders/invoice/{invoiceId}
     * Retrieve all reminders for a specific invoice
     */
    @GetMapping("/invoice/{invoiceId}")
    public ResponseEntity<List<Reminder>> getRemindersByInvoice(@PathVariable Long invoiceId) {
        List<Reminder> reminders = reminderService.getRemindersByInvoice(invoiceId);
        return ResponseEntity.ok(reminders);
    }

    /**
     * GET /api/reminders/status/{status}
     * Retrieve reminders by status (PENDING, SENT, ACKNOWLEDGED, CANCELLED)
     */
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Reminder>> getRemindersByStatus(@PathVariable String status) {
        List<Reminder> reminders = reminderService.getRemindersByStatus(status);
        return ResponseEntity.ok(reminders);
    }

    /**
     * GET /api/reminders/pending/invoice/{invoiceId}
     * Retrieve pending reminders for a specific invoice
     */
    @GetMapping("/pending/invoice/{invoiceId}")
    public ResponseEntity<List<Reminder>> getPendingRemindersByInvoice(@PathVariable Long invoiceId) {
        List<Reminder> reminders = reminderService.getPendingRemindersByInvoice(invoiceId);
        return ResponseEntity.ok(reminders);
    }

    /**
     * GET /api/reminders/pending-to-send
     * Retrieve pending reminders that need to be sent (scheduled for today or earlier)
     */
    @GetMapping("/pending-to-send")
    public ResponseEntity<List<Reminder>> getPendingRemindersToSend() {
        List<Reminder> reminders = reminderService.getPendingRemindersToSend();
        return ResponseEntity.ok(reminders);
    }

    /**
     * POST /api/reminders
     * Create a new reminder
     * Request body: { "invoiceId": 1, "reminderDate": "2026-03-27", "message": "Pay invoice", "reminderStatus": "PENDING" }
     */
    @PostMapping
    public ResponseEntity<Reminder> createReminder(@RequestBody CreateReminderRequest request) {
        Reminder createdReminder = reminderService.createReminder(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdReminder);
    }

    /**
     * PUT /api/reminders/{id}
     * Update an existing reminder
     */
    @PutMapping("/{id}")
    public ResponseEntity<Reminder> updateReminder(@PathVariable Long id, @RequestBody Reminder reminderDetails) {
        try {
            Reminder updatedReminder = reminderService.updateReminder(id, reminderDetails);
            return ResponseEntity.ok(updatedReminder);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * PUT /api/reminders/{id}/send
     * Mark a reminder as sent
     */
    @PutMapping("/{id}/send")
    public ResponseEntity<Reminder> markReminderAsSent(@PathVariable Long id) {
        try {
            Reminder reminder = reminderService.markReminderAsSent(id);
            return ResponseEntity.ok(reminder);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * DELETE /api/reminders/{id}
     * Delete a reminder by ID
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReminder(@PathVariable Long id) {
        try {
            reminderService.deleteReminder(id);
            return ResponseEntity.noContent().build();
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
