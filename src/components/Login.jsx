import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate hook
import './Login.css'; // Assuming you have the CSS file

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate(); // Initialize useNavigate hook

  async function loginUser(email, password) {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Save token (e.g., localStorage)
        localStorage.setItem('token', data.token);

        console.log('Login successful:', data);
        setError('');
        // Redirect or update UI here
        navigate('/home'); // Redirect to home page after login
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('Network error. Please try again later.');
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    loginUser(email, password);
  };

  // Handle the navigation to the signup page
  const handleRegisterRedirect = () => {
    navigate('/signup'); // Navigate to the signup page
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
            className="input-field"
          />
        </div>
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter your password"
            className="input-field"
          />
        </div>
        {error && <p className="error-message">{error}</p>}
        <button type="submit" disabled={loading} className="submit-button">
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <p className="redirect-link">
        Don't have an account? 
        <span 
          onClick={handleRegisterRedirect} 
          style={{ color: '#007bff', cursor: 'pointer' }}>
          Register here
        </span>
      </p>
    </div>
  );
}

export default Login;
