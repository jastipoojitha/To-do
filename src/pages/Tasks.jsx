import React, { useState } from 'react';
import { CalendarIcon, Clock, Plus, Trash2, Pencil } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { addDays, format } from 'date-fns';
import EditTaskModal from '../components/EditTaskModal';

const Tasks = () => {
  const { addTask, tasks, deleteTask } = useTasks();
  const [editingTask, setEditingTask] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    priority: 'low',
    tag: 'STRATEGY'
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.date) {
      setError('Task Name and Date are required.');
      return;
    }

    addTask(formData);
    setFormData({
      title: '', description: '', date: '', time: '', priority: 'low', tag: 'STRATEGY'
    });
  };

  const today = new Date();
  const day1 = addDays(today, 1);
  const day2 = addDays(today, 2);

  const getTasksForDay = (dt) => {
    const dateStr = format(dt, 'yyyy-MM-dd');
    return tasks.filter(t => t.date === dateStr);
  };

  const days = [
    { label: 'Today', date: today, tasks: getTasksForDay(today), primary: true },
    { label: format(day1, 'dd-MM-yyyy'), date: day1, tasks: getTasksForDay(day1), primary: false },
    { label: format(day2, 'dd-MM-yyyy'), date: day2, tasks: getTasksForDay(day2), primary: false }
  ];

  return (
    <div className="max-w-[900px]">
      <div className="mb-8">
        <h1 className="text-[28px] font-bold text-slate-900">Create New Task</h1>

      </div>

      <div className="p-8 mt-8 border border-border rounded-2xl bg-white shadow-sm">
        {error && <div className="mb-4 p-3 bg-danger-bg text-danger text-sm rounded-lg border border-red-200">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block mb-2 text-xs font-bold text-primary tracking-wide">TASK NAME</label>
            <input 
              name="title"
              value={formData.title}
              onChange={handleChange}
              type="text" 
              className="w-full p-4 rounded-lg bg-bg border-none text-base focus:ring-2 focus:ring-primary focus:outline-none" 
              placeholder="What needs to be achieved?" 
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-xs font-bold text-primary tracking-wide">DESCRIPTION</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full p-4 rounded-lg bg-bg border-none resize-none focus:ring-2 focus:ring-primary focus:outline-none" 
              placeholder="Add some architectural details to this task..." 
              rows="3"
            ></textarea>
          </div>

          <div className="flex gap-6 mb-6">
            <div className="flex-1">
              <label className="block mb-2 text-xs font-bold text-primary tracking-wide">TASK DATE</label>
              <div className="relative flex items-center">
                <CalendarIcon size={16} className="absolute left-4 text-slate-400" />
                <input 
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 rounded-lg bg-bg border-none focus:ring-2 focus:ring-primary focus:outline-none text-slate-700" 
                />
              </div>
            </div>
            <div className="flex-1">
              <label className="block mb-2 text-xs font-bold text-primary tracking-wide">DEADLINE</label>
               <div className="relative flex items-center">
                <CalendarIcon size={16} className="absolute left-4 text-slate-400" />
                <input 
                  name="time"
                  type="date"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 rounded-lg bg-bg border-none focus:ring-2 focus:ring-primary focus:outline-none text-slate-700" 
                />
              </div>
            </div>
            <div className="flex-1">
              <label className="block mb-2 text-xs font-bold text-primary tracking-wide">PRIORITY</label>
              <select name="priority" value={formData.priority} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-bg border-none focus:ring-2 focus:ring-primary focus:outline-none text-slate-700">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="urgent">Urgent</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>

          <div className="mt-8 text-right">
            <button type="submit" className="bg-primary text-white py-3 px-8 rounded-xl font-semibold hover:bg-primary-hover transition-colors">Create Task</button>
          </div>
        </form>
      </div>

      <div className="mt-12">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-xl">3-Day Snapshot</h3>
          <span className="text-slate-500 text-sm">Contextual Planning</span>
        </div>

        <div className="grid grid-cols-[1fr_1fr_1fr_auto] gap-6 items-stretch">
          
          {days.map((dayObj, i) => (
             <div key={i} className={`p-5 rounded-2xl relative ${dayObj.primary ? 'bg-white shadow-sm border border-border border-transparent' : 'bg-bg border border-border'}`}>
              <div className="flex justify-between items-center mb-4">
                <h4 className={`font-bold ${dayObj.primary ? 'text-primary' : 'text-slate-500'}`}>{dayObj.label}</h4>
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${dayObj.primary ? 'bg-primary-light text-primary' : 'bg-white border border-border text-slate-500'}`}>
                  {dayObj.tasks.length} {dayObj.tasks.length === 1 ? 'Task' : 'Tasks'}
                </span>
              </div>
              
              <div className="flex flex-col gap-3">
                {dayObj.tasks.length === 0 ? (
                  <div className="flex flex-col items-center justify-center text-slate-400 py-6 opacity-70">
                     <CalendarIcon size={24} className="mb-2" />
                     <p className="text-[10px] uppercase tracking-widest text-center">CLEAR SLATE</p>
                  </div>
                ) : dayObj.tasks.map(task => (
                  <div key={task.id} className="p-4 bg-white border border-border shadow-sm rounded-lg group relative">
                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setEditingTask(task)} className="text-slate-300 hover:text-primary">
                        <Pencil size={13} />
                      </button>
                      <button onClick={() => deleteTask(task.id)} className="text-slate-300 hover:text-danger">
                        <Trash2 size={13} />
                      </button>
                    </div>
                    <h5 className="font-semibold text-[13px] leading-tight pr-4">{task.title}</h5>
                    {task.description && <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{task.description}</p>}
                    <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-2 font-medium">
                      <Clock size={12} /> {task.time || 'All day'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          
          <div className="flex items-center justify-center">
             <button className="w-12 h-12 rounded-full bg-primary flex items-center justify-center cursor-pointer transition-transform hover:scale-105 hover:shadow-md text-white border-none">
               <Plus size={24} />
             </button>
          </div>
        </div>
      </div>
      {editingTask && <EditTaskModal task={editingTask} onClose={() => setEditingTask(null)} />}
    </div>
  );
};

export default Tasks;
