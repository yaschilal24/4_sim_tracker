// FILE: src/lib/validation.ts
import { ValidationError } from './errors';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string {
  const trimmed = email.trim().toLowerCase();
  if (!trimmed) throw new ValidationError('Email is required', 'email');
  if (!EMAIL_REGEX.test(trimmed)) throw new ValidationError('Invalid email address', 'email');
  return trimmed;
}

export function validatePassword(password: string): string {
  if (!password) throw new ValidationError('Password is required', 'password');
  if (password.length < 8) throw new ValidationError('Password must be at least 8 characters', 'password');
  if (!/[A-Z]/.test(password)) throw new ValidationError('Password must contain an uppercase letter', 'password');
  if (!/[0-9]/.test(password)) throw new ValidationError('Password must contain a number', 'password');
  return password;
}

export function validatePairingCode(code: string): string {
  const trimmed = code.trim().replace(/\s/g, '');
  if (!/^\d{6}$/.test(trimmed)) throw new ValidationError('Pairing code must be 6 digits', 'code');
  return trimmed;
}

export function validateSimSlot(slot: number): number {
  if (!Number.isInteger(slot) || slot < 0 || slot > 3) {
    throw new ValidationError('SIM slot must be between 0 and 3', 'slot');
  }
  return slot;
}

export function safeJsonParse<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}