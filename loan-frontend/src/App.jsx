import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CustomerDashboard from './pages/CustomerDashboard';
import LoanOfficerDashboard from './pages/LoanOfficerDashboard';
import ApplyLoan from './pages/ApplyLoan';
import LoanDetails from './pages/LoanDetails';
import './index.css';

function PrivateRoute({ children }) {
  const { token } = React.useContext(AuthContext);
  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <ToastProvider>
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/customer"
                  element={
                    <PrivateRoute>
                      <CustomerDashboard />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/officer"
                  element={
                    <PrivateRoute>
                      <LoanOfficerDashboard />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/apply"
                  element={
                    <PrivateRoute>
                      <ApplyLoan />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/loans/:id"
                  element={
                    <PrivateRoute>
                      <LoanDetails />
                    </PrivateRoute>
                  }
                />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </Layout>
          </Router>
        </ToastProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;