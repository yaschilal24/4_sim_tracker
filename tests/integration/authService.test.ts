// FILE: tests/integration/authService.test.ts
import { authService } from '@/services/authService';

jest.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      signInWithPassword: jest.fn(async () => ({
        data: { user: { id: 'u1', email: 'a@b.com' }, session: { access_token: 'tok' } },
        error: null,
      })),
      signUp: jest.fn(async () => ({
        data: { user: { id: 'u1', email: 'a@b.com' }, session: { access_token: 'tok' } },
        error: null,
      })),
      signOut: jest.fn(async () => ({ error: null })),
    },
    from: jest.fn(() => ({
      upsert: jest.fn(async () => ({ error: null })),
    })),
  },
}));

describe('authService', () => {
  it('signs in', async () => {
    const session = await authService.signIn('a@b.com', 'Abcdef12');
    expect(session?.userId).toBe('u1');
  });
  it('signs up', async () => {
    const session = await authService.signUp('a@b.com', 'Abcdef12');
    expect(session?.accessToken).toBe('tok');
  });
  it('signs out', async () => {
    await expect(authService.signOut()).resolves.toBeUndefined();
  });
});