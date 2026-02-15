import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useToast } from '../contexts/ToastContext';

export default function CustomerDashboard() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToast } = useToast();

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getLoans();
      setLoans(Array.isArray(data) ? data : []);
    } catch (err) {
      const message = err.message || 'Failed to load loans';
      setError(message);
      addToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: 'badge-warning',
      approved: 'badge-success',
      rejected: 'badge-error',
      completed: 'badge-info',
    };
    return statusMap[status] || 'badge-default';
  };

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1>My Loans</h1>
          <p className="muted">View your loan applications and status</p>
        </div>
        <Link to="/apply">
          <button>+ Apply for New Loan</button>
        </Link>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading your loans...</p>
        </div>
      )}

      {!loading && loans.length === 0 && (
        <div className="empty-state card">
          <h3>No loans yet</h3>
          <p className="muted">You haven't applied for any loans yet.</p>
          <Link to="/apply">
            <button style={{ marginTop: 16 }}>Apply for your first loan</button>
          </Link>
        </div>
      )}

      {!loading && loans.length > 0 && (
        <div className="loans-grid">
          {loans.map((loan) => (
            <Link key={loan.id} to={`/loans/${loan.id}`} className="loan-card">
              <div className="loan-header">
                <h3>Loan #{loan.id}</h3>
                <span className={`badge ${getStatusBadge(loan.status)}`}>{loan.status}</span>
              </div>
              <div className="loan-details">
                <div className="loan-detail">
                  <span className="muted">Amount</span>
                  <span className="amount">${loan.amount?.toLocaleString()}</span>
                </div>
                <div className="loan-detail">
                  <span className="muted">Term</span>
                  <span>{loan.term} months</span>
                </div>
                <div className="loan-detail">
                  <span className="muted">Applied</span>
                  <span>{new Date(loan.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
