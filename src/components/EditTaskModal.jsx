import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

const EditTaskModal = ({ task, onClose }) => {
  const { updateTask } = useTasks();
  const [form, setForm] = useState({
    title: task.title || '',
    description: task.description || '',
    date: task.date || '',
    time: task.time || '',
    priority: task.priority || 'low',
  });

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.date) return;
    updateTask(task.id, form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-bold text-lg">Edit Task</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-800"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">TASK NAME</label>
            <input name="title" value={form.title} onChange={handleChange} type="text"
              className="w-full p-3 rounded-lg border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">DESCRIPTION</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows="2"
              className="w-full p-3 rounded-lg border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">DATE</label>
              <input name="date" type="date" value={form.date} onChange={handleChange}
                className="w-full p-3 rounded-lg border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">DEADLINE</label>
              <input name="time" type="date" value={form.time} onChange={handleChange}
                className="w-full p-3 rounded-lg border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">PRIORITY</label>
            <select name="priority" value={form.priority} onChange={handleChange}
              className="w-full p-3 rounded-lg border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="urgent">Urgent</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 mt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-600 hover:underline">Cancel</button>
            <button type="submit" className="px-5 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-hover">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTaskModal;
