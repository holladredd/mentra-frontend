'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider } from '../context/ThemeContext';
import { StudentProvider } from '../context/StudentContext';
import { CoachProvider } from '../context/CoachContext';

export function Providers({ children }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <StudentProvider>
            <CoachProvider>
              {children}
            </CoachProvider>
          </StudentProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
