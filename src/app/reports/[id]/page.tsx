import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { reportsData, type ReportItem } from '@/data/reports';
import { readData } from '@/lib/dataStore';
import NeuralParticlesCanvas from '@/components/NeuralParticlesCanvas';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  return reportsData.map((report) => ({
    id: report.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params;
  const reports = await readData('reports') as ReportItem[];
  const report = reports.find((r) => r.id === id);
  
  if (!report) {
    return {
      title: 'Report Not Found | NEURAL_OS',
    };
  }
  
  return {
    title: `${report.title} | NEURAL_OS`,
    description: report.description,
  };
}

export default async function ReportDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const reports = await readData('reports') as ReportItem[];
  const report = reports.find((r) => r.id === id);

  if (!report) {
    notFound();
  }

  const isPrimary = report.theme === 'primary';
  const themeAccentClass = isPrimary ? 'text-surface-tint' : 'text-secondary';
  const themeBgClass = isPrimary ? 'bg-surface-tint/10' : 'bg-secondary/10';
  const themeBorderClass = isPrimary ? 'border-surface-tint/20' : 'border-secondary/20';

  return (
    <main className="relative pt-32 pb-xl px-margin-mobile md:px-margin-desktop min-h-screen max-w-[1000px] mx-auto flex-grow">
      {/* Background Layers */}
      <div className="fixed inset-0 bg-neural-mesh opacity-20 pointer-events-none z-0"></div>
      <div className="hero-blur z-0"></div>
      
      {/* Scanline Effect */}
      <div className="scanline pointer-events-none"></div>

      {/* Background Particles */}
      <NeuralParticlesCanvas />

      {/* Breadcrumb Navigation */}
      <div className="mb-lg relative z-10">
        <Link 
          href="/reports" 
          className="inline-flex items-center gap-xs font-mono-label text-mono-label text-outline hover:text-primary transition-colors cursor-pointer group"
        >
          <span className="material-symbols-outlined text-sm transition-transform group-hover:-translate-x-1">arrow_back</span>
          SYSTEM_BACK_TO_REPORTS
        </Link>
      </div>

      <article className="space-y-xl relative z-10">
        {/* Header Metadata */}
        <div className="space-y-md">
          <div className="flex flex-wrap items-center gap-md font-mono-label text-[12px] uppercase tracking-widest text-outline">
            <span className={`px-sm py-1 ${themeBgClass} border ${themeBorderClass} ${themeAccentClass} rounded-full`}>
              {report.tag}
            </span>
            <span>{report.date}</span>
            <span>{report.readTime}</span>
          </div>
          <h1 className="font-display-lg text-display-lg-mobile md:text-4xl text-white font-extrabold tracking-tight leading-tight break-words">
            {report.title}
          </h1>
          <div className="flex items-center gap-sm pt-sm border-b border-white/5 pb-md">
            <div className={`w-8 h-8 rounded-full ${themeBgClass} border ${themeBorderClass} flex items-center justify-center text-[10px] font-bold ${themeAccentClass}`}>
              {report.author.slice(0, 2)}
            </div>
            <span className="text-[12px] font-mono-code text-outline">AUTHOR NODE: {report.author}</span>
          </div>
        </div>

        {/* Hero Area (Image or Icon Box) */}
        {report.image ? (
          <div className={`glass-pane rounded-xl overflow-hidden border ${themeBorderClass} aspect-video relative bg-surface-container-low`}>
            <img 
              src={report.image} 
              alt={report.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-65"></div>
          </div>
        ) : (
          <div className={`glass-pane rounded-xl p-xl border ${themeBorderClass} flex flex-col items-center justify-center gap-md bg-surface-container-lowest/50`}>
            <span className={`material-symbols-outlined text-display-lg ${themeAccentClass}`}>{report.icon || 'terminal'}</span>
            <span className="font-mono-code text-mono-code text-outline">LOGIC_CORE_STREAM_RESOLVED</span>
          </div>
        )}

        {/* Abstract Box */}
        <div className={`glass-pane rounded-xl p-md border-l-4 border ${themeBorderClass} bg-surface-container-lowest/40`}>
          <h3 className={`font-mono-label text-mono-label ${themeAccentClass} uppercase tracking-wider mb-sm`}>
            REPORT_ABSTRACT
          </h3>
          <p className="font-body-base text-body-base text-on-surface-variant italic leading-relaxed opacity-95">
            {report.longDescription}
          </p>
        </div>

        {/* Dynamic Sections */}
        {report.sections && report.sections.map((section, idx) => (
          <div key={idx} className="space-y-md">
            <h2 className="font-headline-md text-white font-bold tracking-tight">
              {section.title}
            </h2>
            <p className="font-body-base text-body-base text-on-surface-variant leading-relaxed opacity-90 whitespace-pre-line">
              {section.content}
            </p>
          </div>
        ))}

        {/* Footer Actions */}
        <div className="pt-xl border-t border-white/5 flex flex-col sm:flex-row gap-md w-full justify-between items-center">
          <Link
            href="/reports"
            className="block w-full sm:inline-block sm:w-auto px-lg py-md text-center border border-white/10 text-on-surface font-headline-md text-body-base rounded-lg hover:bg-white/5 hover:scale-105 active:scale-95 transition-all font-bold cursor-pointer"
          >
            RETURN_TO_REPORTS
          </Link>
          <Link
            href="/#handshake"
            className={`block w-full sm:inline-block sm:w-auto px-lg py-md text-center bg-gradient-to-r ${isPrimary ? 'from-primary-container to-secondary' : 'from-secondary to-tertiary'} text-on-primary font-headline-md text-body-base rounded-lg hover:scale-105 active:scale-95 transition-transform neural-glow font-bold cursor-pointer`}
          >
            DISCUSS_RESEARCH
          </Link>
        </div>
      </article>
    </main>
  );
}
