import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { readData } from '@/lib/dataStore';
import { portfolioData, type PortfolioProject } from '@/data/portfolio';
import { type ReportItem } from '@/data/reports';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  return portfolioData.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params;
  const projects = await readData('portfolio') as PortfolioProject[];
  const project = projects.find((p) => p.id === id);
  
  if (!project) {
    return {
      title: 'Project Not Found | NEURAL_OS',
    };
  }
  
  return {
    title: `${project.title} | NEURAL_OS`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const projects = await readData('portfolio') as PortfolioProject[];
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  // A technical report may share this project's id → deep-link to it.
  const reports = await readData('reports') as ReportItem[];
  const report = reports.find((r) => r.id === project.id);

  const isPrimary = project.theme === 'primary';
  const themeAccentClass = isPrimary ? 'text-primary' : 'text-secondary';
  const themeBgClass = isPrimary ? 'bg-primary/10' : 'bg-secondary/10';
  const themeBorderClass = isPrimary ? 'border-primary/20' : 'border-secondary/20';
  const themeGlowClass = isPrimary ? 'shadow-[0_0_15px_rgba(0,240,255,0.15)]' : 'shadow-[0_0_15px_rgba(255,0,255,0.15)]';

  return (
    <main className="pt-32 pb-xl px-margin-mobile md:px-margin-desktop min-h-screen relative flex-grow">
      {/* Scanline Effect */}
      <div className="scanline pointer-events-none"></div>

      {/* Back Button / Breadcrumb */}
      <div className="mb-lg">
        <Link 
          href="/#portfolio" 
          className="inline-flex items-center gap-xs font-mono-label text-mono-label text-outline hover:text-primary transition-colors cursor-pointer group"
        >
          <span className="material-symbols-outlined text-sm transition-transform group-hover:-translate-x-1">arrow_back</span>
          SYSTEM_BACK_TO_HOME
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
        {/* Left Column: Media & Specifications */}
        <div className="lg:col-span-6 space-y-lg">
          <div className={`glass-pane rounded-xl overflow-hidden ${themeBorderClass} ${themeGlowClass} aspect-video relative bg-surface-container-low`}>
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-65"></div>
          </div>

          <div className="glass-pane rounded-xl p-md border-white/5 space-y-md">
            <h4 className="font-mono-label text-mono-label text-outline uppercase tracking-wider border-b border-white/5 pb-sm">
              SYSTEM_METADATA
            </h4>
            <div className="grid grid-cols-2 gap-md font-mono-code text-mono-code text-xs">
              <div className="transition-transform duration-200 hover:translate-x-1">
                <span className="text-outline block mb-1">ARCHITECTURE_PROTOCOL</span>
                <span className="text-on-surface font-semibold">{project.arch}</span>
              </div>
              <div className="transition-transform duration-200 hover:translate-x-1">
                <span className="text-outline block mb-1">CORE_INTEGRATIONS</span>
                <span className="text-on-surface font-semibold">{project.core}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Title, Details, & Action */}
        <div className="lg:col-span-6 space-y-xl flex flex-col justify-between">
          <div className="space-y-lg">
            <div className="space-y-sm">
              <div className={`inline-flex px-2 py-1 rounded-full ${themeBgClass} border ${themeBorderClass} font-mono-label text-[10px] ${themeAccentClass}`}>
                PROJECT_NODE: {project.id.toUpperCase()}
              </div>
              <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-background font-bold tracking-tight break-words">
                {project.title}
              </h1>
            </div>

            <div className="space-y-md">
              <h3 className={`font-mono-label text-mono-label ${themeAccentClass} uppercase tracking-wider border-b ${themeBorderClass} pb-1`}>
                PROJECT_ABSTRACT
              </h3>
              <p className="font-body-base text-body-base text-on-surface-variant leading-relaxed opacity-90">
                {project.longDescription}
              </p>
            </div>

            {project.features && (
              <div className="space-y-md">
                <h3 className={`font-mono-label text-mono-label ${themeAccentClass} uppercase tracking-wider border-b ${themeBorderClass} pb-1`}>
                  KEY_CAPABILITIES
                </h3>
                <ul className="space-y-sm">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex gap-sm items-start font-body-sm text-on-surface-variant leading-relaxed">
                      <span className={`${themeAccentClass} mt-1 text-[10px]`}>▶</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap gap-xs pt-md">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`chip-hover cursor-default px-3 py-1 rounded-full ${themeBgClass} border ${themeBorderClass} font-mono-label text-[10px] ${themeAccentClass}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-xl flex flex-col sm:flex-row flex-wrap gap-md w-full">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-xs w-full sm:w-auto px-lg py-md text-center border ${themeBorderClass} ${themeBgClass} ${themeAccentClass} font-headline-md text-body-base rounded-lg hover:scale-105 active:scale-95 transition-transform font-bold cursor-pointer`}
              >
                <span className="material-symbols-outlined text-base">open_in_new</span>
                LAUNCH_LIVE_BUILD
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-xs w-full sm:w-auto px-lg py-md text-center border border-white/10 text-on-surface font-headline-md text-body-base rounded-lg hover:bg-white/5 hover:scale-105 active:scale-95 transition-all font-bold cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">code</span>
                VIEW_SOURCE
              </a>
            )}
            {report && (
              <Link
                href={`/reports/${report.id}`}
                className="inline-flex items-center justify-center gap-xs w-full sm:w-auto px-lg py-md text-center border border-white/10 text-on-surface font-headline-md text-body-base rounded-lg hover:bg-white/5 hover:scale-105 active:scale-95 transition-all font-bold cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">description</span>
                READ_TECH_REPORT
              </Link>
            )}
            <Link
              href="/#handshake"
              className={`block w-full sm:inline-block sm:w-auto px-lg py-md text-center bg-gradient-to-r ${isPrimary ? 'from-primary-container to-secondary' : 'from-secondary to-tertiary'} text-on-primary font-headline-md text-body-base rounded-lg hover:scale-105 active:scale-95 transition-transform neural-glow font-bold cursor-pointer`}
            >
              DISCUSS_PROJECT
            </Link>
            <Link
              href="/#portfolio"
              className="block w-full sm:inline-block sm:w-auto px-lg py-md text-center border border-white/10 text-on-surface font-headline-md text-body-base rounded-lg hover:bg-white/5 hover:scale-105 active:scale-95 transition-all font-bold cursor-pointer"
            >
              BACK_TO_GRID
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
