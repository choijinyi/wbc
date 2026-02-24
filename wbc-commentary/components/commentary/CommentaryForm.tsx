'use client';

import { useState, FormEvent } from 'react';
import { LengthMode, PurposeMode } from '@/types';

interface CommentaryFormProps {
  onSubmit: (passage: string, length: LengthMode, purpose: PurposeMode) => void;
  isLoading: boolean;
}

const EXAMPLE_PASSAGES = [
  '행 3:1-10',
  '롬 8:1-17',
  '마 5장',
  '요 1:1-18',
  '시 23편',
  '창 1:1-31',
];

export default function CommentaryForm({ onSubmit, isLoading }: CommentaryFormProps) {
  const [passage, setPassage] = useState('');
  const [length, setLength] = useState<LengthMode>('default');
  const [purpose, setPurpose] = useState<PurposeMode>('study');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!passage.trim()) return;
    onSubmit(passage.trim(), length, purpose);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* 본문 입력 */}
      <div>
        <label htmlFor="passage" className="block text-sm font-semibold text-stone-700 mb-1">
          성경 본문
        </label>
        <input
          id="passage"
          type="text"
          value={passage}
          onChange={(e) => setPassage(e.target.value)}
          placeholder="예: 행 3:1-10, 롬 8:1-17, 마 5장"
          className="w-full px-4 py-3 border border-stone-300 rounded-lg text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white"
          disabled={isLoading}
        />
        {/* 예시 버튼 */}
        <div className="flex flex-wrap gap-2 mt-2">
          {EXAMPLE_PASSAGES.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setPassage(ex)}
              className="text-xs px-2 py-1 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded border border-stone-200 transition-colors"
              disabled={isLoading}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {/* 옵션 선택 */}
      <div className="grid grid-cols-2 gap-4">
        {/* 분량 */}
        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">분량</label>
          <div className="flex rounded-lg overflow-hidden border border-stone-300">
            {(['short', 'default', 'detailed'] as LengthMode[]).map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setLength(val)}
                className={`flex-1 py-2 text-sm transition-colors ${
                  length === val
                    ? 'bg-amber-500 text-white font-semibold'
                    : 'bg-white text-stone-600 hover:bg-stone-50'
                }`}
                disabled={isLoading}
              >
                {val === 'short' ? '짧게' : val === 'default' ? '기본' : '자세히'}
              </button>
            ))}
          </div>
        </div>

        {/* 목적 */}
        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1">목적</label>
          <div className="flex rounded-lg overflow-hidden border border-stone-300">
            {(['meditation', 'study', 'sermon'] as PurposeMode[]).map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setPurpose(val)}
                className={`flex-1 py-2 text-sm transition-colors ${
                  purpose === val
                    ? 'bg-amber-500 text-white font-semibold'
                    : 'bg-white text-stone-600 hover:bg-stone-50'
                }`}
                disabled={isLoading}
              >
                {val === 'meditation' ? '묵상' : val === 'study' ? '성경공부' : '설교'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 제출 버튼 */}
      <button
        type="submit"
        disabled={isLoading || !passage.trim()}
        className="w-full py-3 px-6 bg-amber-500 hover:bg-amber-600 disabled:bg-stone-300 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-colors shadow-sm"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            주석 생성 중...
          </span>
        ) : (
          'WBC 스타일 주석 생성'
        )}
      </button>
    </form>
  );
}
