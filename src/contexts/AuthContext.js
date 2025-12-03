import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isGuest, setIsGuest] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cargar usuario del localStorage
    const storedUser = localStorage.getItem('moodcanvas_user');
    const storedGuest = localStorage.getItem('moodcanvas_guest');
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else if (storedGuest === 'true') {
      setIsGuest(true);
    }
    setLoading(false);
  }, []);

  const register = (username, email, password) => {
    // Verificar si el usuario ya existe
    const users = JSON.parse(localStorage.getItem('moodcanvas_users') || '[]');
    
    if (users.some(u => u.email === email)) {
      throw new Error('Este correo ya está registrado');
    }

    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password, // En producción, esto debería estar encriptado
      createdAt: new Date().toISOString(),
      settings: {
        theme: 'gradient',
        notifications: true,
        autoSave: true,
        dailyReminder: true
      }
    };

    users.push(newUser);
    localStorage.setItem('moodcanvas_users', JSON.stringify(users));

    const userToStore = { ...newUser };
    delete userToStore.password;
    
    localStorage.setItem('moodcanvas_user', JSON.stringify(userToStore));
    setUser(userToStore);
    setIsGuest(false);
    
    return userToStore;
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('moodcanvas_users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (!foundUser) {
      throw new Error('Credenciales incorrectas');
    }

    const userToStore = { ...foundUser };
    delete userToStore.password;
    
    localStorage.setItem('moodcanvas_user', JSON.stringify(userToStore));
    localStorage.removeItem('moodcanvas_guest');
    setUser(userToStore);
    setIsGuest(false);
    
    return userToStore;
  };

  const loginAsGuest = () => {
    const guestUser = {
      id: 'guest_' + Date.now(),
      username: 'Invitado',
      email: null,
      createdAt: new Date().toISOString(),
      settings: {
        theme: 'gradient',
        notifications: false,
        autoSave: false,
        dailyReminder: false
      }
    };

    localStorage.setItem('moodcanvas_guest', 'true');
    localStorage.removeItem('moodcanvas_user');
    setUser(guestUser);
    setIsGuest(true);
    
    return guestUser;
  };

  const logout = () => {
    localStorage.removeItem('moodcanvas_user');
    localStorage.removeItem('moodcanvas_guest');
    setUser(null);
    setIsGuest(false);
  };

  const updateUserSettings = (newSettings) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      settings: { ...user.settings, ...newSettings }
    };

    setUser(updatedUser);
    localStorage.setItem('moodcanvas_user', JSON.stringify(updatedUser));

    // Actualizar en la lista de usuarios si no es invitado
    if (!isGuest) {
      const users = JSON.parse(localStorage.getItem('moodcanvas_users') || '[]');
      const userIndex = users.findIndex(u => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], settings: updatedUser.settings };
        localStorage.setItem('moodcanvas_users', JSON.stringify(users));
      }
    }
  };

  const value = {
    user,
    isGuest,
    loading,
    register,
    login,
    loginAsGuest,
    logout,
    updateUserSettings,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
