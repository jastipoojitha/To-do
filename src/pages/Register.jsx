import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    username: '', 
    password: '', 
    age: '', 
    gender: 'Male' 
  });
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name || !formData.email || !formData.username || !formData.password || !formData.age) {
      setError('Please fill in all fields.');
      return;
    }

    const { success, error: authError } = register(
      formData.name, 
      formData.email, 
      formData.password, 
      formData.username, 
      formData.age, 
      formData.gender
    );
    
    if (success) {
      navigate('/dashboard');
    } else {
      setError(authError);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg px-4 py-8">
      <div className="max-w-lg w-full bg-white p-10 rounded-3xl shadow-sm border border-border">
         <div className="mb-8 text-center">
            <h1 className="text-2xl font-extrabold text-slate-900 leading-tight">Daily To Dos</h1>
            <p className="text-slate-500 mt-2 text-sm font-medium">Create your workspace.</p>
         </div>

         {error && <div className="mb-6 p-4 bg-danger-bg text-danger text-sm rounded-lg font-medium">{error}</div>}

         <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                 <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">FULL NAME</label>
                 <input 
                   autoFocus
                   name="name"
                   type="text" 
                   value={formData.name} onChange={handleChange}
                   placeholder="Jane Doe"
                   className="w-full p-3.5 bg-bg rounded-lg text-sm border focus:ring-2 focus:ring-primary focus:outline-none transition-shadow" 
                 />
              </div>

              <div>
                 <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">USERNAME</label>
                 <input 
                   name="username"
                   type="text" 
                   value={formData.username} onChange={handleChange}
                   placeholder="@jane_doe"
                   className="w-full p-3.5 bg-bg rounded-lg text-sm border focus:ring-2 focus:ring-primary focus:outline-none transition-shadow" 
                 />
              </div>
            </div>

            <div>
               <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">EMAIL ADDRESS</label>
               <input 
                 name="email"
                 type="email" 
                 value={formData.email} onChange={handleChange}
                 placeholder="name@focused-editorial.com"
                 className="w-full p-3.5 bg-bg rounded-lg text-sm border focus:ring-2 focus:ring-primary focus:outline-none transition-shadow" 
               />
            </div>
            
            <div>
               <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">PASSWORD</label>
               <input 
                 name="password"
                 type="password" 
                 value={formData.password} onChange={handleChange}
                 placeholder="Create a strong password"
                 className="w-full p-3.5 bg-bg rounded-lg text-sm border focus:ring-2 focus:ring-primary focus:outline-none transition-shadow" 
               />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
               <div>
                  <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">AGE</label>
                  <input 
                    name="age"
                    type="number" 
                    value={formData.age} onChange={handleChange}
                    placeholder="25"
                    className="w-full p-3.5 bg-bg rounded-lg text-sm border focus:ring-2 focus:ring-primary focus:outline-none transition-shadow" 
                  />
               </div>
               <div>
                  <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">GENDER</label>
                  <select 
                    name="gender" 
                    value={formData.gender} 
                    onChange={handleChange} 
                    className="w-full p-3.5 bg-bg rounded-lg text-sm border focus:ring-2 focus:ring-primary focus:outline-none transition-shadow appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M5%208l5%205%205-5%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%222%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:calc(100%-1rem)_center]"
                  >
                     <option value="Male">Male</option>
                     <option value="Female">Female</option>
                     <option value="Other">Other</option>
                  </select>
               </div>
            </div>

            <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold mt-4 shadow-sm transition-all hover:-translate-y-px">
              Register
            </button>
         </form>

         <p className="mt-8 text-center text-sm text-slate-500 font-medium">
            Already have a workspace? <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
         </p>
      </div>
    </div>
  );
};

export default Register;
