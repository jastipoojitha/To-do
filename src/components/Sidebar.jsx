import React from 'react';
import { LayoutDashboard, CheckSquare, Calendar, Settings, LogOut, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinkClasses = ({ isActive }) => 
  `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
    isActive 
      ? 'bg-primary-light text-primary border-r-4 border-primary rounded-r-none' 
      : 'text-slate-500 hover:bg-primary-light hover:text-primary'
  }`;

const Sidebar = () => {
  const { currentUser, logout } = useAuth();
  
  return (
    <aside className="w-64 bg-bg border-r border-border p-8 flex flex-col gap-8 hidden md:flex shrink-0">
      <div className="text-primary text-[18px] font-bold leading-tight uppercase tracking-wider">
        Daily To Dos
      </div>
      
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-white shadow-sm shrink-0 bg-slate-200 flex items-center justify-center text-slate-500">
           <User size={20} />
        </div>
        <div>
          <p className="text-primary font-semibold text-sm truncate w-32">{currentUser?.name || "User"}</p>
        </div>
      </div>

      <nav className="flex flex-col gap-2 flex-1 mt-4">
        <NavLink to="/dashboard" className={navLinkClasses}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/tasks" className={navLinkClasses}>
          <CheckSquare size={20} />
          <span>Tasks</span>
        </NavLink>
        <NavLink to="/calendar" className={navLinkClasses}>
          <Calendar size={20} />
          <span>Calendar</span>
        </NavLink>
        <div className="flex-1" />
        <NavLink to="/settings" className={navLinkClasses}>
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
        <button onClick={logout} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-danger hover:bg-danger-bg mt-2">
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
