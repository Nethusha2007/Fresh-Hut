package com.feedback.feedback.Controller.FeedbackDTOs;

import lombok.Data;

@Data
public class UpdateRequest {
    private String description;
    private int rate;
    private String reason;
}