import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useToast } from '../contexts/ToastContext';

export default function LoanDetails() {
  const { id } = useParams();
  const [loan, setLoan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToast } = useToast();

  useEffect(() => {
    fetchLoan();
  }, [id]);

  const fetchLoan = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getLoanDetails(id);
      setLoan(data);
    } catch (err) {
      const message = err.message || 'Failed to load loan details';
      setError(message);
      addToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f59e0b',
      approved: '#10b981',
      rejected: '#ef4444',
      completed: '#3b82f6',
    };
    return colors[status] || '#6b7280';
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading loan details...</p>
        </div>
      </div>
    );
  }

  if (error || !loan) {
    return (
      <div className="container">
        <div className="card error-card">
          <h3>Error</h3>
          <p>{error || 'Loan not found'}</p>
          <Link to="/customer">
            <button style={{ marginTop: 16 }}>Back to Dashboard</button>
          </Link>
        </div>
      </div>
    );
  }

  const monthlyPayment = loan.amount && loan.term ? (loan.amount / loan.term).toFixed(2) : 0;

  return (
    <div className="container">
      <Link to="/customer" className="back-link">
        ← Back to Dashboard
      </Link>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="loan-header-detail">
          <div>
            <h1>Loan #{loan.id}</h1>
            <p className="muted">Application submitted {new Date(loan.createdAt).toLocaleDateString()}</p>
          </div>
          <div
            className="status-badge"
            style={{
              background: getStatusColor(loan.status),
              color: '#fff',
              padding: '8px 16px',
              borderRadius: '6px',
              fontWeight: '500',
            }}
          >
            {loan.status?.toUpperCase()}
          </div>
        </div>

        <div className="details-grid" style={{ marginTop: 32 }}>
          <div className="detail-item">
            <span className="muted">Loan Amount</span>
            <h3>${loan.amount?.toLocaleString()}</h3>
          </div>
          <div className="detail-item">
            <span className="muted">Term Length</span>
            <h3>{loan.term} months</h3>
          </div>
          <div className="detail-item">
            <span className="muted">Monthly Payment</span>
            <h3>${monthlyPayment}</h3>
          </div>
        </div>

        {loan.comments && (
          <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid #e5e7eb' }}>
            <h3>Officer Notes</h3>
            <p className="muted">{loan.comments}</p>
          </div>
        )}

        <div className="timeline" style={{ marginTop: 24 }}>
          <h3>Status Timeline</h3>
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div>
              <p className="muted">Submitted</p>
              <p>{new Date(loan.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          {loan.updatedAt && loan.updatedAt !== loan.createdAt && (
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div>
                <p className="muted">Last Updated</p>
                <p>{new Date(loan.updatedAt).toLocaleDateString()}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
