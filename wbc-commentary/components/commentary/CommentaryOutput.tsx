'use client';

import { useEffect, useRef } from 'react';
import MarkdownRenderer from './MarkdownRenderer';

interface CommentaryOutputProps {
  content: string;
  isLoading: boolean;
  error: string | null;
  passage?: string;
}

export default function CommentaryOutput({
  content,
  isLoading,
  error,
  passage,
}: CommentaryOutputProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // 스트리밍 중 자동 스크롤
  useEffect(() => {
    if (isLoading && content) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [content, isLoading]);

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6">
        <div className="flex items-start gap-3">
          <svg className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5C2.57 18.333 3.532 20 5.072 20z" />
          </svg>
          <div>
            <h3 className="font-semibold text-red-800">오류가 발생했습니다</h3>
            <p className="text-sm text-red-700 mt-1">{error}</p>
            <p className="text-xs text-red-500 mt-2">
              API 키가 올바르게 설정되어 있는지 확인해 주세요.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!content && !isLoading) {
    return (
      <div className="rounded-lg border-2 border-dashed border-stone-200 bg-stone-50 p-12 text-center">
        <div className="text-stone-400 space-y-3">
          <svg className="h-12 w-12 mx-auto opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <p className="text-lg font-medium text-stone-500">성경 본문을 입력하고 주석을 생성해 보세요</p>
          <p className="text-sm text-stone-400">
            WBC 스타일로 원어 분석, 문맥, 신학, 적용까지 체계적으로 제공합니다
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-stone-200 bg-white shadow-sm overflow-hidden">
      {/* 헤더 바 */}
      {(content || isLoading) && (
        <div className="flex items-center justify-between px-4 py-2 bg-stone-50 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-500"></div>
            <span className="text-sm text-stone-600 font-medium">
              {passage ? `${passage} 주석` : 'WBC 주석'}
            </span>
          </div>
          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-stone-400">
              <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              생성 중...
            </div>
          )}
        </div>
      )}

      {/* 주석 본문 */}
      <div className="p-6">
        <MarkdownRenderer content={content} />
        {isLoading && (
          <span className="inline-block w-2 h-4 bg-amber-500 animate-pulse ml-0.5 align-text-bottom" />
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
