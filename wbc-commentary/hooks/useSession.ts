'use client';

import { useState, useCallback } from 'react';
import { SessionMessage, SessionOptions, LengthMode, PurposeMode } from '@/types';

interface UseSessionReturn {
  history: SessionMessage[];
  addMessage: (role: 'user' | 'assistant', content: string, passage?: string, options?: SessionOptions) => void;
  clearHistory: () => void;
  getContext: () => SessionMessage[];
}

export function useSession(): UseSessionReturn {
  const [history, setHistory] = useState<SessionMessage[]>([]);

  const addMessage = useCallback(
    (
      role: 'user' | 'assistant',
      content: string,
      passage?: string,
      options?: SessionOptions
    ) => {
      const message: SessionMessage = {
        role,
        content,
        passage,
        options,
        timestamp: Date.now(),
      };
      setHistory((prev) => [...prev, message]);
    },
    []
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const getContext = useCallback(() => {
    // 최근 6개 메시지만 컨텍스트로 전달
    return history.slice(-6);
  }, [history]);

  return { history, addMessage, clearHistory, getContext };
}
