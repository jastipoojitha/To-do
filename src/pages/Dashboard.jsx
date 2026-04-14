import React, { useState } from 'react';
import { Circle, AlertCircle, Clock, CheckCircle2, Pencil, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { useTasks } from '../context/TaskContext';
import EditTaskModal from '../components/EditTaskModal';

const Dashboard = () => {
  const { getTodayTasks, toggleTaskCompletion, tasks } = useTasks();
  const [editingTask, setEditingTask] = useState(null);
  
  const todayTasks = getTodayTasks();
  const completedToday = todayTasks.filter(t => t.completed);
  const percentComplete = todayTasks.length > 0 ? Math.round((completedToday.length / todayTasks.length) * 100) : 0;
  
  const todayStr = format(new Date(), "do MMMM yyyy");
  const dayName = format(new Date(), 'EEEE');

  // Compute upcoming/tomorrow tasks roughly
  const todayDateStr = format(new Date(), 'yyyy-MM-dd');
  const tomorrowTasks = tasks.filter(t => t.date > todayDateStr && !t.completed).sort((a,b) => a.time > b.time ? 1 : -1).slice(0,3);

  // Compute priority focus roughly
  const priorityTasks = tasks.filter(t => (t.priority === 'critical' || t.priority === 'urgent') && !t.completed).slice(0,2);

  const getTagClasses = (tag) => {
    switch (tag) {
      case 'STRATEGY': return 'bg-sky-100 text-sky-700';
      case 'CLIENT': return 'bg-blue-100 text-blue-700';
      case 'MANAGEMENT': return 'bg-purple-100 text-purple-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <>
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-10">
      <div>
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2">{todayStr}</h1>
          <p className="text-base font-medium text-slate-500">{dayName} • Today's Editorial Focus</p>
        </div>

        <section>
          <h3 className="text-xs font-bold text-primary tracking-[1.5px] mt-10 mb-5 uppercase">TODAY'S SCHEDULE</h3>
          
          <div className="flex flex-col gap-4">
            {todayTasks.length === 0 ? (
               <p className="text-slate-500 italic">No tasks scheduled for today.</p>
            ) : todayTasks.filter(t => !t.completed).map(task => (
              <div key={task.id} className="card flex items-center gap-5 p-6 transition-transform hover:-translate-y-px group">
                <button 
                  onClick={() => toggleTaskCompletion(task.id)}
                  className="text-slate-300 hover:text-primary transition-colors focus:outline-none"
                >
                  <Circle size={24} />
                </button>
                <div className="flex-1">
                  <h4 className="text-base font-semibold mb-2">{task.title}</h4>
                  <div className="flex items-center gap-3 text-[13px] text-slate-500">
                    <div className="flex items-center gap-1.5"><Clock size={14} /> <span>{task.time}</span></div>
                    {task.tag && <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide ${getTagClasses(task.tag)}`}>{task.tag}</span>}
                  </div>
                </div>
                <button onClick={() => setEditingTask(task)} className="text-slate-400 hover:text-primary transition-colors">
                  <Pencil size={15} />
                </button>
              </div>
            ))}
          </div>

          <h3 className="text-xs font-bold text-primary tracking-[1.5px] mt-10 mb-5 uppercase">UPCOMING</h3>
          <div className="flex flex-col gap-4">
            {tomorrowTasks.length === 0 ? (
               <p className="text-slate-500 italic text-sm">Clear schedule ahead.</p>
            ) : tomorrowTasks.map(task => (
              <div key={task.id} className="flex items-center gap-5 p-6 rounded-xl bg-transparent border border-dashed border-border opacity-70 group">
                <Circle className="text-slate-400" size={24} />
                <div className="flex-1">
                  <h4 className="text-base font-semibold mb-2">{task.title}</h4>
                    <div className="flex items-center gap-3 text-[13px] text-slate-500">
                    <div className="flex items-center gap-1.5"><Clock size={14} /> Created: {format(new Date(task.date), 'dd-MM-yyyy')}</div>
                    {task.time && <div className="flex items-center gap-1.5"><Clock size={14} /> Deadline: {format(new Date(task.time), 'dd-MM-yyyy')}</div>}
                  </div>
                </div>
                <button onClick={() => setEditingTask(task)} className="text-slate-400 hover:text-primary transition-colors">
                  <Pencil size={15} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <aside>
        <div className="card border-t-4 border-t-danger p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold">Priority Focus</h3>
            <AlertCircle size={20} className="text-danger" />
          </div>
          
          {priorityTasks.length === 0 ? (
            <p className="text-sm text-slate-500">No urgent priorities right now.</p>
          ) : priorityTasks.map((task, idx) => (
            <div key={task.id} className={`pl-3 mb-5 border-l-2 ${task.priority === 'critical' ? 'border-danger' : 'border-primary'}`}>
              <div className={`text-xs font-semibold ${task.priority === 'critical' ? 'text-danger' : 'text-primary'}`}>
                {task.priority.toUpperCase()} PRIORITY
              </div>
              <h4 className="text-[15px] font-semibold my-1.5 leading-snug">{task.title}</h4>
               <p className="flex items-center gap-1 text-xs text-slate-500"><CalendarIcon size={12} /> Due: {format(new Date(task.date), 'dd-MM-yyyy')}</p>
            </div>
          ))}

          <button className="text-primary text-sm mt-4 font-semibold hover:underline bg-transparent border-none p-0 cursor-pointer">
            View all priorities →
          </button>
        </div>

        <div className="card p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold">Completed Today</h3>
            <span className="bg-primary-light text-primary px-3 py-1 rounded-full text-xs font-bold">{completedToday.length} Done</span>
          </div>

          <div className="flex flex-col gap-4 mt-4">
             {completedToday.length === 0 ? (
               <p className="text-slate-400 italic text-sm">No tasks completed yet.</p>
             ) : completedToday.slice(0,3).map(task => (
              <div key={task.id} className="flex gap-3 items-start group">
                <button 
                  onClick={() => toggleTaskCompletion(task.id)}
                  className="text-slate-300 hover:text-slate-500 mt-0.5 focus:outline-none"
                >
                  <CheckCircle2 size={18} className="fill-slate-100" />
                </button>
                <div>
                  <h5 className="text-sm font-semibold line-through text-slate-400 group-hover:text-slate-500 transition-colors cursor-pointer" onClick={() => toggleTaskCompletion(task.id)}>{task.title}</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5 uppercase">LOCKED IN</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <div className="flex justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 tracking-wider">DAILY PROGRESS</span>
              <span className="text-xs font-semibold text-slate-500">{percentComplete}%</span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden">
              <div className="h-full bg-primary transition-all duration-500 ease-out" style={{width: `${percentComplete}%`}}></div>
            </div>
          </div>
        </div>
      </aside>
    </div>
    {editingTask && <EditTaskModal task={editingTask} onClose={() => setEditingTask(null)} />}
    </>
  );
};

export default Dashboard;
