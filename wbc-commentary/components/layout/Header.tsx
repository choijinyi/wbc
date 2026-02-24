'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-stone-900 text-stone-100 shadow-lg border-b border-stone-700">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center text-stone-900 font-bold text-sm">
            WBC
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">WBC 스타일 성경 주석</h1>
            <p className="text-xs text-stone-400">Word Biblical Commentary Style</p>
          </div>
        </Link>
        <nav className="text-sm text-stone-400 hidden sm:flex gap-4">
          <span className="px-2 py-1 bg-stone-800 rounded text-xs">gemini-1.5-pro</span>
        </nav>
      </div>
    </header>
  );
}
