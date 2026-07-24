'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin') || pathname?.startsWith('/login')) {
    return null;
  }

  const renderContent = () => {
    if (pathname === '/logs') {
      return (
        <>
          <div className="flex flex-col gap-sm">
            <span className="font-mono-label text-mono-label text-tertiary-fixed-dim">NEURAL_OS // CAREER_LOGS</span>
            <p className="font-mono-code text-mono-code text-secondary-fixed-dim">©2026 NEURAL_OS // BUILT_FOR_THE_NEXT_CORE</p>
          </div>
          <div className="flex flex-wrap md:justify-end gap-md items-center">
            <a className="font-mono-code text-mono-code text-outline hover:text-secondary hover:glow-sm transition-all hover:translate-x-1 duration-200" href="#">GITHUB</a>
            <a className="font-mono-code text-mono-code text-outline hover:text-secondary hover:glow-sm transition-all hover:translate-x-1 duration-200" href="#">LINKEDIN</a>
            <a className="font-mono-code text-mono-code text-outline hover:text-secondary hover:glow-sm transition-all hover:translate-x-1 duration-200" href="#">HUGGINGFACE</a>
            <Link className="font-mono-code text-mono-code text-primary-fixed" href="/#handshake">CONNECT_KERNEL</Link>
          </div>
        </>
      );
    }

    if (pathname === '/reports') {
      return (
        <>
          <div className="flex flex-col gap-md">
            <span className="font-mono-label text-mono-label text-tertiary-fixed-dim uppercase">NEURAL_OS // SYSTEM_STABLE</span>
            <p className="font-mono-code text-mono-code text-outline max-w-sm">
              Advanced intelligence indexing system for the 2026 Kernel stack.
              Research validated via decentralized validation nodes.
            </p>
          </div>
          <div className="flex flex-wrap gap-md md:justify-end items-end">
            <a className="font-mono-code text-mono-code text-outline hover:text-secondary hover:glow-sm transition-all hover:translate-x-1" href="#">GITHUB</a>
            <a className="font-mono-code text-mono-code text-outline hover:text-secondary hover:glow-sm transition-all hover:translate-x-1" href="#">LINKEDIN</a>
            <a className="font-mono-code text-mono-code text-outline hover:text-secondary hover:glow-sm transition-all hover:translate-x-1" href="#">HUGGINGFACE</a>
            <a className="font-mono-code text-mono-code text-outline hover:text-secondary hover:glow-sm transition-all hover:translate-x-1" href="#">SYSTEM_STATUS</a>
            <div className="w-full mt-sm md:text-right">
              <span className="font-mono-code text-[10px] text-outline/50 uppercase">©2026 NEURAL_OS // STABLE_CHANNEL</span>
            </div>
          </div>
        </>
      );
    }

    // Default to Home page footer
    return (
      <>
        <div className="space-y-sm">
          <span className="font-mono-label text-mono-label text-secondary block uppercase">NEURAL_ARCHITECT // PERSONAL_NARRATIVE</span>
          <p className="font-mono-code text-mono-code text-on-surface-variant/60 animate-pulse uppercase">© 2026 NEURAL_ARCHITECT. EXECUTING AT RUNTIME.</p>
        </div>
        <div className="flex flex-wrap md:justify-end gap-md">
          <a className="text-on-surface-variant hover:text-secondary transition-colors font-mono-code text-mono-code" href="#">GITHUB</a>
          <a className="text-on-surface-variant hover:text-secondary transition-colors font-mono-code text-mono-code" href="#">HUGGING_FACE</a>
          <a className="text-on-surface-variant hover:text-secondary transition-colors font-mono-code text-mono-code" href="#">LINKEDIN</a>
          <Link className="text-primary underline font-mono-code text-mono-code" href="/docs">DOCS.md</Link>
        </div>
      </>
    );
  };

  return (
    <footer className="w-full py-xl px-margin-mobile md:px-margin-desktop bg-surface-container-lowest border-t border-primary/10 grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
      {renderContent()}
    </footer>
  );
}
