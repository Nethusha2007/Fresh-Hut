package com.feedback.feedback.Service;

import com.feedback.feedback.Controller.FeedbackDTOs.FeedbackRequest;
import com.feedback.feedback.Controller.FeedbackDTOs.FeedbackResponse;
import com.feedback.feedback.Data.Feedback;
import com.feedback.feedback.Data.FeedbackRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;

    public FeedbackService(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    public FeedbackResponse submitNewFeedback(Long userId, FeedbackRequest request) {
        // FIX: Using Constructor instead of Builder
        Feedback feedback = new Feedback(
                userId,
                request.getRate(),
                request.getReason(),
                request.getDescription(),
                request.getSubject()
        );

        Feedback savedFeedback = feedbackRepository.save(feedback);
        return mapToResponse(savedFeedback);
    }

    public List<FeedbackResponse> getFeedbackByUserId(Long userId) {
        List<Feedback> feedbacks = feedbackRepository.findByUserId(userId);
        return feedbacks.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // FIX: Using Manual Setters
    private FeedbackResponse mapToResponse(Feedback feedback) {
        FeedbackResponse response = new FeedbackResponse();
        response.setId(feedback.getId());
        response.setUserId(feedback.getUserId());
        response.setRate(feedback.getRate());
        response.setReason(feedback.getReason());
        response.setDescription(feedback.getDescription());
        response.setSubject(feedback.getSubject());
        response.setCreatedAt(feedback.getCreatedAt());
        response.setStatus("COMPLETED");
        return response;
    }
}