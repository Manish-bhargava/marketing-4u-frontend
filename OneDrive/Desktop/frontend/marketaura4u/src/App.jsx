import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './App.css';
import LandingPage from './pages/LandingPage';
import Navbar from './components/Navbar';
import { AuthPage } from './pages/Signup';
import { OnboardingPage } from './pages/Onboarding';
import Dashboard from './pages/Dashboard';

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('user'); 
  return isAuthenticated ? children : <Navigate to="/auth" />;
};

const PublicRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('user');
  return isAuthenticated ? <Navigate to="/" /> : children;
};

const Navigation = () => {
  const location = useLocation();
  // Hide navbar on /auth AND /dashboard
  const hideNavbar = location.pathname === '/auth' || location.pathname.startsWith('/dashboard');

  return !hideNavbar ? <Navbar /> : null;
};

function App() {
  return (
    <BrowserRouter>
      <Toaster 
        position="top-right"
        toastOptions={{
          success: {
            style: {
              background: '#ecfdf5',
              color: '#10b981',
              border: '1px solid #10b981',
            },
          },
          error: {
            style: {
              background: '#fef2f2',
              color: '#ef4444',
              border: '1px solid #ef4444',
            },
          },
        }}
      />
      
      <Navigation />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        <Route path="/auth" element={
          <PublicRoute>
            <AuthPage />
          </PublicRoute>
        } />

        {/* FIXED: Single, correctly placed Dashboard route */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        <Route path="/onboarding" element={
          <ProtectedRoute>
            <OnboardingPage />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;