import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useToast } from '../contexts/ToastContext';

export default function LoanOfficerDashboard() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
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

  const updateLoanStatus = async (loanId, newStatus) => {
    try {
      await api.updateLoanStatus(loanId, newStatus);
      addToast(`Loan status updated to ${newStatus}`, 'success');
      fetchLoans();
    } catch (err) {
      addToast(err.message || 'Failed to update status', 'error');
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

  const pendingCount = loans.filter((l) => l.status === 'pending').length;
  const approvedCount = loans.filter((l) => l.status === 'approved').length;
  const rejectedCount = loans.filter((l) => l.status === 'rejected').length;

  return (
    <div className="container">
      <h1>Loan Officer Dashboard</h1>
      <p className="muted">Review and manage loan applications</p>

      {error && <div className="error-banner">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{pendingCount}</h3>
          <p className="muted">Pending Review</p>
        </div>
        <div className="stat-card">
          <h3>{approvedCount}</h3>
          <p className="muted">Approved</p>
        </div>
        <div className="stat-card">
          <h3>{rejectedCount}</h3>
          <p className="muted">Rejected</p>
        </div>
      </div>

      <div className="filter-section" style={{ marginTop: 32 }}>
        <h3>Filter by Status</h3>
        <div className="filter-buttons">
          {['all', 'pending', 'approved', 'rejected', 'completed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`filter-btn ${filterStatus === status ? 'active' : ''}`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading loans...</p>
        </div>
      )}

      {!loading && loans.length === 0 && (
        <div className="empty-state card" style={{ marginTop: 24 }}>
          <h3>No loans found</h3>
          <p className="muted">There are no loans in the system to review.</p>
        </div>
      )}

      {!loading && loans.length > 0 && (
        <div className="loans-table" style={{ marginTop: 24 }}>
          <table>
            <thead>
              <tr>
                <th>Loan ID</th>
                <th>Amount</th>
                <th>Term</th>
                <th>Status</th>
                <th>Applied</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loans
                .filter(loan => filterStatus === 'all' || loan.status === filterStatus)
                .map((loan) => (
                  <tr key={loan.id}>
                    <td>
                      <Link to={`/loans/${loan.id}`} className="loan-link">
                        #{loan.id}
                      </Link>
                    </td>
                    <td>${loan.amount?.toLocaleString()}</td>
                    <td>{loan.term} mo</td>
                    <td>
                      <span className={`badge ${getStatusBadge(loan.status)}`}>{loan.status}</span>
                    </td>
                    <td>{new Date(loan.createdAt).toLocaleDateString()}</td>
                    <td>
                      {loan.status === 'pending' && (
                        <div className="action-buttons">
                          <button
                            className="btn-small approve"
                            onClick={() => updateLoanStatus(loan.id, 'approved')}
                          >
                            Approve
                          </button>
                          <button
                            className="btn-small reject"
                            onClick={() => updateLoanStatus(loan.id, 'rejected')}
                          >
                            Reject
                          </button>
                        </div>
                      )}
                      {loan.status !== 'pending' && (
                        <span className="muted text-small">No actions</span>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          {loans.filter(loan => filterStatus === 'all' || loan.status === filterStatus).length === 0 && (
            <div className="empty-state" style={{ padding: '24px', textAlign: 'center' }}>
              <p className="muted">No loans found with status: {filterStatus}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
