import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { AuthContext } from '../App';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { setIsLoggedIn } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await api.login({ username, password });
      setIsLoggedIn(true);
      navigate('/catalog');
    } catch (err) {
      let errorMessage = 'Login failed. Please check server (Identity Service) or credentials.';

      if (err.response) {
        const serverMsg = err.response.data?.message || err.response.data?.error;
        errorMessage = serverMsg || 'Invalid username or password.';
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
            Welcome Back!
          </h1>
          <p className="text-white text-center mt-3">
            Your favorite burgers are waiting.
          </p>
        </div>

        {/* 📝 RIGHT FORM CONTENT (60% width) */}
        <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center p-5">

          <div className="w-100" style={{ maxWidth: '350px' }}>
            <h2 className="text-center text-brand fw-bold mb-4">Account Access</h2>
            <p className="text-center text-muted mb-4">Please log in to use all features.</p>

            <form onSubmit={handleLogin}>
              <div className="form-floating mb-3">
                <input type="text" className="form-control rounded-3" id="usernameInput" name="username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                <label htmlFor="usernameInput">Username</label>
              </div>
              <div className="form-floating mb-4">
                <input type="password" className="form-control rounded-3" id="passwordInput" name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <label htmlFor="passwordInput">Password</label>
              </div>

              {error && <div className="alert alert-danger small">{error}</div>}

              <button type="submit" className="btn btn-brand w-100 py-3 rounded-4 fw-bold mb-3" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
              </button>

              <p className="text-center small text-muted">Don't have an account? <Link to="/register" className="text-brand text-decoration-none fw-bold">Sign Up here.</Link></p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}