'use client';

import { useEffect, useState } from 'react';
import NeuralParticlesCanvas from '@/components/NeuralParticlesCanvas';
import { reportsData as seedReportsData, type ReportItem } from '@/data/reports';
import Link from 'next/link';

export default function ReportsPage() {
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState<'idle' | 'subscribing' | 'success'>('idle');
  const [reportsData, setReportsData] = useState<ReportItem[]>(seedReportsData);

  useEffect(() => {
    fetch('/api/data/reports').then((r) => r.json()).then(setReportsData).catch(() => {});
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubStatus('subscribing');
    setTimeout(() => {
      setSubStatus('success');
      setEmail('');
      setTimeout(() => setSubStatus('idle'), 5000);
    }, 1500);
  };

  const featuredReport = reportsData.find((r) => r.featured);
  const secondaryReports = reportsData.filter((r) => !r.featured);

  return (
    <main className="relative pt-32 pb-xl px-margin-mobile md:px-margin-desktop min-h-screen max-w-[1440px] mx-auto flex-grow">
      {/* Background Layers */}
      <div className="fixed inset-0 bg-neural-mesh opacity-20 pointer-events-none z-0"></div>
      <div className="hero-blur z-0"></div>
      
      {/* Scanline Effect */}
      <div className="scanline pointer-events-none"></div>

      {/* Web Component Three.js Background Animation */}
      <NeuralParticlesCanvas />

      {/* Header Section */}
      <header className="mb-lg space-y-xs relative z-10">
        <div className="flex items-center gap-sm">
          <span className="w-12 h-[1px] bg-surface-tint"></span>
          <p className="font-mono-label text-mono-label text-surface-tint uppercase tracking-[0.2em]">
            INTELLIGENCE_REPORTS_v2.4
          </p>
        </div>
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg font-extrabold tracking-tighter uppercase text-on-background break-words">
          RESEARCH<span className="text-surface-tint">&amp;</span>INSIGHTS
        </h1>
      </header>

      {/* Featured Report (Major Article) */}
      {featuredReport && (
        <article className="mb-xl group relative overflow-hidden rounded-xl glass-pane min-h-[500px] flex flex-col justify-end p-md md:p-lg z-10">
          <div className="absolute inset-0 z-0 overflow-hidden bg-surface-container-lowest/80">
            <img 
              className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 opacity-40" 
              alt={featuredReport.title} 
              src={featuredReport.image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/60 to-transparent"></div>
          </div>
          
          <div className="relative z-10 max-w-3xl space-y-md">
            <div className="flex flex-wrap items-center gap-md font-mono-label text-[12px] text-surface-tint uppercase tracking-widest">
              <span className="px-sm py-1 bg-surface-tint/10 border border-surface-tint/30 rounded-full">
                {featuredReport.tag}
              </span>
              <span className="text-outline">{featuredReport.date}</span>
              <span className="text-outline">{featuredReport.readTime}</span>
            </div>
            <h2 className="font-display-lg text-display-lg-mobile md:text-4xl text-white glow-cyan leading-tight font-bold break-words">
              {featuredReport.title}
            </h2>
            <p className="text-body-base text-on-surface-variant line-clamp-3">
              {featuredReport.description}
            </p>
            <div className="flex items-center gap-lg pt-base">
              <Link
                href={`/reports/${featuredReport.id}`}
                className="px-lg py-md bg-white/5 hover:bg-white/10 border border-white/20 rounded font-mono-label text-[12px] uppercase tracking-widest transition-all hover:scale-105 active:scale-95 group-hover:border-surface-tint cursor-pointer font-bold"
              >
                READ FULL REPORT
              </Link>
              <div className="flex items-center gap-sm">
                <span className="text-[11px] font-mono-code text-outline uppercase">BY: {featuredReport.author}</span>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Secondary Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter mb-xl relative z-10">
        {secondaryReports.map((report) => {
          const accentText = report.theme === 'primary' ? 'text-surface-tint' : 'text-secondary';
          const accentBg = report.theme === 'primary' ? 'bg-surface-tint/10' : 'bg-secondary/10';
          const accentBorder = report.theme === 'primary' ? 'border-surface-tint/20' : 'border-secondary/20';
          const hoverAccent = report.theme === 'primary' ? 'group-hover:text-surface-tint' : 'group-hover:text-secondary';

          if (report.image) {
            return (
              <article key={report.id} className="glass-pane rounded-xl overflow-hidden flex flex-col h-full group">
                <div className="h-56 relative overflow-hidden bg-surface-container-low">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    src={report.image}
                    alt={report.title}
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-sm py-1 ${accentBg} backdrop-blur-md border ${accentBorder} ${accentText} font-mono-label text-[10px] rounded uppercase`}>
                      {report.tag}
                    </span>
                  </div>
                </div>
                <div className="p-md flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-sm font-mono-code text-[10px] text-outline">
                      <span>{report.date}</span>
                      <span>{report.readTime}</span>
                    </div>
                    <h3 className={`font-headline-md text-white mb-sm ${hoverAccent} transition-colors font-bold`}>
                      {report.title}
                    </h3>
                    <p className="text-body-sm text-on-surface-variant line-clamp-3 mb-md opacity-85">
                      {report.description}
                    </p>
                  </div>
                  <Link 
                    className={`inline-flex items-center gap-xs font-mono-label text-[11px] ${accentText} uppercase tracking-widest hover:gap-sm active:scale-95 transition-all cursor-pointer`} 
                    href={`/reports/${report.id}`}
                  >
                    CONTINUE READING <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </Link>
                </div>
              </article>
            );
          }

          return (
            <article key={report.id} className="glass-pane rounded-xl p-md flex flex-col h-full group justify-between">
              <div>
                <div className="mb-md flex justify-between items-start">
                  <div className={`p-base rounded-lg ${accentBg} border ${accentBorder} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                    <span className={`material-symbols-outlined ${accentText}`}>{report.icon}</span>
                  </div>
                  <span className="px-sm py-1 bg-surface-container-highest border border-outline-variant/30 text-outline font-mono-label text-[10px] rounded uppercase">
                    {report.tag}
                  </span>
                </div>
                <div>
                  <div className="flex gap-md font-mono-code text-[10px] text-outline mb-sm">
                    <span>{report.date}</span>
                    <span>{report.readTime}</span>
                  </div>
                  <h3 className={`font-headline-md text-white mb-sm ${hoverAccent} transition-colors font-bold`}>
                    {report.title}
                  </h3>
                  <p className="text-body-sm text-on-surface-variant mb-md opacity-85">
                    {report.description}
                  </p>
                </div>
              </div>
              <div className="pt-md border-t border-outline-variant/20 flex items-center justify-between mt-md">
                <Link 
                  className={`inline-flex items-center gap-xs font-mono-label text-[11px] ${accentText} uppercase tracking-widest hover:gap-sm active:scale-95 transition-all cursor-pointer`}
                  href={`/reports/${report.id}`}
                >
                  CONTINUE READING <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
                <div className="flex items-center gap-sm">
                  <span className="text-[11px] font-mono-code text-outline uppercase">BY: {report.author}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Newsletter / Subscribe Strip */}
      <section className="glass-pane rounded-xl p-md md:p-lg flex flex-col md:flex-row items-center justify-between gap-lg mb-xl neural-gradient-border relative z-10">
        <div className="space-y-xs">
          <h4 className="font-headline-md text-white uppercase tracking-tight font-bold">
            Sync Kernel Intelligence
          </h4>
          <p className="text-body-sm text-on-surface-variant">
            Receive weekly intelligence reports directly to your local node.
          </p>
        </div>
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row w-full md:w-auto gap-base">
          <input
            className="w-full md:w-80 bg-surface-container-lowest border border-outline-variant/30 text-mono-code text-sm rounded px-md py-md hover:border-surface-tint/50 focus:ring-surface-tint focus:border-surface-tint outline-none text-primary transition-colors"
            placeholder="KERNEL_ENDPOINT@MAIL.SYS"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={subStatus === 'subscribing' || subStatus === 'success'}
          />
          <button
            type="submit"
            disabled={subStatus === 'subscribing' || subStatus === 'success'}
            className="w-full sm:w-auto px-md sm:px-lg py-md bg-surface-tint text-on-primary font-bold text-mono-label uppercase tracking-widest rounded hover:shadow-[0_0_20px_rgba(0,219,233,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer disabled:opacity-50 disabled:hover:scale-100"
          >
            {subStatus === 'idle' && 'SUBSCRIBE'}
            {subStatus === 'subscribing' && 'SUBSCRIBING...'}
            {subStatus === 'success' && 'SUBSCRIBED ✓'}
          </button>
        </form>
      </section>
    </main>
  );
}
