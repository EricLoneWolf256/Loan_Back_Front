import React, { useContext } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export function Layout({ children }) {
  const { user, logout, token } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthPage = ['/login', '/register', '/'].includes(location.pathname);

  if (!token || isAuthPage) {
    return children;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isCustomer = user?.role === 'customer';
  const isOfficer = user?.role === 'officer';

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand">
            <h2>LoanHub</h2>
          </div>
          <div className="navbar-menu">
            <div className="navbar-links">
              {isCustomer && (
                <>
                  <Link to="/customer" className={location.pathname === '/customer' ? 'active' : ''}>
                    Dashboard
                  </Link>
                  <Link to="/apply" className={location.pathname === '/apply' ? 'active' : ''}>
                    Apply Loan
                  </Link>
                </>
              )}
              {isOfficer && (
                <>
                  <Link to="/officer" className={location.pathname === '/officer' ? 'active' : ''}>
                    Dashboard
                  </Link>
                </>
              )}
            </div>
            <div className="navbar-user">
              <span className="user-email">{user?.email}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main>{children}</main>
    </>
  );
}
