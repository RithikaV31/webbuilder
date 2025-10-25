import React, { createContext, useContext, useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  phone?: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  login: (email: string, password: string, phone?: string) => Promise<"admin" | "user" | null>;
  signup: (name: string, email: string, password: string, phone?: string) => Promise<boolean>;
  logout: () => void;
  getAllUsers: () => User[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Storage key for user data
const USERS_STORAGE_KEY = 'website-users-data';

// Default users
const DEFAULT_USERS = [
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@builder.com',
    password: 'admin123',
    role: 'admin' as const,
    phone: '+1-555-0001',
    createdAt: new Date().toISOString()
  },
  {
    id: 'user-1',
    name: 'Normal User',
    email: 'user@builder.com',
    password: 'user123',
    role: 'user' as const,
    phone: '+1-555-0002',
    createdAt: new Date().toISOString()
  }
];
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Load users from localStorage or use defaults
  const getStoredUsers = () => {
    try {
      const stored = localStorage.getItem(USERS_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading users from storage:', error);
    }
    return DEFAULT_USERS;
  };

  // Save users to localStorage
  const saveUsers = (users: any[]) => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch (error) {
      console.error('Error saving users to storage:', error);
    }
  };
  const login = async (
    email: string,
    password: string,
    phone?: string
  ): Promise<"admin" | "user" | null> => {
    const users = getStoredUsers();
    const foundUser = users.find((u: any) => u.email === email && u.password === password);
    
    if (foundUser) {
      const userSession: User = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
        phone: foundUser.phone,
        createdAt: foundUser.createdAt
      };
      setUser(userSession);
      return foundUser.role;
    }
    
    return null;
  };

  const signup = async (
    name: string,
    email: string,
    password: string,
    phone?: string
  ): Promise<boolean> => {
    const users = getStoredUsers();
    
    // Check if user already exists
    const existingUser = users.find((u: any) => u.email === email);
    if (existingUser) {
      return false;
    }
    
    // Create new user
    const newUser = {
      id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name,
      email,
      password,
      role: 'user' as const,
      phone: phone || '',
      createdAt: new Date().toISOString()
    };
    
    // Add to users array and save
    const updatedUsers = [...users, newUser];
    saveUsers(updatedUsers);
    
    // Auto-login the new user
    const userSession: User = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      phone: newUser.phone,
      createdAt: newUser.createdAt
    };
    setUser(userSession);
    
    return true;
  };

  const getAllUsers = (): User[] => {
    const users = getStoredUsers();
    return users.map((u: any) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      phone: u.phone,
      createdAt: u.createdAt
    }));
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin: user?.role === 'admin',
        login,
        signup,
        logout,
        getAllUsers,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};