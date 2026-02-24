'use client';

import { FollowUpAction } from '@/types';

interface FollowUpActionsProps {
  onAction: (action: FollowUpAction) => void;
  isLoading: boolean;
  passage: string;
}

const ACTIONS: { id: FollowUpAction; label: string; icon: string; description: string }[] = [
  {
    id: 'shorten',
    label: '요약으로 재출력',
    icon: '📝',
    description: '핵심만 간결하게',
  },
  {
    id: 'sermon',
    label: '설교 개요',
    icon: '🎤',
    description: '3대지 설교 개요 생성',
  },
  {
    id: 'deepWord',
    label: '원어 심층 분석',
    icon: '🔍',
    description: '원어 단어 더 깊게',
  },
  {
    id: 'controversy',
    label: '논쟁점 분석',
    icon: '⚖️',
    description: '해석 논쟁점 상세 비교',
  },
  {
    id: 'nextSection',
    label: '다음 단락 계속',
    icon: '➡️',
    description: '이어지는 본문 주석',
  },
];

export default function FollowUpActions({ onAction, isLoading, passage }: FollowUpActionsProps) {
  if (!passage) return null;

  return (
    <div className="mt-4">
      <p className="text-xs text-stone-500 mb-2 font-medium">후속 액션</p>
      <div className="flex flex-wrap gap-2">
        {ACTIONS.map((action) => (
          <button
            key={action.id}
            onClick={() => onAction(action.id)}
            disabled={isLoading}
            title={action.description}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white border border-stone-200 hover:border-amber-400 hover:bg-amber-50 disabled:opacity-50 disabled:cursor-not-allowed text-stone-700 rounded-full transition-all shadow-sm"
          >
            <span>{action.icon}</span>
            <span>{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
