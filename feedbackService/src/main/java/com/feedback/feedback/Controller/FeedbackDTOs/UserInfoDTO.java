package com.feedback.feedback.Controller.FeedbackDTOs;

import lombok.Data;

@Data
public class UserInfoDTO {
    private Long id;
    private String fullName;
    private String email;
}