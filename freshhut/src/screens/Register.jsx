import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';

export default function RegisterScreen() {
  const [formData, setFormData] = useState({ fullName: '', username: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setIsLoading(true);

    try {
      await api.register(formData);

      setMessage('Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);

    } catch (err) {
      let errorMessage = 'Registration failed. Please check server status or try different details.';

      if (err.response) {
        const serverMsg = err.response.data?.message || err.response.data?.error;
        errorMessage = serverMsg || 'A user with this username/email already exists.';
      } else if (err.request) {
        errorMessage = 'Cannot connect to the Identity Service. Is the server running (8086)?';
      }

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Full height container for the Auth card/page
    <div className="d-flex align-items-center justify-content-center w-100 h-100" style={{ minHeight: '100vh' }}>

      {/* Main Card Container with Two Columns */}
      <div className="d-flex bg-white shadow-lg rounded-4 overflow-hidden" style={{ width: '900px', height: '600px' }}>

        {/* 🟢 LEFT DECORATIVE BAR (40% width) */}
        <div className="bg-brand flex-shrink-0 d-flex flex-column align-items-center justify-content-center p-5" style={{ width: '40%' }}>
          <h1 className="text-white fw-bold display-4 text-center">
            Join Us!
          </h1>
          <p className="text-white text-center mt-3">
            Create an account to start ordering delicious food.
          </p>
        </div>

        {/* 📝 RIGHT FORM CONTENT (60% width) */}
        <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center p-5">
          <div className="w-100" style={{ maxWidth: '350px' }}>
            <h2 className="text-center text-brand fw-bold mb-4">Create Account</h2>
            <p className="text-center text-muted mb-4">Join us to start ordering the best burgers!</p>

            <form onSubmit={handleRegister}>
              <div className="form-floating mb-3">
                <input type="text" className="form-control rounded-3" id="fullName" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
                <label htmlFor="fullName">Full Name</label>
              </div>

              <div className="form-floating mb-3">
                <input type="text" className="form-control rounded-3" id="username" name="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
                <label htmlFor="username">Username</label>
              </div>

              <div className="form-floating mb-3">
                <input type="email" className="form-control rounded-3" id="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <label htmlFor="email">Email</label>
              </div>

              <div className="form-floating mb-4">
                <input type="password" className="form-control rounded-3" id="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
                <label htmlFor="password">Password</label>
              </div>

              {error && <div className="alert alert-danger small">{error}</div>}
              {message && <div className="alert alert-success small">{message}</div>}

              <button type="submit" className="btn btn-brand w-100 py-3 rounded-4 fw-bold mb-3" disabled={isLoading || message}>
                {isLoading ? 'Registering...' : 'Sign Up'}
              </button>

              <p className="text-center small text-muted">Already have an account? <Link to="/login" className="text-brand text-decoration-none fw-bold">Login here.</Link></p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}