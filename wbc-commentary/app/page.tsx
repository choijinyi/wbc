'use client';

import { useState, useCallback } from 'react';
import CommentaryForm from '@/components/commentary/CommentaryForm';
import CommentaryOutput from '@/components/commentary/CommentaryOutput';
import FollowUpActions from '@/components/commentary/FollowUpActions';
import SessionHistory from '@/components/commentary/SessionHistory';
import { useCommentary } from '@/hooks/useCommentary';
import { useSession } from '@/hooks/useSession';
import { FollowUpAction, LengthMode, PurposeMode, SessionMessage, SessionOptions } from '@/types';

export default function Home() {
  const { content, isLoading, error, generate, reset } = useCommentary();
  const { history, addMessage, clearHistory, getContext } = useSession();

  const [currentPassage, setCurrentPassage] = useState('');
  const [currentLength, setCurrentLength] = useState<LengthMode>('default');
  const [currentPurpose, setCurrentPurpose] = useState<PurposeMode>('study');
  const [hasResult, setHasResult] = useState(false);

  const handleSubmit = useCallback(
    async (passage: string, length: LengthMode, purpose: PurposeMode) => {
      setCurrentPassage(passage);
      setCurrentLength(length);
      setCurrentPurpose(purpose);
      setHasResult(true);

      const opts: SessionOptions = { length, purpose };
      addMessage('user', `${passage} 주석 (${length}, ${purpose})`, passage, opts);

      await generate({ passage, length, purpose, sessionContext: getContext() });
    },
    [generate, addMessage, getContext]
  );

  const handleFollowUp = useCallback(
    async (action: FollowUpAction) => {
      const actionLabels: Record<FollowUpAction, string> = {
        shorten: '요약 재출력',
        sermon: '설교 개요 변환',
        deepWord: '원어 심층 분석',
        controversy: '논쟁점 분석',
        nextSection: '다음 단락 계속',
      };

      const opts: SessionOptions = { length: currentLength, purpose: currentPurpose };
      addMessage(
        'user',
        `[후속 요청] ${actionLabels[action]}: ${currentPassage}`,
        currentPassage,
        opts
      );

      await generate({
        passage: currentPassage,
        length: currentLength,
        purpose: currentPurpose,
        action,
        sessionContext: getContext(),
      });
    },
    [generate, addMessage, getContext, currentPassage, currentLength, currentPurpose]
  );

  const handleSelectHistory = useCallback(
    (msg: SessionMessage) => {
      if (msg.passage && msg.options) {
        handleSubmit(msg.passage, msg.options.length, msg.options.purpose);
      }
    },
    [handleSubmit]
  );

  const handleReset = useCallback(() => {
    reset();
    setHasResult(false);
    setCurrentPassage('');
  }, [reset]);

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* 입력 카드 */}
      <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-stone-800">성경 본문 입력</h2>
          {hasResult && (
            <button
              onClick={handleReset}
              className="text-sm text-stone-400 hover:text-stone-600 transition-colors"
            >
              초기화
            </button>
          )}
        </div>
        <CommentaryForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>

      {/* 후속 액션 */}
      {hasResult && (
        <FollowUpActions
          onAction={handleFollowUp}
          isLoading={isLoading}
          passage={currentPassage}
        />
      )}

      {/* 주석 출력 */}
      <CommentaryOutput
        content={content}
        isLoading={isLoading}
        error={error}
        passage={currentPassage}
      />

      {/* 세션 히스토리 */}
      <SessionHistory
        history={history}
        onClear={clearHistory}
        onSelectMessage={handleSelectHistory}
      />
    </main>
  );
}
