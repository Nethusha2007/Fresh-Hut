package com.feedback.feedback.Controller.FeedbackDTOs;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class FeedbackRequest {

    @NotNull(message = "Rate cannot be null")
    @Min(value = 1, message = "Rate must be between 1 and 5")
    @Max(value = 5, message = "Rate must be between 1 and 5")
    private Integer rate;

    @NotBlank(message = "Reason cannot be empty")
    private String reason;

    @NotBlank(message = "Description cannot be empty")
    private String description;

    private String subject;

    // --- Manual Getters and Setters ---

    public Integer getRate() {
        return rate;
    }

    public void setRate(Integer rate) {
        this.rate = rate;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }
}