// FILE: src/hooks/useToast.ts
import { useCallback, useState } from 'react';

export interface ToastState {
  message: string | null;
  kind: 'info' | 'error' | 'success';
}

export function useToast() {
  const [state, setState] = useState<ToastState>({ message: null, kind: 'info' });
  const show = useCallback((message: string, kind: ToastState['kind'] = 'info') => {
    setState({ message, kind });
    setTimeout(() => setState({ message: null, kind: 'info' }), 3000);
  }, []);
  return { toast: state, show };
}