package com.feedback.feedback.Controller;

import com.feedback.feedback.Controller.FeedbackDTOs.FeedbackRequest;
import com.feedback.feedback.Controller.FeedbackDTOs.FeedbackResponse;
import com.feedback.feedback.Service.FeedbackService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
// Removed @RequestMapping("/") from the class level
public class FeedbackController {

    private final Handler requestHandler;

    public FeedbackController(FeedbackService feedbackService) {
        this.requestHandler = new Handler(feedbackService);
    }

    // New Endpoint: POST http://localhost:8088/feedback/feedback
    @PostMapping("/feedback")
    public ResponseEntity<FeedbackResponse> submitFeedback(
            @RequestHeader("X-User-Id") Long userId,
            @Valid @RequestBody FeedbackRequest request) {

        return requestHandler.submitFeedback(userId, request);
    }

    // New Endpoint: GET http://localhost:8088/feedback/feedback/my-feedback
    @GetMapping("/feedback/my-feedback")
    public ResponseEntity<List<FeedbackResponse>> getMyFeedback(
            @RequestHeader("X-User-Id") Long userId) {

        return requestHandler.getMyFeedback(userId);
    }

    private static class Handler {

        private final FeedbackService feedbackService;

        public Handler(FeedbackService feedbackService) {
            this.feedbackService = feedbackService;
        }

        public ResponseEntity<FeedbackResponse> submitFeedback(
                Long userId,
                FeedbackRequest request) {

            if (userId == null || userId <= 0) {
                return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
            }

            FeedbackResponse response = feedbackService.submitNewFeedback(userId, request);
            return new ResponseEntity<>(response, HttpStatus.CREATED);
        }

        public ResponseEntity<List<FeedbackResponse>> getMyFeedback(
                Long userId) {

            if (userId == null || userId <= 0) {
                return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
            }

            List<FeedbackResponse> feedbacks = feedbackService.getFeedbackByUserId(userId);
            return new ResponseEntity<>(feedbacks, HttpStatus.OK);
        }
    }
}