// FILE: tests/unit/errors.test.ts
import { AppError, AuthError, NetworkError, toAppError, getErrorMessage } from '@/lib/errors';

describe('errors', () => {
  it('wraps generic errors', () => {
    const e = toAppError(new Error('boom'));
    expect(e).toBeInstanceOf(AppError);
    expect(e.message).toBe('boom');
  });
  it('returns friendly messages', () => {
    expect(getErrorMessage(new AuthError('bad login'))).toBe('bad login');
  });
  it('handles non-error values', () => {
    expect(getErrorMessage('oops')).toBe('An unexpected error occurred.');
    expect(toAppError(undefined).message).toBe('undefined');
  });
});