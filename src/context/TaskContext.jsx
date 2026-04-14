import React, { createContext, useContext, useState, useEffect } from 'react';
import { format } from 'date-fns';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

const defaultTasks = [
  {
    id: '1',
    title: 'Review Q4 Editorial Strategy',
    description: 'Review the planning document for the upcoming quarter.',
    date: format(new Date(), 'yyyy-MM-dd'),
    time: '09:30 AM',
    completed: false,
    priority: 'low',
    tag: 'STRATEGY'
  },
  {
    id: '2',
    title: 'Finalize Pitch Deck for Global Expansion',
    description: 'Critical business pitch deck.',
    date: format(new Date(), 'yyyy-MM-dd'),
    time: '05:00 PM',
    completed: false,
    priority: 'critical',
    tag: 'MANAGEMENT'
  }
];

export const TaskProvider = ({ children }) => {
  const { currentUser } = useAuth();

  const [allTasks, setAllTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('focused_all_tasks');
      if (savedTasks) {
        return JSON.parse(savedTasks);
      }
      return defaultTasks.map(t => ({...t, userId: 'demo'})); // Mock initial
    } catch (e) {
      console.error('Failed to load tasks', e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('focused_all_tasks', JSON.stringify(allTasks));
  }, [allTasks]);

  // Derive tasks for current user
  const tasks = currentUser ? allTasks.filter(t => t.userId === currentUser.id) : [];

  const addTask = (taskData) => {
    if (!currentUser) return;
    const newTask = {
      ...taskData,
      id: crypto.randomUUID(),
      completed: false,
      userId: currentUser.id
    };
    setAllTasks((prev) => [...prev, newTask]);
  };

  const updateTask = (id, updatedData) => {
    if (!currentUser) return;
    setAllTasks((prev) => prev.map((t) => (t.id === id && t.userId === currentUser.id ? { ...t, ...updatedData } : t)));
  };

  const deleteTask = (id) => {
    if (!currentUser) return;
    setAllTasks((prev) => prev.filter((t) => !(t.id === id && t.userId === currentUser.id)));
  };

  const toggleTaskCompletion = (id) => {
    if (!currentUser) return;
    setAllTasks((prev) => prev.map((t) => (t.id === id && t.userId === currentUser.id  ? { ...t, completed: !t.completed } : t)));
  };

  // Helper selectors
  const getTasksByDate = (dateStr) => {
    return tasks.filter((t) => t.date === dateStr);
  };

  const getTodayTasks = () => {
    const todayStr = format(new Date(), 'yyyy-MM-dd');
    return getTasksByDate(todayStr);
  };

  const getUpcomingTasks = () => {
    const todayStr = format(new Date(), 'yyyy-MM-dd');
    return tasks.filter((t) => t.date > todayStr).sort((a, b) => (a.date > b.date ? 1 : -1));
  };

  const value = {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    getTasksByDate,
    getTodayTasks,
    getUpcomingTasks
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
