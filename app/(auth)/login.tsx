// FILE: app/(auth)/login.tsx
import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Mail, Lock } from 'lucide-react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/features/auth/useAuth';
import { validateEmail, validatePassword } from '@/lib/validation';
import { getErrorMessage } from '@/lib/errors';
import { colors } from '@/theme';

export default function Login() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailErr, setEmailErr] = useState<string | null>(null);
  const [pwErr, setPwErr] = useState<string | null>(null);
  const [serverErr, setServerErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setServerErr(null);
    try {
      const e = validateEmail(email);
      const p = validatePassword(password);
      setEmailErr(null);
      setPwErr(null);
      setLoading(true);
      await signIn(e, p);
      router.replace('/(tabs)');
    } catch (err) {
      const msg = getErrorMessage(err);
      if (err instanceof Error && err.name === 'ValidationError') {
        if (err.message.toLowerCase().includes('email')) setEmailErr(msg);
        else setPwErr(msg);
      } else {
        setServerErr(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen padded>
      <Header showBack />
      <Text className="text-text-secondary text-xs font-bold uppercase tracking-widest mb-2">
        Account setup
      </Text>
      <Text className="text-text-primary text-3xl font-bold mb-1">Welcome back</Text>
      <Text className="text-text-secondary text-sm mb-6">
        Log in with the same account as your other phone.
      </Text>
      <Input
        label="Email address"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="alex@example.com"
        error={emailErr}
        leftIcon={<Mail size={16} color={colors.text.tertiary} />}
      />
      <Input
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        secureToggle
        placeholder="••••••••"
        error={pwErr}
        leftIcon={<Lock size={16} color={colors.text.tertiary} />}
      />
      {serverErr ? <Text className="text-accent-red text-xs mb-3">{serverErr}</Text> : null}
      <Button label="Log in" onPress={submit} loading={loading} />
      <Pressable onPress={() => router.replace('/(auth)/register')} className="mt-5 items-center">
        <Text className="text-accent-blueLight text-sm font-semibold">
          Don't have an account? Create one
        </Text>
      </Pressable>
    </Screen>
  );
}