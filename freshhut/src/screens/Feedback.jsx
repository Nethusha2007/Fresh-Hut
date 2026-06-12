// src/screens/Feedback.jsx

import React, { useEffect, useState, useContext } from 'react';
import { api } from '../services/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar as fasStar } from '@fortawesome/free-solid-svg-icons';
import { AuthContext } from '../App';

// Helper to render static stars (for display)
const renderStars = (rating, size = 'lg') => {
  return Array(5).fill(0).map((_, i) => (
    <FontAwesomeIcon
      key={i}
      icon={fasStar}
      className={`star-icon ${i < rating ? 'active' : 'muted'}`}
      size={size}
      style={{ marginRight: '2px' }}
    />
  ));
};

// Component for Interactive Star Rating Input
const StarRatingInput = ({ rating, setRating }) => {
  return (
    <div className="mb-2">
      {Array(5).fill(0).map((_, i) => (
        <FontAwesomeIcon
          key={i}
          icon={fasStar}
          className={`star-icon clickable ${i < rating ? 'active' : 'muted'}`}
          size="lg"
          style={{ marginRight: '2px', cursor: 'pointer', transition: '0.2s' }}
          onClick={() => setRating(i + 1)}
        />
      ))}
    </div>
  );
};

export default function FeedbackScreen() {
  const { isLoggedIn } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: '',
    subject: '',
    reason: '' // Initial state for reason
  });
  const [message, setMessage] = useState(null);

  const fetchReviews = () => {
    setLoading(true);
    api.getMyFeedback()
      .then(data => {
        setReviews(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        setLoading(false);
        setReviews([]);
        console.error('Feedback Service (8088) failed. Using mock data.', err);
      });
  };

  useEffect(() => {
    fetchReviews();
  }, [isLoggedIn]);

  const handleReviewChange = (e) => {
    setReviewForm({ ...reviewForm, [e.target.name]: e.target.value });
  };

  const handleRatingChange = (newRating) => {
    setReviewForm({ ...reviewForm, rating: newRating });
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setMessage(null);

    const feedbackPayload = {
      rate: reviewForm.rating,
      description: reviewForm.comment,
      reason: reviewForm.reason, // Sent from the select dropdown
      subject: reviewForm.subject,
    };

    if (!isLoggedIn) {
      setMessage({ type: 'danger', text: 'You must be logged in to submit feedback.' });
      setTimeout(() => setMessage(null), 5000);
      return;
    }

    try {
      await api.postReview(feedbackPayload);
      setMessage({ type: 'success', text: 'Feedback submitted successfully!' });
      setReviewForm({ rating: 5, comment: '', subject: '', reason: '' });
      fetchReviews();
      setTimeout(() => setMessage(null), 5000);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to submit feedback. Check the data requirements.';
      setMessage({ type: 'danger', text: msg });
      setTimeout(() => setMessage(null), 5000);
    }
  };

  return (
    <div className="p-4">
      <h2 className="fw-bold mb-4 text-brand">Customer Feedback</h2>
      <p className="text-muted">Reviews from the Feedback Microservice (8088).</p>
      <hr className="mb-4" />

      {message && (
        <div className={`alert alert-${message.type} small mb-4`}>
          {message.text}
        </div>
      )}

      {loading ? (
        <p>Loading reviews...</p>
      ) : (
        <>
          <h3 className="fw-bold mb-3">Your Reviews</h3>
          {Array.isArray(reviews) && reviews.length > 0 ? (
            <div className="row g-4 mb-5">
              {reviews.map(review => (
                <div key={review.id} className="col-md-6">
                  <div className="review-card p-4 border rounded-3 bg-white shadow-sm">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h5 className="fw-bold m-0 text-dark">{review.userName || 'Anonymous User'}</h5>
                        <p className="text-muted small mb-1">{review.subject || 'General Feedback'}</p>
                      </div>
                      <div className="text-end">
                        {renderStars(review.rate || 5, 'sm')}
                        <p className="small text-muted mb-0">{review.reason || 'Service Review'}</p>
                      </div>
                    </div>
                    <p className="mb-0 text-secondary">{review.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted w-100">You have not submitted any reviews yet.</p>
          )}
        </>
      )}

      {/* NEW TWO-COLUMN SUBMISSION PANEL */}
      <h3 className="fw-bold mb-3 text-brand mt-5">Submit New Feedback</h3>

      <div className="d-flex bg-white shadow-lg rounded-4 overflow-hidden" style={{ width: '900px', height: 'auto', minHeight: '550px' }}>

        {/* 🟢 LEFT DECORATIVE BAR (40% width) */}
        <div className="bg-brand flex-shrink-0 d-flex flex-column align-items-center justify-content-center p-5" style={{ width: '40%' }}>
          <h1 className="text-white fw-bold display-4 text-center">
            Tell Us How We Did!
          </h1>
          <p className="text-white text-center mt-3">
            Your feedback helps us improve our service quality.
          </p>
        </div>

        {/* 📝 RIGHT FORM CONTENT (60% width) */}
        <div className="flex-grow-1 p-5 d-flex align-items-center">

          {isLoggedIn ? (
            <form onSubmit={handleSubmitReview} className="w-100">
              <div className="mb-3">
                <label htmlFor="rating" className="form-label fw-bold">Rating</label>
                <StarRatingInput rating={reviewForm.rating} setRating={handleRatingChange} />
              </div>

              {/* INPUT: Subject */}
              <div className="mb-3">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input type="text" name="subject" id="subject" className="form-control" value={reviewForm.subject} onChange={handleReviewChange} required />
              </div>

              {/* ⚡ UPDATED: Reason/Category is now a SELECT dropdown */}
              <div className="mb-3">
                <label htmlFor="reason" className="form-label">Reason/Category</label>
                <select name="reason" id="reason" className="form-select" value={reviewForm.reason} onChange={handleReviewChange} required>
                  <option value="" disabled>Select a Reason</option>
                  <option value="Quality">Product Quality</option>
                  <option value="Delivery">Delivery Speed/Issue</option>
                  <option value="Service">Customer Service</option>
                  <option value="Bug">Website/App Bug</option>
                  <option value="Other">Other Feedback</option>
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="comment" className="form-label">Comment/Description</label>
                <textarea name="comment" id="comment" className="form-control" rows="3" value={reviewForm.comment} onChange={handleReviewChange} required></textarea>
              </div>

              <button type="submit" className="btn btn-brand rounded-pill w-100 mt-3">Submit Review</button>
            </form>
          ) : (
            <div className="alert bg-brand-light text-brand text-center w-100" role="alert">
              <p className="mb-0">Please log in to submit a new review.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}