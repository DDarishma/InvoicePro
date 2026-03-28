package com.invoicepro.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import com.fasterxml.jackson.annotation.JsonBackReference;
import java.time.LocalDate;

@Entity
@Table(name = "reminders")
public class Reminder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Reminder date is required")
    @Column(nullable = false)
    private LocalDate reminderDate;

    @NotBlank(message = "Message is required")
    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    @Column(length = 20)
    private String reminderStatus; // PENDING, SENT, ACKNOWLEDGED, CANCELLED

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "invoice_id", nullable = false)
    @JsonBackReference(value = "invoice-reminders")
    private Invoice invoice;

    // Constructors
    public Reminder() {
    }

    public Reminder(LocalDate reminderDate, String message, Invoice invoice) {
        this.reminderDate = reminderDate;
        this.message = message;
        this.reminderStatus = "PENDING";
        this.invoice = invoice;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public Invoice getInvoice() {
        return invoice;
    }

    public void setInvoice(Invoice invoice) {
        this.invoice = invoice;
    }

    // toString
    @Override
    public String toString() {
        return "Reminder{" +
                "id=" + id +
                ", reminderDate=" + reminderDate +
                ", message='" + message + '\'' +
                ", reminderStatus='" + reminderStatus + '\'' +
                '}';
    }
}
