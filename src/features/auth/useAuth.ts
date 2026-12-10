// FILE: src/features/auth/useAuth.ts
import { useContext } from 'react';
import { AuthContext } from './authContext';
import { AppError } from '@/lib/errors';

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new AppError('AUTH_CONTEXT', 'useAuth must be used within AuthProvider');
  return ctx;
}