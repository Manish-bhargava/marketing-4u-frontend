import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout as logoutApi } from '../api';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = async () => {
    try {
      await logoutApi();
      localStorage.removeItem('user');
      navigate('/auth');
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <nav className="w-full bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-xl font-extrabold tracking-tight text-blue-600">
          marketaura4u
        </Link>

        <div className="flex items-center gap-4">
          {user ? (
            <button 
              onClick={handleLogout}
              className="text-sm font-bold text-red-500 hover:bg-red-50 px-4 py-2 rounded-full transition-all cursor-pointer"
            >
              Logout
            </button>
          ) : (
            <>
              <button onClick={() => navigate('/auth')} className="text-sm font-bold text-slate-700">Log in</button>
              <button onClick={() => navigate('/auth')} className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-bold">Get Started</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;