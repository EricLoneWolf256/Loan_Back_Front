import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { getFieldError } from '../utils/validators';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, token } = useContext(AuthContext);
  const nav = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    if (token) nav('/');
  }, [token, nav]);

  const validateForm = () => {
    const newErrors = {};
    if (!username) newErrors.username = 'Username is required';
    newErrors.password = getFieldError('password', password);
    setErrors(newErrors);
    return Object.values(newErrors).every((e) => !e);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await login({ username, password });
      addToast('Login successful!', 'success');
      nav('/');
    } catch (err) {
      const message = err.message || 'Login failed';
      addToast(message, 'error');
      setErrors({ submit: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <h1>Sign In</h1>
        <p className="muted" style={{ marginBottom: 24 }}>
          Enter your credentials to access your account
        </p>

        {errors.submit && <div className="error-banner">{errors.submit}</div>}

        <form onSubmit={submit}>
          <div className="form-group">
            <label className="muted">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (errors.username) setErrors({ ...errors, username: '' });
              }}
              placeholder="Enter your username"
              disabled={isSubmitting}
            />
            {errors.username && <span className="field-error">{errors.username}</span>}
          </div>

          <div className="form-group">
            <label className="muted">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: getFieldError('password', e.target.value) });
              }}
              placeholder="••••••"
              disabled={isSubmitting}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <button type="submit" disabled={isSubmitting} style={{ marginTop: 16 }}>
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="muted" style={{ marginTop: 16, textAlign: 'center' }}>
          Don't have an account?{' '}
          <Link to="/register" className="link">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
