'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (pathname?.startsWith('/admin') || pathname?.startsWith('/login')) {
    return null;
  }

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path === '/reports' && pathname === '/reports') return true;
    if (path === '/logs' && pathname === '/logs') return true;
    return false;
  };

  const linkClass = (path: string) => {
    return isActive(path)
      ? 'text-primary border-b-2 border-surface-tint pb-1 font-mono-label text-mono-label transition-colors duration-300'
      : 'nav-link text-on-surface-variant hover:text-primary transition-colors duration-300 font-mono-label text-mono-label pb-1';
  };

  const handleConnectKernel = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (pathname === '/') {
      const element = document.getElementById('handshake');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      window.history.pushState(null, '', '#handshake');
    } else {
      router.push('/#handshake');
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/60 backdrop-blur-xl border-b border-outline-variant/20 shadow-[0_0_20px_rgba(0,219,233,0.1)] transition-all duration-300 ease-in-out h-20 flex justify-between items-center px-margin-mobile md:px-margin-desktop">
      <div className="flex items-center gap-base">
        <Link href="/" className="font-display-lg text-xl md:text-headline-md bg-gradient-to-r from-primary-container to-secondary bg-clip-text text-transparent font-extrabold tracking-tighter inline-block transition-transform duration-300 hover:scale-105 active:scale-95">
          HamsDev
        </Link>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-lg">
        <Link className={linkClass('/')} href="/">
          STACK
        </Link>
        <Link className={linkClass('/reports')} href="/reports">
          REPORT
        </Link>
        <Link className={linkClass('/logs')} href="/logs">
          EXECUTION_LOGS
        </Link>
      </nav>

      <div className="flex items-center gap-xs sm:gap-md">
        <button className="hidden sm:inline-block bg-primary-container text-on-primary-container px-4 py-2 rounded font-mono-label text-xs font-bold hover:scale-105 active:scale-95 transition-transform neural-glow cursor-pointer" onClick={handleConnectKernel}>
          CONNECT_KERNEL
        </button>
        <button
          className="md:hidden text-primary p-2 rounded-lg cursor-pointer hover:bg-white/5 active:scale-90 transition-all duration-200"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className={`material-symbols-outlined inline-block transition-transform duration-300 ${mobileMenuOpen ? 'rotate-90' : 'rotate-0'}`}>
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-surface-container-low border-b border-outline-variant/30 flex flex-col p-md gap-md md:hidden z-40 animate-dropdown-in">
          <Link
            className={`py-2 px-2 rounded-md border-b border-outline-variant/10 transition-all duration-200 hover:bg-white/5 hover:pl-4 active:scale-[0.98] ${isActive('/') ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
            href="/"
            onClick={() => setMobileMenuOpen(false)}
          >
            STACK
          </Link>
          <Link
            className={`py-2 px-2 rounded-md border-b border-outline-variant/10 transition-all duration-200 hover:bg-white/5 hover:pl-4 active:scale-[0.98] ${isActive('/reports') ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
            href="/reports"
            onClick={() => setMobileMenuOpen(false)}
          >
            REPORT
          </Link>
          <Link
            className={`py-2 px-2 rounded-md border-b border-outline-variant/10 transition-all duration-200 hover:bg-white/5 hover:pl-4 active:scale-[0.98] ${isActive('/logs') ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
            href="/logs"
            onClick={() => setMobileMenuOpen(false)}
          >
            EXECUTION_LOGS
          </Link>
          <div className="flex flex-col pt-sm border-t border-outline-variant/20 sm:hidden">
            <button className="w-full bg-primary-container text-on-primary-container py-3 rounded font-mono-label text-xs font-bold hover:scale-[1.02] active:scale-95 transition-transform neural-glow cursor-pointer text-center" onClick={handleConnectKernel}>
              CONNECT_KERNEL
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
