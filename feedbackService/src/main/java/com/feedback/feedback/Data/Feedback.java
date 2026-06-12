package com.feedback.feedback.Data;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "feedback")
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private Integer rate;
    private String reason;

    @Column(length = 1000)
    private String description;

    private String subject;

    private LocalDateTime createdAt = LocalDateTime.now();

    // No-Args Constructor (Required by JPA)
    public Feedback() {}

    // Custom Constructor (For saving new feedback)
    public Feedback(Long userId, Integer rate, String reason, String description, String subject) {
        this.userId = userId;
        this.rate = rate;
        this.reason = reason;
        this.description = description;
        this.subject = subject;
        this.createdAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Integer getRate() { return rate; }
    public void setRate(Integer rate) { this.rate = rate; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}