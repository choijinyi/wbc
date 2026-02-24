'use client';

import { useState, useCallback, useRef } from 'react';
import { CommentaryRequest, FollowUpAction, LengthMode, PurposeMode, SessionMessage } from '@/types';

interface UseCommentaryReturn {
  content: string;
  isLoading: boolean;
  error: string | null;
  generate: (params: {
    passage: string;
    length: LengthMode;
    purpose: PurposeMode;
    action?: FollowUpAction;
    sessionContext?: SessionMessage[];
  }) => Promise<void>;
  reset: () => void;
}

export function useCommentary(): UseCommentaryReturn {
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const reset = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setContent('');
    setError(null);
    setIsLoading(false);
  }, []);

  const generate = useCallback(
    async ({
      passage,
      length,
      purpose,
      action,
      sessionContext,
    }: {
      passage: string;
      length: LengthMode;
      purpose: PurposeMode;
      action?: FollowUpAction;
      sessionContext?: SessionMessage[];
    }) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      setContent('');
      setError(null);
      setIsLoading(true);

      try {
        const requestBody: CommentaryRequest = {
          passage,
          length,
          purpose,
          action,
          sessionContext,
        };

        const response = await fetch('/api/commentary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestBody),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error || '주석 생성에 실패했습니다.');
        }

        if (!response.body) {
          throw new Error('스트림 응답을 받지 못했습니다.');
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const text = decoder.decode(value, { stream: true });
          setContent((prev) => prev + text);
        }
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        const message = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.';
        setError(message);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  return { content, isLoading, error, generate, reset };
}
