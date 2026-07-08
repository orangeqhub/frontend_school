import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import type { UserRole } from '@/types';

interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  token: string;
  schoolid?: string;
  studentId?: string;
  teacherId?: string;
  staffId?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  login: (userData: AuthUser) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role') as UserRole;
    const _id = localStorage.getItem('_id');
    const name = localStorage.getItem('name');
    const email = localStorage.getItem('email');
    const schoolid = localStorage.getItem('schoolid');
    const studentId = localStorage.getItem('studentId');
    const teacherId = localStorage.getItem('teacherId');
    const staffId = localStorage.getItem('staffId');

    if (token && role && _id && name) {
      setUser({
        _id,
        name,
        email: email || '',
        role,
        token,
        schoolid: schoolid || '',
        studentId: studentId || '',
        teacherId: teacherId || '',
        staffId: staffId || '',
      });
    }

    setLoading(false);
  }, []);

  const login = (userData: AuthUser) => {
    setUser(userData);
    
    // Store in localStorage
    localStorage.setItem('token', userData.token);
    localStorage.setItem('role', userData.role);
    localStorage.setItem('_id', userData._id);
    localStorage.setItem('name', userData.name);
    localStorage.setItem('email', userData.email);
    localStorage.setItem('schoolid', userData.schoolid || '');
    localStorage.setItem('studentId', userData.studentId || '');
    localStorage.setItem('teacherId', userData.teacherId || '');
    localStorage.setItem('staffId', userData.staffId || '');

    // Update profiles
    const profiles = JSON.parse(localStorage.getItem('profiles') || '[]');
    const existingIndex = profiles.findIndex(
      (p: any) => p.email === userData.email && p.role === userData.role
    );

    if (existingIndex === -1) {
      profiles.push(userData);
      localStorage.setItem('profiles', JSON.stringify(profiles));
    }
  };

  const logout = () => {
    setUser(null);
    
    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('_id');
    localStorage.removeItem('name');
    localStorage.removeItem('email');
    localStorage.removeItem('schoolid');
    localStorage.removeItem('studentId');
    localStorage.removeItem('teacherId');
    localStorage.removeItem('staffId');
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};