// FILE: tests/unit/validation.test.ts
import { validateEmail, validatePassword, validatePairingCode } from '@/lib/validation';

describe('validation', () => {
  it('accepts a valid email', () => {
    expect(validateEmail('  Alex@Example.com ')).toBe('alex@example.com');
  });
  it('rejects an invalid email', () => {
    expect(() => validateEmail('not-an-email')).toThrow();
  });
  it('accepts a strong password', () => {
    expect(validatePassword('Abcdef12')).toBe('Abcdef12');
  });
  it('rejects a weak password', () => {
    expect(() => validatePassword('short')).toThrow();
  });
  it('accepts a 6-digit code', () => {
    expect(validatePairingCode('123456')).toBe('123456');
  });
  it('rejects a short pairing code', () => {
    expect(() => validatePairingCode('123')).toThrow();
  });
});