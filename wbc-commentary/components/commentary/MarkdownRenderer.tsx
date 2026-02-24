'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Components } from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

const components: Components = {
  // 인용문 — WBC 스타일 직접 인용 강조
  blockquote({ children }) {
    return (
      <blockquote className="my-4 border-l-4 border-amber-500 bg-amber-50 pl-4 pr-3 py-3 rounded-r-md text-stone-700 italic">
        {children}
      </blockquote>
    );
  },
  // 제목
  h1({ children }) {
    return (
      <h1 className="text-2xl font-bold text-stone-900 mt-2 mb-4 pb-2 border-b-2 border-amber-500">
        {children}
      </h1>
    );
  },
  h2({ children }) {
    return (
      <h2 className="text-xl font-bold text-stone-800 mt-6 mb-3 pb-1 border-b border-stone-200">
        {children}
      </h2>
    );
  },
  h3({ children }) {
    return (
      <h3 className="text-lg font-semibold text-stone-700 mt-4 mb-2">
        {children}
      </h3>
    );
  },
  // 단락
  p({ children }) {
    return <p className="text-stone-700 leading-relaxed mb-3">{children}</p>;
  },
  // 강조
  strong({ children }) {
    return <strong className="font-semibold text-stone-900">{children}</strong>;
  },
  // 구분선
  hr() {
    return <hr className="my-6 border-stone-200" />;
  },
  // 리스트
  ul({ children }) {
    return <ul className="list-disc list-outside pl-5 mb-3 space-y-1 text-stone-700">{children}</ul>;
  },
  ol({ children }) {
    return (
      <ol className="list-decimal list-outside pl-5 mb-3 space-y-1 text-stone-700">{children}</ol>
    );
  },
  li({ children }) {
    return <li className="leading-relaxed">{children}</li>;
  },
  // 테이블 — 원어 키워드 표
  table({ children }) {
    return (
      <div className="overflow-x-auto my-4">
        <table className="w-full text-sm border-collapse border border-stone-200 rounded-lg overflow-hidden">
          {children}
        </table>
      </div>
    );
  },
  thead({ children }) {
    return <thead className="bg-stone-100">{children}</thead>;
  },
  th({ children }) {
    return (
      <th className="px-3 py-2 text-left font-semibold text-stone-700 border border-stone-200">
        {children}
      </th>
    );
  },
  td({ children }) {
    return (
      <td className="px-3 py-2 text-stone-700 border border-stone-200 align-top">{children}</td>
    );
  },
  tr({ children }) {
    return <tr className="even:bg-stone-50">{children}</tr>;
  },
  // 코드
  code({ children, className }) {
    const isBlock = className?.startsWith('language-');
    if (isBlock) {
      return (
        <pre className="bg-stone-800 text-stone-100 rounded-md p-4 overflow-x-auto my-3 text-sm">
          <code>{children}</code>
        </pre>
      );
    }
    return (
      <code className="bg-stone-100 text-amber-700 px-1 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    );
  },
};

export default function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
  return (
    <div className={`prose-stone max-w-none ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
