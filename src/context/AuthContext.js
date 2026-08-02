'use client';

import { createContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useMutation, useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Fetch current user query
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['currentUser'],
    queryFn: async () => {
      const response = await api.get('/auth/me');
      return response.data;
    },
    enabled: false, // Don't fetch automatically until we verify token exists in localStorage (or similar logic)
    retry: 1
  });

  useEffect(() => {
    // Load dummy user for demo purposes
    const savedRole = localStorage.getItem('demoRole');
    if (savedRole) {
      setUser({ id: 1, name: 'Demo User', email: 'demo@mentra.com', role: savedRole });
    } else if (data) {
      setUser(data);
    }
  }, [data]);

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: async (credentials) => {
      const response = await api.post('/auth/login', credentials);
      return response.data;
    },
    onSuccess: (data) => {
      localStorage.setItem('token', data.token);
      setUser(data.user);
    },
    onError: (error) => {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: error.response?.data?.message || 'Invalid credentials. Please try again.',
      });
    }
  });

  const login = async (email, password) => {
    return loginMutation.mutateAsync({ email, password });
  };

  const demoLogin = (role) => {
    const dummyUser = { id: 1, name: 'Demo User', email: 'demo@mentra.com', role };
    setUser(dummyUser);
    localStorage.setItem('demoRole', role);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('demoRole');
    setUser(null);
  };

  const value = {
    user,
    isLoading: isLoading || loginMutation.isPending,
    login,
    demoLogin,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
