import type { Metadata, Viewport } from 'next';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import { released } from '@/data/projects';
import './globals.css';

const title = '임채명 — AI를 활용하는 개발자';
const description = `AI를 활용하는 개발자 임채명의 포트폴리오. 콘텐츠 제작부터 플랫폼 게시까지 자동화하고, 토스 미니앱 ${released.length}개를 출시했습니다.`;

export const metadata: Metadata = {
  title,
  description,
  manifest: '/manifest.json',
  openGraph: { title, description, type: 'website', locale: 'ko_KR' },
  appleWebApp: { capable: true, statusBarStyle: 'default', title: '임채명' },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: '/icon-192x192.svg', sizes: '192x192', type: 'image/svg+xml' },
      { url: '/icon-512x512.svg', sizes: '512x512', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.svg', sizes: '180x180', type: 'image/svg+xml' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

const swScript = `
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').then(function (reg) {
      if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      reg.addEventListener('updatefound', function () {
        var w = reg.installing;
        if (!w) return;
        w.addEventListener('statechange', function () {
          if (w.state === 'installed' && navigator.serviceWorker.controller) {
            w.postMessage({ type: 'SKIP_WAITING' });
            window.location.reload();
          }
        });
      });
    }).catch(function () {});
  });
}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: swScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
