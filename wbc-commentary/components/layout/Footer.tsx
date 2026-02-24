export default function Footer() {
  return (
    <footer className="bg-stone-900 border-t border-stone-700 text-stone-500 text-xs py-4 mt-auto">
      <div className="max-w-5xl mx-auto px-4 text-center space-y-1">
        <p>
          본 주석은 AI 생성 콘텐츠입니다. 중요한 신학적 판단은 공인된 원전 주석서와 목회자 지도를 따르시기 바랍니다.
        </p>
        <p className="text-stone-600">
          WBC 스타일 성경 주석 도우미 · Powered by Google Gemini
        </p>
      </div>
    </footer>
  );
}
