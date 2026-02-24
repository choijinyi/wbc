import type { Metadata } from 'next';
import { Noto_Serif_KR, Noto_Sans_KR } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const notoSerifKR = Noto_Serif_KR({
  variable: '--font-noto-serif-kr',
  subsets: ['latin'],
  weight: ['400', '600', '700'],
});

const notoSansKR = Noto_Sans_KR({
  variable: '--font-noto-sans-kr',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  title: 'WBC 스타일 성경 주석',
  description: '성경 본문을 입력하면 WBC 스타일 주석을 AI로 생성합니다. 원어, 문맥, 신학, 적용까지 체계적으로 제공.',
  keywords: ['성경 주석', 'WBC', '성경 공부', '원어 분석', '성경 연구'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${notoSerifKR.variable} ${notoSansKR.variable} antialiased bg-stone-50 min-h-screen flex flex-col`}
        style={{ fontFamily: 'var(--font-noto-sans-kr), sans-serif' }}
      >
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
