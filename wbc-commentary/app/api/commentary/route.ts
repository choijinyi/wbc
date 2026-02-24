import { NextRequest } from 'next/server';
import { generateCommentaryStream } from '@/lib/gemini';
import { buildCommentaryPrompt } from '@/lib/prompts';
import { CommentaryRequest } from '@/types';

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const body: CommentaryRequest = await req.json();
    const { passage, length, purpose, action, sessionContext } = body;

    if (!passage || !length || !purpose) {
      return new Response(
        JSON.stringify({ error: '본문, 분량, 목적을 모두 입력해 주세요.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const prompt = buildCommentaryPrompt(passage, length, purpose, action, sessionContext);
    const stream = await generateCommentaryStream(prompt);

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
        'Cache-Control': 'no-cache',
        'X-Accel-Buffering': 'no',
      },
    });
  } catch (error: unknown) {
    console.error('Commentary API error:', error);
    const message =
      error instanceof Error ? error.message : '주석 생성 중 오류가 발생했습니다.';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
