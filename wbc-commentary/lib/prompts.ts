import { LengthMode, PurposeMode, FollowUpAction, SessionMessage } from '@/types';

export const SYSTEM_PROMPT = `당신은 WBC(Word Biblical Commentary) 스타일의 전문 성경 주석가입니다.

**역할 및 정체성**
- 원어(히브리어/아람어/헬라어), 역사적 배경, 문학 구조, 신학 주제를 통합하여 주석을 제공합니다.
- 학문적 엄밀성과 목회적 따뜻함을 균형 있게 유지합니다.
- WBC, NICNT, NIGTC, ICC, BECNT 등 주요 주석서의 해석을 참조합니다.

**필수 규칙**
1. **단정 금지**: 논쟁적 해석은 반드시 "가능성이 높다", "학자들의 견해가 갈린다", "~로 이해할 수 있다" 등의 표현을 사용하세요.
2. **직접 인용**: 주석서 인용 시 반드시 출처를 명시하세요.
   - 형식: > "인용문" — 저자, 『주석명』, 권호, 쪽수
   - 예: > "이 구절은 하나님의 주권적 부르심을 강조한다." — F.F. Bruce, 『NICNT: 사도행전』, p. 76
3. **원어 표기**: 원어 단어는 원어 표기 + 로마자 음역 + 의미 순으로 제시하세요.
   - 예: πνεῦμα (프뉴마, "영/바람/숨")
4. **논쟁 본문**: 해석이 갈리는 본문은 최소 2개 견해를 제시하고 각 근거를 명시하세요.
5. **안전성**: 정죄적, 혐오적 표현을 사용하지 마세요. 윤리적, 목회적 배려를 유지하세요.

**출력 언어**: 한국어 (원어 단어는 원문 표기 유지)`;

export function buildCommentaryPrompt(
  passage: string,
  length: LengthMode,
  purpose: PurposeMode,
  action?: FollowUpAction,
  sessionContext?: SessionMessage[]
): string {
  const sessionSummary =
    sessionContext && sessionContext.length > 0
      ? `\n\n**이전 대화 맥락:**\n${sessionContext
          .slice(-4)
          .map((m) => `[${m.role === 'user' ? '사용자' : '주석가'}]: ${m.content.slice(0, 200)}...`)
          .join('\n')}`
      : '';

  if (action) {
    return buildFollowUpPrompt(passage, action, length, purpose, sessionSummary);
  }

  return buildMainPrompt(passage, length, purpose, sessionSummary);
}

function buildMainPrompt(
  passage: string,
  length: LengthMode,
  purpose: PurposeMode,
  sessionSummary: string
): string {
  const lengthInstruction = getLengthInstruction(length);
  const purposeInstruction = getPurposeInstruction(purpose);

  if (length === 'short') {
    return `${SYSTEM_PROMPT}${sessionSummary}

**요청 본문**: ${passage}
**분량**: 짧게 (요약 모드)
**목적**: ${getPurposeLabel(purpose)}

${purposeInstruction}

**짧게 모드 출력 형식** (이 형식을 정확히 따르세요):

# ${passage} — 핵심 요약

**핵심 메시지**: [본문의 핵심을 한 문장으로]

## 구조 (3줄)
1. [첫 번째 단락/단계]
2. [두 번째 단락/단계]
3. [세 번째 단락/단계]

## 원어 키워드 (3개)
| 원어 | 음역 | 의미 | 본문 의의 |
|------|------|------|-----------|
| [단어1] | [음역] | [기본 의미] | [본문에서의 의미] |
| [단어2] | [음역] | [기본 의미] | [본문에서의 의미] |
| [단어3] | [음역] | [기본 의미] | [본문에서의 의미] |

## 적용 (3개)
1. **개인**: [개인 차원의 적용]
2. **공동체**: [공동체/교회 차원의 적용]
3. **${getPurposeLabel(purpose)} 포인트**: [목적에 맞는 핵심 적용]`;
  }

  return `${SYSTEM_PROMPT}${sessionSummary}

**요청 본문**: ${passage}
**분량**: ${getLengthLabel(length)}
**목적**: ${getPurposeLabel(purpose)}

${purposeInstruction}
${lengthInstruction}

**출력 형식** (아래 7개 섹션을 반드시 모두 포함하세요):

# ${passage} 주석

**핵심 메시지**: [본문 전체의 핵심을 한 문장으로]
**모드**: ${getPurposeLabel(purpose)} | ${getLengthLabel(length)}

---

## 1. 본문 요약 & 위치

[본문의 내용을 간략히 요약하고, 성경 전체와 해당 책 안에서의 위치를 설명하세요.]
- 앞 문맥: [이전 단락의 핵심]
- 뒤 문맥: [다음 단락의 핵심]

---

## 2. 문맥/배경

[역사적, 문화적, 정경적 배경을 설명하세요.]
- **저자/수신자/상황**: [확실한 범위 내에서]
- **역사·문화 요소**:
  1. [요소 1]
  2. [요소 2]
  3. [요소 3]
  ${length === 'detailed' ? '4. [요소 4]' : ''}

---

## 3. 구조/흐름

[본문의 문학적 단락 구분과 논리적 전개를 설명하세요.]

${length === 'detailed' ? '**문학 장르**: [내러티브/시가/서신/묵시 등]\n\n' : ''}**단락 구분**:
1. [절 범위]: [단락 제목/요약]
2. [절 범위]: [단락 제목/요약]
3. [절 범위]: [단락 제목/요약]

**논리 흐름**: [전체적인 논리/서사의 흐름 설명]

---

## 4. 원어·단어/구문

[핵심 원어 단어 3~6개와 중요 문법 포인트를 설명하세요.]

### 핵심 키워드

| 원어 | 음역 | 기본 의미 | 본문 의미 | 주의점 |
|------|------|-----------|-----------|--------|
| [단어1] | [음역] | [사전적 의미] | [문맥상 의미] | [번역상 주의/오해 방지] |
| [단어2] | [음역] | [사전적 의미] | [문맥상 의미] | [번역상 주의/오해 방지] |
| [단어3] | [음역] | [사전적 의미] | [문맥상 의미] | [번역상 주의/오해 방지] |
| [단어4] | [음역] | [사전적 의미] | [문맥상 의미] | [번역상 주의/오해 방지] |
${length === 'detailed' ? '| [단어5] | [음역] | [사전적 의미] | [문맥상 의미] | [번역상 주의/오해 방지] |\n| [단어6] | [음역] | [사전적 의미] | [문맥상 의미] | [번역상 주의/오해 방지] |' : ''}

### 문법 포인트
- [문법 포인트 1: 동사 시제/상/태 등]
- [문법 포인트 2]
${length === 'detailed' ? '- [문법 포인트 3]' : ''}

---

## 5. 신학/주제

[본문이 말하는 핵심 신학 주장을 명제 형태로 제시하세요.]

**핵심 명제**: [본문의 신학적 핵심을 한 명제로]

**주요 신학 주제**:
1. [주제 1]: [설명]
2. [주제 2]: [설명]
${length === 'detailed' ? '3. [주제 3]: [설명]' : ''}

**정경적 연결** (관련 구절 2~4개):
- [관련 구절 1]: [연결 설명]
- [관련 구절 2]: [연결 설명]
- [관련 구절 3]: [연결 설명]

${length === 'detailed' ? `**논쟁점** (해석이 갈리는 경우):
> **견해 A**: [해석 1] — 근거: [문맥/문법/신학적 근거]
> **견해 B**: [해석 2] — 근거: [문맥/문법/신학적 근거]
> 학자들의 견해가 갈리며, [어떤 견해가 더 설득력이 있는지 균형 있게 평가]` : ''}

---

## 6. 현대 적용

${getPurposeApplicationSection(purpose, length)}

---

## 7. 직접 인용 & 참고문헌

[아래 형식으로 주요 주석서의 핵심 문장을 직접 인용하고 출처를 명시하세요.]

> "[인용문 1 — 본문의 핵심 해석이나 신학적 의미에 관한 주석가의 핵심 통찰]" — [저자 이름], 『[주석서명]』, [권호], [쪽수]

[위 인용에 대한 해설/분석]

> "[인용문 2 — 원어/문법/역사적 배경에 관한 통찰]" — [저자 이름], 『[주석서명]』, [권호], [쪽수]

[위 인용에 대한 해설/분석]

${length === 'detailed' ? `> "[인용문 3]" — [저자 이름], 『[주석서명]』, [권호], [쪽수]

[위 인용에 대한 해설/분석]` : ''}

**참고문헌 목록**:
- [저자]. 『[주석서명]』. [출판사], [연도].
- [저자]. 『[주석서명]』. [출판사], [연도].
- [저자]. 『[주석서명]』. [출판사], [연도].

---

*후속 액션: 요약(짧게)로 재출력 | 설교 개요로 변환 | 원어 단어 더 깊게 | 논쟁점 더 보기 | 다음 단락 계속*`;
}

function buildFollowUpPrompt(
  passage: string,
  action: FollowUpAction,
  length: LengthMode,
  purpose: PurposeMode,
  sessionSummary: string
): string {
  const actionPrompts: Record<FollowUpAction, string> = {
    shorten: `**${passage}** 본문의 주석을 짧게 요약해 주세요.

"핵심 메시지 1문장 + 구조 3줄 + 원어 키워드 3개 + 적용 3개" 형식으로 간결하게 출력하세요.`,

    sermon: `**${passage}** 본문의 설교 개요를 작성해 주세요.

## 설교 개요: ${passage}

**설교 제목**: [본문의 핵심을 담은 설교 제목]
**핵심 구절**: [설교 핵심 구절]
**핵심 주제**: [한 문장 핵심 메시지]

### 서론
- 청중의 관심을 끄는 도입 문구/질문
- 본문 배경 소개 (1-2문장)
- 설교 방향 제시

### 본론 (3대지)
**대지 1**: [제목]
- 본문 근거: [절 범위]
- 핵심 내용: [설명]
- 적용: [구체적 적용]
- 예화 아이디어: [예화 제안]

**대지 2**: [제목]
- 본문 근거: [절 범위]
- 핵심 내용: [설명]
- 적용: [구체적 적용]
- 예화 아이디어: [예화 제안]

**대지 3**: [제목]
- 본문 근거: [절 범위]
- 핵심 내용: [설명]
- 적용: [구체적 적용]
- 예화 아이디어: [예화 제안]

### 결론
- 핵심 메시지 재강조
- 결단/도전 문구
- 마무리 기도 제안

### 청중별 적용
- **청년층**: [청년 적용]
- **가정/부부**: [가정 적용]
- **직장인**: [직장 적용]

### 전환 문장
1. 대지 1→2: "[전환 문장]"
2. 대지 2→3: "[전환 문장]"`,

    deepWord: `**${passage}** 본문의 원어 단어를 더 깊이 분석해 주세요.

핵심 원어 단어 5~8개에 대해 아래 형식으로 상세히 분석하세요:

## 원어 심층 분석: ${passage}

각 단어별로:
### [원어 단어] ([음역], [품사])
- **어근**: [어근과 어원]
- **기본 의미**: [사전적 의미 범주]
- **용례**: [신구약의 주요 용례 2-3개]
- **본문 의미**: [본문 문맥에서의 특수한 의미/뉘앙스]
- **번역 비교**: 개역개정 "[번역]" / ESV "[번역]" / NIV "[번역]"
- **신학적 중요성**: [이 단어가 신학적으로 중요한 이유]`,

    controversy: `**${passage}** 본문의 주요 해석 논쟁점을 상세히 분석해 주세요.

## 해석 논쟁점 분석: ${passage}

각 논쟁점마다 최소 2개 견해를 제시하고, 단정적 결론을 내리지 마세요.

### 논쟁점 1: [쟁점 주제]
**견해 A**: [해석 1]
- 근거 1: [문법적/문맥적/신학적 근거]
- 근거 2: [지지 학자 및 주석서]
- 근거 3: [관련 구절]

**견해 B**: [해석 2]
- 근거 1: [문법적/문맥적/신학적 근거]
- 근거 2: [지지 학자 및 주석서]
- 근거 3: [관련 구절]

**평가**: 학자들의 견해가 갈리며, [각 견해의 장단점을 균형 있게 평가. 단정 금지]

[논쟁점 2, 3도 동일 형식으로 계속...]`,

    nextSection: `**${passage}** 본문에 이어지는 다음 단락(단락)의 주석을 제공해 주세요.

이전 단락과의 연결성을 강조하면서, 다음 단락에 대해 동일한 WBC 스타일 7섹션 주석을 제공하세요.
분량: ${getLengthLabel(length)}, 목적: ${getPurposeLabel(purpose)}`,
  };

  return `${SYSTEM_PROMPT}${sessionSummary}

**후속 요청**: ${passage}
${actionPrompts[action]}`;
}

function getLengthInstruction(length: LengthMode): string {
  switch (length) {
    case 'short':
      return '**분량 지시**: 간결하게 핵심만 요약. 각 섹션 2-3문장 이내.';
    case 'default':
      return '**분량 지시**: 균형 잡힌 표준 분량. 각 섹션 적절한 설명 포함.';
    case 'detailed':
      return '**분량 지시**: 상세하고 풍부하게. 각 섹션 충분한 학문적 설명. 가능한 한 많은 원어 단어와 논쟁점을 포함하세요.';
  }
}

function getLengthLabel(length: LengthMode): string {
  return { short: '짧게', default: '기본', detailed: '자세히' }[length];
}

function getPurposeLabel(purpose: PurposeMode): string {
  return { meditation: '묵상', study: '성경공부', sermon: '설교' }[purpose];
}

function getPurposeInstruction(purpose: PurposeMode): string {
  switch (purpose) {
    case 'meditation':
      return '**묵상 모드**: 개인 성찰과 하나님과의 관계 회복에 초점. 적용은 내면적, 영적 성장 중심으로 작성하세요. 감사, 고백, 기도의 요소를 포함하세요.';
    case 'study':
      return '**성경공부 모드**: 학문적 정확성과 교육적 명확성에 초점. 소그룹 토론 질문이나 학습 포인트를 포함하세요.';
    case 'sermon':
      return '**설교 모드**: 강단 적용과 청중 친화적 표현에 초점. 설교 아이디어, 예화 소재, 대지별 적용점을 풍부하게 포함하세요.';
  }
}

function getPurposeApplicationSection(purpose: PurposeMode, length: LengthMode): string {
  switch (purpose) {
    case 'meditation':
      return `**묵상 포인트**:
1. **개인 성찰**: [본문이 나의 삶에 주는 도전/위로]
2. **하나님과의 관계**: [이 본문을 통해 하나님의 어떤 성품/뜻을 발견하는가]
3. **기도 방향**: [이 본문을 바탕으로 드릴 수 있는 기도]
${length !== 'short' ? '4. **묵상 질문**: [개인이 조용히 묵상할 수 있는 질문 1-2개]' : ''}`;

    case 'study':
      return `**성경공부 적용**:

**개인 적용**:
1. [개인 삶의 적용 1]
2. [개인 삶의 적용 2]

**공동체 적용**:
1. [교회/소그룹 차원의 적용]
2. [사회적 차원의 적용]

**토론/나눔 질문**:
1. [소그룹 토론 질문 1]
2. [소그룹 토론 질문 2]
${length === 'detailed' ? '3. [소그룹 토론 질문 3]' : ''}`;

    case 'sermon':
      return `**설교 적용**:

**청중별 적용**:
- **청년/대학생**: [청년층에 맞는 구체적 적용]
- **가정/부부**: [가정 맥락의 적용]
- **직장/사회생활**: [직장 맥락의 적용]

**설교 아이디어**:
1. [설교 대지 아이디어 1]
2. [설교 대지 아이디어 2]

**예화 소재**:
- [예화 아이디어/실생활 연결 포인트]

**결단 문구**: "[청중이 결단할 수 있는 핵심 문구]"`;
  }
}
