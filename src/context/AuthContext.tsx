import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserProfile } from '../services/mockDataService';
import { DEMO_PROFILES } from '../services/mockDataService';

interface AuthContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  role: 'FIELD_INVESTIGATOR' | 'SUPERVISOR';
  switchRole: (role: 'FIELD_INVESTIGATOR' | 'SUPERVISOR') => void;
  login: (email: string, roleType: 'FIELD_INVESTIGATOR' | 'SUPERVISOR', zone?: string, name?: string) => void;
  register: (userData: {
    name: string;
    email: string;
    role: 'FIELD_INVESTIGATOR' | 'SUPERVISOR';
    designation: string;
    department?: string;
    zone: string;
    empId?: string;
  }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<'FIELD_INVESTIGATOR' | 'SUPERVISOR'>('FIELD_INVESTIGATOR');
  const [user, setUser] = useState<UserProfile>(DEMO_PROFILES.INVESTIGATOR);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  // Load from localStorage if present
  useEffect(() => {
    const savedUser = localStorage.getItem('pragati_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        setRole(parsed.role || 'FIELD_INVESTIGATOR');
        setIsAuthenticated(true);
        return;
      } catch (e) {
        console.warn('Failed to parse pragati_user from localStorage', e);
      }
    }
    const savedRole = localStorage.getItem('pragati_role') as 'FIELD_INVESTIGATOR' | 'SUPERVISOR' | null;
    if (savedRole && (savedRole === 'FIELD_INVESTIGATOR' || savedRole === 'SUPERVISOR')) {
      setRole(savedRole);
      setUser(savedRole === 'SUPERVISOR' ? DEMO_PROFILES.SUPERVISOR : DEMO_PROFILES.INVESTIGATOR);
    }
  }, []);

  const switchRole = (newRole: 'FIELD_INVESTIGATOR' | 'SUPERVISOR') => {
    setRole(newRole);
    const updated = newRole === 'SUPERVISOR' ? DEMO_PROFILES.SUPERVISOR : DEMO_PROFILES.INVESTIGATOR;
    setUser(updated);
    localStorage.setItem('pragati_role', newRole);
    localStorage.setItem('pragati_user', JSON.stringify(updated));
  };

  const login = (email: string, roleType: 'FIELD_INVESTIGATOR' | 'SUPERVISOR', zone?: string, name?: string) => {
    const base = roleType === 'SUPERVISOR' ? DEMO_PROFILES.SUPERVISOR : DEMO_PROFILES.INVESTIGATOR;
    const updatedUser: UserProfile = {
      ...base,
      email: email || base.email,
      name: name || (roleType === 'SUPERVISOR' ? 'Dr. R.K. Sharma' : 'Priya Patel'),
      zone: zone || base.zone,
      role: roleType,
    };
    setUser(updatedUser);
    setRole(roleType);
    setIsAuthenticated(true);
    localStorage.setItem('pragati_role', roleType);
    localStorage.setItem('pragati_user', JSON.stringify(updatedUser));
  };

  const register = (userData: {
    name: string;
    email: string;
    role: 'FIELD_INVESTIGATOR' | 'SUPERVISOR';
    designation: string;
    department?: string;
    zone: string;
    empId?: string;
  }) => {
    const newUser: UserProfile = {
      id: `usr_${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      designation: userData.designation,
      cadre: userData.role === 'SUPERVISOR' ? 'Indian Statistical Service (ISS)' : 'Subordinate Statistical Service (SSS)',
      employeeId: userData.empId || `MoSPI-${Date.now().toString().slice(-6)}`,
      zone: userData.zone,
      department: userData.department || 'Field Operations Division (FOD)',
      division: userData.department || 'Field Operations Division (FOD)',
      experienceYears: userData.role === 'SUPERVISOR' ? 12 : 3,
      joiningDate: new Date().toISOString().split('T')[0],
      readinessScore: 78.0,
      certifiedStatus: true,
      lastActive: 'Just Now',
      avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,
    };
    setUser(newUser);
    setRole(userData.role);
    setIsAuthenticated(true);
    localStorage.setItem('pragati_role', userData.role);
    localStorage.setItem('pragati_user', JSON.stringify(newUser));
    localStorage.removeItem('pragati_last_result');
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('pragati_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, role, switchRole, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
