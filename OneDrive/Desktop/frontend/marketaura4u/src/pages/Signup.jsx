import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup, login } from '../api';
import toast from 'react-hot-toast';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 flex items-center justify-center px-6 overflow-hidden relative">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-[10%] -left-[5%] w-[65%] h-[65%] bg-blue-500 rounded-full blur-[110px] opacity-40 animate-drift"></div>
        <div className="absolute -bottom-[10%] -right-[5%] w-[65%] h-[65%] bg-indigo-500 rounded-full blur-[110px] opacity-40 animate-drift-slow"></div>
        <div className="absolute top-[20%] -left-[10%] w-[40%] h-[40%] bg-blue-400 rounded-full blur-[90px] opacity-30 animate-drift-alt"></div>
      </div>

      <div className="z-10 w-full max-w-md">
        <div className="bg-white/90 backdrop-blur-sm border border-slate-100 p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/60">
          <div className="mb-8 text-left">
            <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">{title}</h1>
            <p className="text-slate-500 font-medium text-sm">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return "";
    return re.test(email) ? "" : "Please enter a valid email address.";
  };

  useEffect(() => {
    if (email) setEmailError(validateEmail(email));
    else setEmailError('');
  }, [email]);

  const handleAuth = async (e) => {
    e.preventDefault();
    
    const error = validateEmail(email);
    if (error) {
      setEmailError(error);
      toast.error("Please fix the errors before submitting", { position: "top-center" });
      return;
    }

    setLoading(true);
    try {
      const res = isLogin 
        ? await login({ email, password }) 
        : await signup({ email, password });

      if (res.data.status === 200) {
        toast.success(res.data.message || "Success!", { position: "top-center" });
        localStorage.setItem('user', JSON.stringify(res.data.data));
        
        if (res.data.data.onboardingCompleted) {
          navigate('/dashboard');
        } else {
          navigate('/onboarding');
        }
      } else {
        toast.error(res.data.message || "Something went wrong", { position: "top-center" });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Auth Error", { position: "top-center" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout 
      title={isLogin ? "Welcome Back" : "Start Growing"} 
      subtitle={isLogin ? "Access your AI dashboard" : "Join 2,000+ marketers"}
    >
      <form onSubmit={handleAuth} className="text-left">
        <div className="mb-5">
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Email</label>
          <div className="relative">
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com" 
              className={`w-full px-5 py-4 bg-slate-50 border rounded-2xl outline-none transition-all font-medium ${
                emailError ? 'border-red-500 ring-2 ring-red-500/10' : 'border-slate-100 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500'
              }`} 
              required
            />
          </div>
          {emailError && (
            <div className="flex items-center gap-1.5 mt-2 ml-1 text-red-500 animate-in fade-in slide-in-from-top-1">
              <AlertCircle size={14} />
              <span className="text-[11px] font-bold leading-none">{emailError}</span>
            </div>
          )}
        </div>

        <div className="mb-8">
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Password</label>
          <div className="relative">
            <input 
              type={showPassword ? "text" : "password"} 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium" 
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>
        
        <button 
          disabled={loading || emailError}
          type="submit" 
          className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 shadow-xl shadow-blue-100 active:scale-95 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
             <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Processing...</span>
             </div>
          ) : (isLogin ? "Sign In" : "Create Account")}
        </button>
        
        <button 
          type="button" 
          onClick={() => {
            setIsLogin(!isLogin);
            setEmailError('');
          }} 
          className="w-full mt-6 text-sm text-blue-600 font-bold hover:underline text-center transition-all"
        >
          {isLogin ? "New here? Create one free" : "Already using Aura? Sign in"}
        </button>
      </form>
    </AuthLayout>
  );
};