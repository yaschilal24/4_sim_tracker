// FILE: app/(auth)/register.tsx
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

export default function Register() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [emailErr, setEmailErr] = useState<string | null>(null);
  const [pwErr, setPwErr] = useState<string | null>(null);
  const [confirmErr, setConfirmErr] = useState<string | null>(null);
  const [serverErr, setServerErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setServerErr(null);
    try {
      const e = validateEmail(email);
      const p = validatePassword(password);
      if (p !== confirm) {
        setConfirmErr('Passwords do not match');
        return;
      }
      setEmailErr(null);
      setPwErr(null);
      setConfirmErr(null);
      setLoading(true);
      await signUp(e, p);
      router.replace('/(auth)/role');
    } catch (err) {
      const msg = getErrorMessage(err);
      if (err instanceof Error && err.name === 'ValidationError') {
        if (err.message.toLowerCase().includes('email')) setEmailErr(msg);
        else if (err.message.toLowerCase().includes('password')) setPwErr(msg);
        else setConfirmErr(msg);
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
      <Text className="text-text-primary text-3xl font-bold mb-1">Create your account</Text>
      <Text className="text-text-secondary text-sm mb-6">
        Use one account on both of your phones.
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
      <Input
        label="Confirm password"
        value={confirm}
        onChangeText={setConfirm}
        secureTextEntry
        secureToggle
        placeholder="••••••••"
        error={confirmErr}
        leftIcon={<Lock size={16} color={colors.text.tertiary} />}
      />
      {serverErr ? <Text className="text-accent-red text-xs mb-3">{serverErr}</Text> : null}
      <Button label="Create account" onPress={submit} loading={loading} />
      <Pressable onPress={() => router.replace('/(auth)/login')} className="mt-5 items-center">
        <Text className="text-accent-blueLight text-sm font-semibold">
          Already have an account? Log in
        </Text>
      </Pressable>
      <View className="mt-8 bg-accent-green/10 rounded-xl p-3 border border-accent-green/20">
        <Text className="text-accent-green text-xs font-bold uppercase tracking-wide">
          Your devices stay in your control
        </Text>
        <Text className="text-text-secondary text-xs mt-1">
          You'll approve SMS access on each phone during setup.
        </Text>
      </View>
    </Screen>
  );
}