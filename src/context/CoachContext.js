'use client';

import { createContext } from 'react';
import api from '../services/api';
import { useQuery } from '@tanstack/react-query';

export const CoachContext = createContext();

export function CoachProvider({ children }) {
  // Example API calls related to Coach logic
  const fetchCoachProfile = async () => {
    const response = await api.get('/coach/profile');
    return response.data;
  };

  const { data: profile, isLoading } = useQuery({
    queryKey: ['coachProfile'],
    queryFn: fetchCoachProfile,
    enabled: false,
  });

  const value = {
    profile,
    isLoading
  };

  return (
    <CoachContext.Provider value={value}>
      {children}
    </CoachContext.Provider>
  );
}
