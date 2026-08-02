'use client';

import { createContext } from 'react';
import api from '../services/api';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';

export const StudentContext = createContext();

export function StudentProvider({ children }) {
  // Example API calls related to Student logic
  const fetchStudentProfile = async () => {
    const response = await api.get('/student/profile');
    return response.data;
  };

  const { data: profile, isLoading } = useQuery({
    queryKey: ['studentProfile'],
    queryFn: fetchStudentProfile,
    enabled: false, // Set to true when user is authenticated
  });

  const value = {
    profile,
    isLoading
  };

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
}
