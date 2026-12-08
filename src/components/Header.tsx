'use client';

import { useEffect, useState } from 'react';
import { Brand, Line } from './Icons';

const nav = [
  { href: '#automation', label: '자동화' },
  { href: '#work', label: '앱' },
  { href: '#about', label: '일하는 방식' },
  { href: '#stack', label: '스택' },
  { href: '#contact', label: '연락' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    if (next) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {}
  };

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? '밝은 화면으로' : '어두운 화면으로'}
      className="flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:text-ink"
    >
      <Line name={dark ? 'sun' : 'moon'} className="h-5 w-5" />
    </button>
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open ? 'border-line bg-bg' : 'on-dark border-transparent bg-transparent'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="hit flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="text-[15px] font-bold tracking-[-0.02em]">임채명</span>
          <span className="text-xs text-faint">Forest_LIM</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="주요 메뉴">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="link text-sm text-muted">
              {item.label}
            </a>
          ))}
          <a
            href="https://github.com/Logic-Phantom"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
          >
            <Brand name="github" /> GitHub
          </a>
          <span className="-ml-4">{themeButton}</span>
        </nav>

        <div className="-mr-2 flex items-center md:hidden">
        {themeButton}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 h-px w-5 bg-ink transition-transform duration-200 ${
                open ? 'top-1.5 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 h-px w-5 bg-ink transition-transform duration-200 ${
                open ? 'top-1.5 -rotate-45' : 'top-3'
              }`}
            />
          </span>
        </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 bg-bg md:hidden">
          <nav className="wrap flex flex-col pt-6" aria-label="모바일 메뉴">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-5 text-2xl font-medium tracking-[-0.02em]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://github.com/Logic-Phantom"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 py-5 text-sm text-muted"
            >
              <Brand name="github" /> GitHub
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
