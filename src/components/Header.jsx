import React, { useState, useRef, useEffect } from 'react';
import { Search, Settings as SettingsIcon, User, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="flex justify-between items-center mb-10">
      <div className="flex items-center bg-surface rounded-lg px-4 py-2 w-72 md:w-80 gap-3 shadow-sm">
        <Search size={18} className="text-slate-400 shrink-0" />
        <input 
          type="text" 
          placeholder="Search tasks or calendar..." 
          className="bg-transparent border-none w-full text-sm focus:outline-none text-slate-800" 
        />
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/settings')}
          className="flex items-center justify-center w-9 h-9 rounded-full transition-colors hover:bg-slate-200"
        >
          <SettingsIcon size={20} className="text-slate-500" />
        </button>
        <div className="relative" ref={ref}>
          <button 
            onClick={() => setOpen(prev => !prev)}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-200 text-slate-500 ml-2 shrink-0 border border-border hover:bg-slate-300 transition-colors"
          >
            <User size={16} />
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-44 bg-white border border-border rounded-xl shadow-md z-50 overflow-hidden">
              <button
                onClick={() => { navigate('/settings'); setOpen(false); }}
                className="flex items-center gap-2 w-full px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <User size={15} /> My Profile
              </button>
              <button
                onClick={() => { logout(); setOpen(false); }}
                className="flex items-center gap-2 w-full px-4 py-3 text-sm text-danger hover:bg-danger-bg transition-colors"
              >
                <LogOut size={15} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
