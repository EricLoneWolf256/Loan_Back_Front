import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function Home() {
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Auto-redirect if already logged in
  React.useEffect(() => {
    if (token && user) {
      if (user.role === 'customer') {
        navigate('/customer');
      } else if (user.role === 'officer') {
        navigate('/officer');
      }
    }
  }, [token, user, navigate]);

  return (
    <div className="container home-container">
      <div className="home-hero">
        <h1>LoanHub</h1>
        <p>Fast, Simple, and Secure Loan Management</p>
        <p className="muted">Apply for loans and manage your finances with ease</p>

        <div className="home-actions" style={{ marginTop: 32 }}>
          <button onClick={() => navigate('/login')}>Sign in</button>
          <button
            onClick={() => navigate('/register')}
            style={{
              background: 'var(--muted)',
              marginLeft: 12,
            }}
          >
            Create account
          </button>
        </div>
      </div>

      <div className="features-grid" style={{ marginTop: 64 }}>
        <div className="feature-card">
          <h3>Quick Application</h3>
          <p className="muted">Apply for a loan in minutes with our simple form</p>
        </div>
        <div className="feature-card">
          <h3>Real-time Updates</h3>
          <p className="muted">Track your loan status instantly</p>
        </div>
        <div className="feature-card">
          <h3>Secure & Safe</h3>
          <p className="muted">Your data is protected with industry-standard security</p>
        </div>
      </div>
    </div>
  );
}
