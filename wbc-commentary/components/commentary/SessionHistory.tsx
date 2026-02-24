'use client';

import { SessionMessage } from '@/types';

interface SessionHistoryProps {
  history: SessionMessage[];
  onClear: () => void;
  onSelectMessage: (msg: SessionMessage) => void;
}

export default function SessionHistory({ history, onClear, onSelectMessage }: SessionHistoryProps) {
  const userMessages = history.filter((m) => m.role === 'user');

  if (userMessages.length === 0) return null;

  return (
    <div className="rounded-lg border border-stone-200 bg-stone-50 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-stone-700">세션 히스토리</h3>
        <button
          onClick={onClear}
          className="text-xs text-stone-400 hover:text-red-500 transition-colors"
        >
          전체 삭제
        </button>
      </div>
      <div className="space-y-2">
        {userMessages.map((msg) => (
          <button
            key={msg.timestamp}
            onClick={() => onSelectMessage(msg)}
            className="w-full text-left px-3 py-2 text-sm bg-white border border-stone-200 hover:border-amber-400 hover:bg-amber-50 rounded-lg transition-all text-stone-700 truncate"
            title={msg.content}
          >
            <span className="text-amber-600 font-medium">{msg.passage || msg.content.slice(0, 30)}</span>
            {msg.options && (
              <span className="ml-2 text-xs text-stone-400">
                {msg.options.length === 'short' ? '짧게' : msg.options.length === 'default' ? '기본' : '자세히'} |{' '}
                {msg.options.purpose === 'meditation' ? '묵상' : msg.options.purpose === 'study' ? '성경공부' : '설교'}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
