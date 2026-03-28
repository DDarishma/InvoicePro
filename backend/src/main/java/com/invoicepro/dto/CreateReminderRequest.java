package com.invoicepro.dto;

import java.time.LocalDate;

/**
 * Data Transfer Object for creating a new reminder
 * Accepts invoiceId instead of a full Invoice object for simplicity
 */
public class CreateReminderRequest {

    private Long invoiceId;
    private LocalDate reminderDate;
    private String message;
    private String reminderStatus;

    // Constructors
    public CreateReminderRequest() {
    }

    public CreateReminderRequest(Long invoiceId, LocalDate reminderDate, String message, String reminderStatus) {
        this.invoiceId = invoiceId;
        this.reminderDate = reminderDate;
        this.message = message;
        this.reminderStatus = reminderStatus;
    }

    // Getters and Setters
    public Long getInvoiceId() {
        return invoiceId;
    }

    public void setInvoiceId(Long invoiceId) {
        this.invoiceId = invoiceId;
    }

    public LocalDate getReminderDate() {
        return reminderDate;
    }

    public void setReminderDate(LocalDate reminderDate) {
        this.reminderDate = reminderDate;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getReminderStatus() {
        return reminderStatus;
    }

    public void setReminderStatus(String reminderStatus) {
        this.reminderStatus = reminderStatus;
    }
}
