import { ParsedPassage } from '@/types';
import { BIBLE_BOOK_MAP, LONG_PASSAGE_THRESHOLD } from './constants';

function findBook(token: string): { korean: string; english: string; chapters: number } | null {
  // 직접 매핑
  if (BIBLE_BOOK_MAP[token]) return BIBLE_BOOK_MAP[token];

  // 부분 매핑 (예: "사도행전" → "행")
  for (const [key, val] of Object.entries(BIBLE_BOOK_MAP)) {
    if (token.startsWith(key) || key.startsWith(token)) {
      return val;
    }
  }
  return null;
}

export function parsePassage(input: string): ParsedPassage | null {
  const raw = input.trim();

  // 패턴: "책 장:절-절" or "책 장:절" or "책 장장"
  // 예: 행 3:1-10, 롬 8:1-17, 마 5장, 창세기 1:1-10
  const pattern =
    /^([가-힣a-zA-Z]+\d*[가-힣a-zA-Z]*)\s*(\d+)(?:[장章])?\s*(?:[:|:]\s*(\d+)\s*(?:[-~]\s*(\d+))?(?:[절節])?)?/;

  const match = raw.match(pattern);
  if (!match) return null;

  const [, bookRaw, chapterStr, startVerseStr, endVerseStr] = match;
  const book = findBook(bookRaw);
  if (!book) return null;

  const chapter = parseInt(chapterStr, 10);
  const startVerse = startVerseStr ? parseInt(startVerseStr, 10) : undefined;
  const endVerse = endVerseStr ? parseInt(endVerseStr, 10) : undefined;
  const isWholeChapter = !startVerse;
  const verseCount =
    startVerse && endVerse ? endVerse - startVerse + 1 : isWholeChapter ? 50 : 1;

  return {
    book: book.english,
    bookKorean: book.korean,
    chapter,
    startVerse,
    endVerse,
    isWholeChapter,
    verseCount,
    raw,
  };
}

export function isLongPassage(parsed: ParsedPassage): boolean {
  return (parsed.verseCount ?? 0) >= LONG_PASSAGE_THRESHOLD;
}

export function formatPassageLabel(parsed: ParsedPassage): string {
  const { bookKorean, chapter, startVerse, endVerse, isWholeChapter } = parsed;
  if (isWholeChapter) return `${bookKorean} ${chapter}장`;
  if (startVerse && endVerse) return `${bookKorean} ${chapter}:${startVerse}–${endVerse}`;
  if (startVerse) return `${bookKorean} ${chapter}:${startVerse}`;
  return parsed.raw;
}
