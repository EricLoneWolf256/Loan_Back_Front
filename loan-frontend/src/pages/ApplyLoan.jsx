import React, { useState, useContext } from 'react';
import { api } from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { getFieldError } from '../utils/validators';

export default function ApplyLoan() {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    requested_amount: '',
    loan_term_months: '',
    loan_type: 'personal',
    purpose: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const nav = useNavigate();
  const { addToast } = useToast();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.requested_amount) newErrors.requested_amount = 'Amount is required';
    if (!formData.loan_term_months) newErrors.loan_term_months = 'Term is required';
    if (!formData.purpose) newErrors.purpose = 'Purpose is required';

    setErrors(newErrors);
    return Object.values(newErrors).every((e) => !e);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (!user) {
      addToast('You must be logged in to apply', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        applicant_id: user.id,
        loan_type: formData.loan_type,
        requested_amount: parseFloat(formData.requested_amount),
        loan_term_months: parseInt(formData.loan_term_months),
        purpose: formData.purpose
      };

      const loan = await api.applyLoan(payload);
      addToast('Loan application submitted successfully!', 'success');
      nav(`/customer`);
    } catch (err) {
      const message = err.message || 'Application failed';
      addToast(message, 'error');
      setErrors({ submit: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <Link to="/customer" className="back-link">
          ← Back to Dashboard
        </Link>

        <h1 style={{ marginTop: 16 }}>Apply for a Loan</h1>
        <p className="muted">Fill in the details below to apply for a new loan</p>

        {errors.submit && <div className="error-banner">{errors.submit}</div>}

        <form onSubmit={submit}>
          <div className="form-group">
            <label className="muted">Loan Type</label>
            <select name="loan_type" value={formData.loan_type} onChange={handleChange} disabled={isSubmitting}>
              <option value="personal">Personal</option>
              <option value="mortgage">Mortgage</option>
              <option value="auto">Auto</option>
              <option value="student">Student</option>
              <option value="business">Business</option>
              <option value="education">Education</option>
            </select>
          </div>

          <div className="form-group">
            <label className="muted">Loan Amount ($)</label>
            <input
              type="number"
              step="0.01"
              name="requested_amount"
              value={formData.requested_amount}
              onChange={handleChange}
              placeholder="e.g., 50000"
              disabled={isSubmitting}
            />
            {errors.requested_amount && <span className="field-error">{errors.requested_amount}</span>}
          </div>

          <div className="form-group">
            <label className="muted">Loan Term (months)</label>
            <input
              type="number"
              name="loan_term_months"
              value={formData.loan_term_months}
              onChange={handleChange}
              placeholder="e.g., 24"
              disabled={isSubmitting}
            />
            {errors.loan_term_months && <span className="field-error">{errors.loan_term_months}</span>}
          </div>

          <div className="form-group">
            <label className="muted">Purpose</label>
            <textarea
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
              placeholder="Describe the purpose of the loan..."
              disabled={isSubmitting}
              rows={3}
            />
            {errors.purpose && <span className="field-error">{errors.purpose}</span>}
          </div>

          <button type="submit" disabled={isSubmitting} style={{ marginTop: 24 }}>
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>
      </div>
    </div>
  );
}
