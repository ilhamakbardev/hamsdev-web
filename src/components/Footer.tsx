'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCurrentYear } from '@/lib/useClientDate';
import { footerData as seedFooterData, type FooterLink } from '@/data/footer';

type FooterPage = 'home' | 'logs' | 'reports';

/**
 * Per-page link styling. `base` covers the shared links (page: 'all'),
 * `accent` is used for the link unique to that page.
 */
const LINK_STYLES: Record<FooterPage, { base: string; accent: string }> = {
  home: {
    base: 'text-on-surface-variant hover:text-secondary transition-all hover:translate-x-1 active:scale-95 duration-200 font-mono-code text-mono-code',
    accent: 'text-primary underline font-mono-code text-mono-code transition-all hover:text-secondary hover:translate-x-1 active:scale-95 duration-200',
  },
  logs: {
    base: 'font-mono-code text-mono-code text-outline hover:text-secondary hover:drop-shadow-[0_0_6px_rgba(254,0,254,0.5)] transition-all hover:translate-x-1 active:scale-95 duration-200',
    accent: 'font-mono-code text-mono-code text-primary-fixed hover:text-primary transition-all hover:translate-x-1 active:scale-95 duration-200',
  },
  reports: {
    base: 'font-mono-code text-mono-code text-outline hover:text-secondary hover:drop-shadow-[0_0_6px_rgba(254,0,254,0.5)] transition-all hover:translate-x-1 active:scale-95 duration-200',
    accent: 'font-mono-code text-mono-code text-outline hover:text-secondary hover:drop-shadow-[0_0_6px_rgba(254,0,254,0.5)] transition-all hover:translate-x-1 active:scale-95 duration-200',
  },
};

/** Shared links first, then the link unique to this page, in data order. */
function linksFor(footerData: FooterLink[], page: FooterPage): FooterLink[] {
  return footerData.filter((link) => link.page === 'all' || link.page === page);
}

function FooterLinks({ footerData, page }: { footerData: FooterLink[]; page: FooterPage }) {
  const styles = LINK_STYLES[page];

  return (
    <>
      {linksFor(footerData, page).map((link) => {
        const className = link.page === 'all' ? styles.base : styles.accent;

        // Route in-app paths through <Link>; leave anchors and external URLs as <a>.
        return link.url.startsWith('/') ? (
          <Link key={link.id} href={link.url} className={className}>
            {link.label}
          </Link>
        ) : (
          <a
            key={link.id}
            href={link.url}
            className={className}
            {...(/^https?:\/\//.test(link.url)
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            {link.label}
          </a>
        );
      })}
    </>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const year = useCurrentYear();
  const [footerData, setFooterData] = useState<FooterLink[]>(seedFooterData);

  useEffect(() => {
    fetch('/api/data/footer').then((r) => r.json()).then(setFooterData).catch(() => {});
  }, []);

  if (pathname?.startsWith('/admin') || pathname?.startsWith('/login')) {
    return null;
  }

  const renderContent = () => {
    if (pathname === '/logs') {
      return (
        <>
          <div className="flex flex-col gap-sm">
            <span className="font-mono-label text-mono-label text-tertiary-fixed-dim">NEURAL_OS // CAREER_LOGS</span>
            <p className="font-mono-code text-mono-code text-secondary-fixed-dim" suppressHydrationWarning>©{year} NEURAL_OS // BUILT_FOR_THE_NEXT_CORE</p>
          </div>
          <div className="flex flex-wrap md:justify-end gap-md items-center">
            <FooterLinks footerData={footerData} page="logs" />
          </div>
        </>
      );
    }

    if (pathname === '/reports') {
      return (
        <>
          <div className="flex flex-col gap-md">
            <span className="font-mono-label text-mono-label text-tertiary-fixed-dim uppercase">NEURAL_OS // SYSTEM_STABLE</span>
            <p className="font-mono-code text-mono-code text-outline max-w-[24rem]" suppressHydrationWarning>
              Advanced intelligence indexing system for the {year} Kernel stack.
              Research validated via decentralized validation nodes.
            </p>
          </div>
          <div className="flex flex-wrap gap-md md:justify-end items-end">
            <FooterLinks footerData={footerData} page="reports" />
            <div className="w-full mt-sm md:text-right">
              <span className="font-mono-code text-[10px] text-outline/50 uppercase" suppressHydrationWarning>©{year} NEURAL_OS // STABLE_CHANNEL</span>
            </div>
          </div>
        </>
      );
    }

    // Default to Home page footer
    return (
      <>
        <div className="space-y-sm">
          <span className="font-mono-label text-mono-label text-secondary block uppercase">NEURAL_ARCHITECT</span>
          <p className="font-mono-code text-mono-code text-on-surface-variant/60 animate-pulse uppercase" suppressHydrationWarning>© {year}. EXECUTING AT RUNTIME.</p>
        </div>
        <div className="flex flex-wrap md:justify-end gap-md">
          <FooterLinks footerData={footerData} page="home" />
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
