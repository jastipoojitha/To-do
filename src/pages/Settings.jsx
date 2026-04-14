import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
  const { currentUser, updateUser } = useAuth();
  const [editingPassword, setEditingPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [pwError, setPwError] = useState('');
  const [pwSuccess, setPwSuccess] = useState(false);

  const handlePasswordChange = () => {
    if (newPassword.length < 6) { setPwError('Password must be at least 6 characters.'); return; }
    updateUser({ password: newPassword });
    setEditingPassword(false);
    setNewPassword('');
    setPwError('');
    setPwSuccess(true);
    setTimeout(() => setPwSuccess(false), 3000);
  };

  return (
    <div className="max-w-[800px]">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 mt-2">Profile Settings</h1>
        <p className="text-slate-500 mt-2 font-medium">Refine your presence and productivity parameters.</p>
      </div>

      <div className="card p-10 shadow-sm border-none bg-white">
        <div className="flex flex-col md:flex-row gap-8 mb-10 pb-8 border-b border-border items-center md:items-start">
           <div className="relative w-[120px] h-[120px] rounded-full bg-slate-100 flex flex-col items-center justify-center border-4 border-slate-50 shrink-0 shadow-sm">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-slate-300"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-white flex items-center justify-center rounded-full border-2 border-white shadow-sm hover:bg-primary-hover transition-colors">
                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg>
              </button>
           </div>
           <div>
             <h2 className="text-2xl font-bold">Personal Details</h2>
             <p className="text-slate-500 text-sm mt-1">Upload a photo to personalize your workspace identity.</p>
           </div>
        </div>

        <form>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
             <div>
               <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">FULL NAME</label>
               <input 
                 type="text" 
                 defaultValue={currentUser?.name || "Director"} 
                 className="w-full p-4 bg-bg rounded-lg text-[15px] font-medium border-none focus:ring-2 focus:ring-primary focus:outline-none text-slate-800" 
               />
             </div>
             <div>
                <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">USERNAME</label>
                <input 
                  type="text" 
                  defaultValue={currentUser?.username || "@lead_director"} 
                  className="w-full p-4 bg-bg rounded-lg text-[15px] font-medium border-none focus:ring-2 focus:ring-primary focus:outline-none text-slate-800" 
                />
             </div>
          </div>

          <div className="mb-6">
             <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">EMAIL ADDRESS</label>
             <input 
               type="email" 
               defaultValue={currentUser?.email || "director@focused-editorial.com"} 
               className="w-full p-4 bg-bg rounded-lg text-[15px] font-medium border-none focus:ring-2 focus:ring-primary focus:outline-none text-slate-800" 
             />
          </div>

          <div className="mb-8">
             <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">PASSWORD</label>
             {pwSuccess && <p className="text-xs text-green-600 font-medium mb-2">Password updated successfully.</p>}
             {!editingPassword ? (
               <div className="relative">
                 <input type="password" value="••••••••••••" readOnly
                   className="w-full p-4 bg-bg rounded-lg text-[15px] font-medium border-none focus:outline-none text-slate-800 pr-24" />
                 <button type="button" onClick={() => setEditingPassword(true)}
                   className="absolute right-4 top-1/2 -translate-y-1/2 text-primary font-extrabold text-xs tracking-wider cursor-pointer hover:text-primary-hover">CHANGE</button>
               </div>
             ) : (
               <div className="flex flex-col gap-2">
                 <div className="relative">
                   <input type="password" value={newPassword} onChange={e => { setNewPassword(e.target.value); setPwError(''); }}
                     placeholder="Enter new password" autoFocus
                     className="w-full p-4 bg-bg rounded-lg text-[15px] font-medium border border-primary focus:ring-2 focus:ring-primary focus:outline-none text-slate-800 pr-24" />
                   <button type="button" onClick={() => { setEditingPassword(false); setNewPassword(''); setPwError(''); }}
                     className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-extrabold text-xs tracking-wider cursor-pointer hover:text-slate-700">CANCEL</button>
                 </div>
                 {pwError && <p className="text-xs text-danger font-medium">{pwError}</p>}
                 <button type="button" onClick={handlePasswordChange}
                   className="self-start px-5 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover">Save Password</button>
               </div>
             )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
             <div>
                <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">AGE</label>
                <input 
                  type="number" 
                  defaultValue={currentUser?.age || "32"} 
                  className="w-full p-4 bg-bg rounded-lg text-[15px] font-medium border-none focus:ring-2 focus:ring-primary focus:outline-none text-slate-800" 
                />
             </div>
             <div>
                <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">GENDER</label>
                <select 
                  defaultValue={currentUser?.gender || "Male"}
                  className="w-full p-4 bg-bg rounded-lg text-[15px] font-medium border-none focus:ring-2 focus:ring-primary focus:outline-none text-slate-800 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M5%208l5%205%205-5%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%222%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:calc(100%-1rem)_center]"
                >
                   <option value="Male">Male</option>
                   <option value="Female">Female</option>
                   <option value="Other">Other</option>
                </select>
             </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-end gap-6 pt-6 border-t border-slate-100">
             <p className="text-[13px] text-slate-500 italic max-w-xs leading-relaxed">
               Updating your profile will refresh your session across all active devices.
             </p>
             <div className="flex items-center gap-4">
               <button type="button" className="px-6 py-2.5 font-bold text-sm text-slate-600 hover:text-slate-900 transition-colors">Discard</button>
               <button type="button" className="px-8 py-3 bg-primary text-white rounded-lg font-bold text-sm shadow-sm hover:bg-primary-hover hover:shadow-md transition-all hover:-translate-y-px">Save Changes</button>
             </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;
