export type LengthMode = 'short' | 'default' | 'detailed';
export type PurposeMode = 'meditation' | 'study' | 'sermon';

export interface CommentaryOptions {
  passage: string;
  length: LengthMode;
  purpose: PurposeMode;
  sessionContext?: SessionMessage[];
}

export interface SessionOptions {
  length: LengthMode;
  purpose: PurposeMode;
}

export interface SessionMessage {
  role: 'user' | 'assistant';
  content: string;
  passage?: string;
  options?: SessionOptions;
  timestamp: number;
}

export interface ParsedPassage {
  book: string;
  bookKorean: string;
  chapter: number;
  startVerse?: number;
  endVerse?: number;
  isWholeChapter: boolean;
  verseCount?: number;
  raw: string;
}

export type FollowUpAction =
  | 'shorten'
  | 'sermon'
  | 'deepWord'
  | 'controversy'
  | 'nextSection';

export interface CommentaryRequest {
  passage: string;
  length: LengthMode;
  purpose: PurposeMode;
  action?: FollowUpAction;
  sessionContext?: SessionMessage[];
}
