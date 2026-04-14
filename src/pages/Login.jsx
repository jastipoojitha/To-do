import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields.');
      return;
    }

    const { success, error: authError } = login(formData.email, formData.password);
    if (success) {
      navigate('/dashboard');
    } else {
      setError(authError);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg px-4">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-sm border border-border">
         <div className="mb-10 text-center">
            <h1 className="text-3xl font-extrabold text-slate-900 leading-tight">Daily To Dos</h1>
            <p className="text-slate-500 mt-2 text-sm font-medium">Welcome back, productivity lead.</p>
         </div>

         {error && <div className="mb-6 p-4 bg-danger-bg text-danger text-sm rounded-lg font-medium">{error}</div>}

         <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
               <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">EMAIL ADDRESS</label>
               <input 
                 autoFocus
                 name="email"
                 type="email" 
                 value={formData.email} onChange={handleChange}
                 placeholder="name@focused-editorial.com"
                 className="w-full p-4 bg-bg rounded-lg text-sm border focus:ring-2 focus:ring-primary focus:outline-none transition-shadow" 
               />
            </div>
            
            <div>
               <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">PASSWORD</label>
               <input 
                 name="password"
                 type="password" 
                 value={formData.password} onChange={handleChange}
                 placeholder="••••••••••••"
                 className="w-full p-4 bg-bg rounded-lg text-sm border focus:ring-2 focus:ring-primary focus:outline-none transition-shadow" 
               />
            </div>

            <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold mt-2 shadow-sm transition-all hover:-translate-y-px">
              Sign In
            </button>
         </form>

         <p className="mt-8 text-center text-sm text-slate-500 font-medium">
            Don't have an account? <Link to="/register" className="text-primary font-bold hover:underline">Create workspace</Link>
         </p>
      </div>
    </div>
  );
};

export default Login;
