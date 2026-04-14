import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const authData = localStorage.getItem('focused_auth');
      return authData ? JSON.parse(authData) : null;
    } catch {
      return null;
    }
  });

  const [users, setUsers] = useState(() => {
     try {
       const usersData = localStorage.getItem('focused_users');
       return usersData ? JSON.parse(usersData) : [];
     } catch {
       return [];
     }
  });

  useEffect(() => {
    localStorage.setItem('focused_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('focused_auth', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('focused_auth');
    }
  }, [currentUser]);

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const register = (name, email, password, username, age, gender) => {
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'User with this email already exists' };
    }
    const newUser = { id: crypto.randomUUID(), name, email, password, username, age, gender };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateUser = (updatedData) => {
    const updated = { ...currentUser, ...updatedData };
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updated : u));
    setCurrentUser(updated);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
