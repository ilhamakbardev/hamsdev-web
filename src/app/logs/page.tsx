'use client';

import { timelineData } from '@/data/timeline';

const themeConfig = {
  primary: {
    accentText: 'text-surface-tint',
    accentBg: 'bg-surface-tint/10',
    accentBorder: 'border-surface-tint/20',
  },
  secondary: {
    accentText: 'text-secondary',
    accentBg: 'bg-secondary/10',
    accentBorder: 'border-secondary/20',
  },
  tertiary: {
    accentText: 'text-tertiary',
    accentBg: 'bg-tertiary/10',
    accentBorder: 'border-tertiary/20',
  },
};

export default function LogsPage() {
  return (
    <main className="pt-32 pb-xl px-margin-mobile md:px-margin-desktop min-h-screen relative flex-grow">
      {/* Scanline Effect */}
      <div className="scanline pointer-events-none"></div>

      {/* Hero Section Header */}
      <div className="mb-lg flex flex-col md:flex-row md:items-end justify-between gap-md border-l-4 border-surface-tint pl-md">
        <div>
          <h1 className="font-display-lg heading-fluid text-on-background uppercase break-words">
            Work_Experience_Log
          </h1>
          <p className="font-mono-code text-mono-code text-outline max-w-2xl mt-sm">
            A structured chronological feed of high-fidelity professional milestones, system impact metrics, and technical stack convergence.
          </p>
        </div>
        <div className="glass-pane px-md py-sm rounded-xl flex items-center gap-sm self-start md:self-auto">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-surface-tint opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-surface-tint"></span>
          </span>
          <span className="font-mono-label text-mono-label text-surface-tint uppercase">
            Available_for_Compute
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mt-lg">
        {/* Left Side: Work Experience Feed */}
        <div className="lg:col-span-8 relative pl-base">
          {/* Vertical Glowing Line */}
          <div className="neural-path-v"></div>

          <div className="relative space-y-xl">
            {timelineData.map((item, index) => {
              const theme = themeConfig[item.theme];
              return (
                <div key={item.id} className="relative pl-8 md:pl-lg group">
                  <div 
                    className="node-pulse" 
                    style={{ animationDelay: `${index * 0.5}s` }}
                  ></div>
                  <div className="glass-pane rounded-xl p-md glow-hover">
                    <div className="flex flex-wrap justify-between items-start gap-sm mb-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-xs sm:gap-sm min-w-0">
                        <span className={`font-mono-code text-mono-code shrink-0 ${theme.accentText}`}>
                          {item.status}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-headline-md text-headline-md text-primary font-bold break-words">
                            {item.role}
                          </h3>
                          <p className="font-mono-label text-mono-label text-on-surface-variant opacity-80">
                            {item.company}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono-label text-mono-label text-outline-variant uppercase">
                        {item.period}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-md mt-md">
                      <div>
                        <h4 className={`font-mono-label text-[11px] ${theme.accentText} uppercase mb-sm tracking-widest border-b ${theme.accentBorder} pb-1`}>
                          Core_Objectives
                        </h4>
                        <ul className="space-y-xs">
                          {item.coreObjectives.map((obj, i) => (
                            <li key={i} className="flex gap-sm items-start font-body-sm text-on-surface-variant">
                              <span className={`${theme.accentText} mt-1 text-[10px]`}>▶</span>
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col gap-md">
                        <div>
                          <h4 className={`font-mono-label text-[11px] ${theme.accentText} uppercase mb-sm tracking-widest border-b ${theme.accentBorder} pb-1`}>
                            Technical_Stack
                          </h4>
                          <div className="flex flex-wrap gap-xs">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`chip-hover cursor-default px-xs py-1 rounded ${theme.accentBg} ${theme.accentText} font-mono-label text-[10px] border ${theme.accentBorder} uppercase`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="bg-surface-container-lowest/80 p-sm rounded border border-outline-variant/20">
                          <h4 className="font-mono-label text-[10px] text-primary uppercase mb-xs opacity-70">
                            System_Impact
                          </h4>
                          <code className="font-mono-code text-mono-code text-on-surface-variant block leading-relaxed whitespace-pre-line">
                            {item.systemImpact}
                          </code>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Track Record & Professional Stats */}
        <div className="lg:col-span-4 space-y-xl">
          {/* Profile Summary Card */}
          <div className="relative rounded-xl overflow-hidden glass-pane group min-h-[320px] flex flex-col justify-between p-md">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 via-transparent to-secondary/5 z-0 pointer-events-none"></div>
            <div className="relative z-10">
              <span className="font-mono-label text-mono-label text-surface-tint uppercase bg-black/40 px-xs py-1 rounded">
                Architect Profile
              </span>
              <h2 className="font-headline-md text-headline-md text-white mt-sm drop-shadow-lg font-bold">
                SYNAPTIC_OVERVIEW
              </h2>
            </div>
            
            <div className="glass-pane p-sm rounded-lg border-white/20 relative z-10 mt-auto">
              <div className="flex justify-between items-center mb-xs">
                <span className="font-mono-label text-mono-label text-on-surface-variant">System Reliability</span>
                <span className="font-mono-code text-mono-code text-primary">99.999%</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-secondary h-full w-[95%]"></div>
              </div>
            </div>
          </div>

          {/* Professional Vitals */}
          <div className="glass-pane rounded-xl p-md">
            <h3 className="font-mono-label text-mono-label text-outline uppercase mb-md">
              Professional_Vitals
            </h3>
            <div className="space-y-sm">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-surface-tint text-sm">terminal</span>
                  <span className="font-body-base text-body-base text-on-surface">Experience Age</span>
                </div>
                <span className="font-mono-code text-mono-code text-surface-tint">8.4 YEARS</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-surface-tint text-sm">hub</span>
                  <span className="font-body-base text-body-base text-on-surface">Project Density</span>
                </div>
                <span className="font-mono-code text-mono-code text-surface-tint">HIGH</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-secondary text-sm">psychology</span>
                  <span className="font-body-base text-body-base text-on-surface">Specialization</span>
                </div>
                <span className="font-mono-code text-mono-code text-secondary text-right">DISTRIBUTED_AI</span>
              </div>
            </div>
          </div>

          {/* Recent Accomplishments / Artifacts */}
          <div className="glass-pane rounded-xl p-md">
            <h3 className="font-mono-label text-mono-label text-outline uppercase mb-md">
              Open_Source_Artifacts
            </h3>
            <div className="grid grid-cols-3 gap-xs">
              <div className="aspect-square bg-surface-container-highest rounded border border-outline-variant/30 relative group overflow-hidden bg-surface-container-low">
                <img 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" 
                  alt="GitHub Contribution Heatmap showing heavy activity" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwE287yf0vxv0e0oN3yy15wpx7e7N1Khls6wknH-eT_oqQMr4hYAs4QSTY6bdDQOwOnF9VKAA0UhNsN5M6JK4u5KR9HqFyCTPpFvg4rDXMJzTp5bwwURrX-3-IWcjXRw-fO5m27uvdGc6RkbhFCXAmmLlombxym457tCIbNeogrAFCVqO13bt9c9NLY4yffhsMboN4Fel9ZgbB4JaUO1URl72ZhxQgeiYFHJBTgZg5P2d7tgcmwTyE"
                />
              </div>
              <div className="aspect-square bg-surface-container-highest rounded border border-outline-variant/30 relative group overflow-hidden bg-surface-container-low">
                <img 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" 
                  alt="Technical architecture diagram of a neural network" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBsmiJEBuirSFbhHQw9h9zs6_R6adKzEcQ39tsSYZn1rtxW7miCQAjD5jXFNU5Z5903qDpKuBvsXiJn_tADpjLLvZOsXcVTNqAUqImXwakTc55EBYdpP3RZ4rjcJf4bADcJHH3XsBEor3V51FCaBCQExBEebc9sKQrI5mFVIDMPkxuvGMUXupqtLIBT3f--oHbEyS9JfOo_tXkzVSnGGhfdCgyi0uG6Z_s6qh4P-4GjZ14wJCbkpp3"
                />
              </div>
              <div className="aspect-square bg-surface-container-highest rounded border border-outline-variant/30 relative group overflow-hidden bg-surface-container-low">
                <img 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" 
                  alt="Abstract code blocks visualized as floating particles" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXYF3EX0xi6zBgA2Ozu8tMFiRruexNJYwWqTQLbB6uKsFO_AiaDsDkROM_BFubmP3Bsc8AIHco7oEj7ctP1gRPzyJJOqk7oZMJ8SiuMRApGZgrimw2JwTNCK-qyX_VgXUjy4A9OS85MqJ12P60zsGkr4b60ERiQ1ZKFDeWH11qG9OXIRHh1Lqg-KQFRKQOfn8NF6PUA8xw-9UcencnyCAiW8eZbYRUCW7ISf153QCrMrOolVezULKQ"
                />
              </div>
            </div>
            <button className="w-full mt-md py-sm border border-outline-variant/30 font-mono-label text-mono-label text-on-surface-variant hover:bg-white/5 hover:border-primary/40 hover:text-primary active:scale-95 transition-all rounded cursor-pointer">
              VIEW_COMPLETE_GITHUB
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
