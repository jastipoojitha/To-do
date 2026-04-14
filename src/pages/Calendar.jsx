import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay } from 'date-fns';
import { useTasks } from '../context/TaskContext';
import EditTaskModal from '../components/EditTaskModal';

const Calendar = () => {
  const { tasks, addTask } = useTasks();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  
  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskTime, setNewTaskTime] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('low');

  const today = new Date();
  
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const dateFormat = "d";
  const rows = [];
  let days = [];
  let day = startDate;
  let formattedDate = "";

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      formattedDate = format(day, dateFormat);
      const cloneDay = day;
      const dateStr = format(cloneDay, 'yyyy-MM-dd');
      const dayTasks = tasks.filter(t => t.date === dateStr);

      days.push(
        <div 
          key={day.toString()} 
          onClick={() => {
            setSelectedDateStr(dateStr);
            setShowModal(true);
          }}
          className={`min-h-[120px] p-3 border-r border-b border-border flex flex-col gap-1 cursor-pointer transition-colors hover:bg-slate-50
            ${!isSameMonth(day, monthStart) ? 'bg-bg text-slate-400' : 'bg-surface'}
            ${isSameDay(day, today) ? 'ring-2 ring-inset ring-primary z-10 rounded-lg' : ''}
          `}
        >
          <div className="flex justify-between items-start">
             <span className={`text-sm font-semibold 
                ${isSameDay(day, today) ? 'bg-primary text-white w-7 h-7 flex items-center justify-center rounded-full' : 'text-slate-500'}
             `}>
               {formattedDate}
             </span>
             {isSameDay(day, today) && <span className="text-[10px] font-bold text-slate-500 mt-1">TODAY</span>}
          </div>
          
          <div className="flex flex-col gap-1 mt-1 flex-1 overflow-hidden">
             {dayTasks.slice(0, 3).map(task => (
                <div
                  key={task.id}
                  onClick={(e) => { e.stopPropagation(); setEditingTask(task); }}
                  className={`text-[10px] font-medium px-2 py-1 rounded truncate border cursor-pointer hover:opacity-80 ${task.completed ? 'opacity-50 line-through bg-slate-50 border-border text-slate-500' : 'bg-primary-light border-blue-200 text-primary'}`}>
                  {task.title}
                </div>
             ))}
             {dayTasks.length > 3 && <div className="text-[10px] text-slate-500 pl-1 font-medium">+{dayTasks.length - 3} more</div>}
          </div>
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(<div className="grid grid-cols-7" key={day.toString()}>{days}</div>);
    days = [];
  }

  const upcomingFocus = tasks.filter(t => t.date > format(today, 'yyyy-MM-dd') && !t.completed).sort((a,b) => a.date > b.date ? 1 : -1).slice(0,2);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if(newTaskTitle.trim()) {
      addTask({
        title: newTaskTitle,
        description: '',
        date: selectedDateStr,
        time: newTaskTime,
        priority: newTaskPriority,
        tag: ''
      });
      setShowModal(false);
      setNewTaskTitle('');
      setNewTaskTime('');
      setNewTaskPriority('low');
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-10">
      <div>
        <div className="mb-6">
          <p className="text-slate-500 text-sm font-medium tracking-wide">SCHEDULE OVERVIEW</p>
          <h1 className="text-[38px] font-extrabold text-slate-900 mt-1">{format(currentDate, 'MMMM yyyy')}</h1>
        </div>

        <div className="border border-border rounded-xl overflow-hidden bg-surface shadow-sm">
          <div className="grid grid-cols-7 border-b border-border bg-slate-50">
             {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(d => (
               <div key={d} className="py-3 text-center text-xs font-bold text-slate-500 tracking-wider border-r border-border last:border-none">
                 {d}
               </div>
             ))}
          </div>
          <div className="flex flex-col bg-border gap-[1px]">
             {rows}
          </div>
        </div>
      </div>

      <aside>
         <h3 className="text-xl font-bold mb-6">Upcoming Focus</h3>
         
         <div className="flex flex-col gap-4">
            {upcomingFocus.map(task => (
              <div key={task.id} className="card p-5 border-l-4 border-l-primary shadow-sm rounded-xl">
                 <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] font-bold tracking-widest uppercase text-primary">
                      {isSameDay(new Date(task.date), addDays(today, 1)) ? 'TOMORROW' : format(new Date(task.date), 'EEEE')}
                    </span>
                    <span className="text-xs text-slate-500">{task.time || 'All Day'}</span>
                 </div>
                 <p className="text-xs text-slate-400 mb-1">{format(new Date(task.date), 'dd-MM-yyyy')}</p>
                 <h4 className="text-sm font-bold leading-tight">{task.title}</h4>
              </div>
            ))}
            {upcomingFocus.length === 0 && <p className="text-sm text-slate-500">No upcoming tasks scheduled.</p>}
         </div>
      </aside>

      {editingTask && <EditTaskModal task={editingTask} onClose={() => setEditingTask(null)} />}

      {/* Quick Add Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg">Add Task for {format(new Date(selectedDateStr), 'dd-MM-yyyy')}</h3>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-800"><X size={20} /></button>
              </div>
              <form onSubmit={handleQuickAdd}>
                <div className="mb-4">
                  <label className="block text-xs font-bold text-slate-500 mb-1">TASK NAME</label>
                  <input 
                    type="text" 
                    autoFocus
                    placeholder="Task Name..." 
                    value={newTaskTitle}
                    onChange={e => setNewTaskTitle(e.target.value)}
                    className="w-full p-3 rounded-lg border border-border bg-bg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-xs font-bold text-slate-500 mb-1">DEADLINE</label>
                  <input 
                    type="date" 
                    value={newTaskTime}
                    onChange={e => setNewTaskTime(e.target.value)}
                    className="w-full p-3 rounded-lg border border-border bg-bg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-xs font-bold text-slate-500 mb-1">PRIORITY</label>
                  <select
                    value={newTaskPriority}
                    onChange={e => setNewTaskPriority(e.target.value)}
                    className="w-full p-3 rounded-lg border border-border bg-bg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="urgent">Urgent</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div className="flex justify-end gap-3 mt-6">
                   <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 font-medium text-slate-600 text-sm hover:underline">Cancel</button>
                   <button type="submit" className="px-5 py-2 bg-primary text-white rounded-lg font-medium text-sm hover:bg-primary-hover">Save Task</button>
                </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;
