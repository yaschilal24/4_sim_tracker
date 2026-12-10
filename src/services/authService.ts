// FILE: src/services/authService.ts
import { supabase } from '@/lib/supabase';
import { AuthError, toAppError } from '@/lib/errors';
import { AuthSession } from '@/types';

async function ensureProfile(userId: string, email: string): Promise<void> {
  const { error } = await supabase
    .from('profiles')
    .upsert({ id: userId, email }, { onConflict: 'id' });
  if (error) throw new AuthError('Failed to create profile', error);
}

export const authService = {
  async signIn(email: string, password: string): Promise<AuthSession | null> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw new AuthError(error.message, error);
      if (!data.user || !data.session) return null;
      await ensureProfile(data.user.id, data.user.email ?? email);
      return {
        userId: data.user.id,
        email: data.user.email ?? email,
        accessToken: data.session.access_token,
      };
    } catch (err) {
      throw toAppError(err);
    }
  },

  async signUp(email: string, password: string): Promise<AuthSession | null> {
    try {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) throw new AuthError(error.message, error);
      if (data.user) await ensureProfile(data.user.id, data.user.email ?? email);
      if (!data.session || !data.user) return null;
      return {
        userId: data.user.id,
        email: data.user.email ?? email,
        accessToken: data.session.access_token,
      };
    } catch (err) {
      throw toAppError(err);
    }
  },

  async signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) throw new AuthError('Sign out failed', error);
  },
};