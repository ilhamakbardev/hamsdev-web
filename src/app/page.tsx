'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NeuralCoreCanvas from '@/components/NeuralCoreCanvas';
import { timelineData as seedTimelineData, type TimelineItem } from '@/data/timeline';
import { capabilitiesData as seedCapabilitiesData, type CapabilityItem } from '@/data/capabilities';
import { portfolioData as seedPortfolioData, type PortfolioProject } from '@/data/portfolio';

export default function HomePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [hoveredCard, setHoveredCard] = useState<'frontend' | 'intelligence' | null>(null);
  const [timelineData, setTimelineData] = useState<TimelineItem[]>(seedTimelineData);
  const [capabilitiesData, setCapabilitiesData] = useState<CapabilityItem[]>(seedCapabilitiesData);
  const [portfolioData, setPortfolioData] = useState<PortfolioProject[]>(seedPortfolioData);

  useEffect(() => {
    fetch('/api/data/timeline').then((r) => r.json()).then(setTimelineData).catch(() => {});
    fetch('/api/data/capabilities').then((r) => r.json()).then(setCapabilitiesData).catch(() => {});
    fetch('/api/data/portfolio').then((r) => r.json()).then(setPortfolioData).catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      });
      if (response.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        console.error('Failed to send message:', await response.text());
        setStatus('idle');
        alert('Transmission failed. Please check network/settings and try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('idle');
      alert('Transmission failed. Please check network/settings and try again.');
    }
  };

  return (
    <main className="pt-20 flex-grow">
      {/* Hero: Core Architecture (About Me) */}
      <section className="relative flex flex-col items-center justify-center px-margin-mobile md:px-margin-desktop overflow-hidden py-xl min-h-[80vh]">
        {/* ThreeJS Web Component Animation */}
        <NeuralCoreCanvas />

        {/* Legibility scrim: dims the neural core directly behind the hero copy
            while leaving the outer glow of the sphere visible. */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 75% 50% at 50% 50%, rgba(10,10,20,0.88) 0%, rgba(10,10,20,0.7) 40%, rgba(10,10,20,0) 78%)',
          }}
        />

        <div className="relative z-10 text-center max-w-5xl space-y-md">
          <h1 className="font-display-lg text-[clamp(1rem,4.4vw,3rem)] font-extrabold tracking-[-0.02em] text-primary leading-tight drop-shadow-2xl uppercase break-words">
            HELLO, I&apos;M HAMS. <br />
            <span className="bg-gradient-to-r from-[#00dbe9] via-[#fe00fe] to-[#00dbe9] bg-clip-text text-transparent font-extrabold">
              FROM_PIXELS_TO_PROBABILITY:
            </span>
          </h1>

          <p className="text-on-surface max-w-2xl mx-auto font-body-base text-body-base leading-relaxed [text-shadow:0_2px_10px_rgba(10,10,20,0.95)]">
            I started as a <strong className="text-primary">Frontend Developer</strong> and grew into an <strong className="text-primary">AI Engineer</strong>.
            I build high-performance neural interfaces, bridging complex cognitive models and pixel-perfect UI.
            My work lives at the intersection of logical inference and creative frontend engineering.
          </p>

          <div className="pt-lg flex flex-col sm:flex-row gap-md justify-center items-center w-full max-w-[22rem] sm:max-w-[42rem] mx-auto">
            <a
              href="#handshake"
              className="flex items-center justify-center w-full max-w-[320px] px-6 py-3 bg-gradient-to-r from-[#00dbe9] to-[#fe00fe] text-white font-bold rounded-lg hover:scale-105 active:scale-95 transition-transform shadow-[0_0_20px_rgba(0,219,233,0.3)]"
            >
              CONTACT_UPLINK
            </a>
            <a
              href="/Muhammad_Ilham_Akbar_CV.pdf"
              download="Muhammad_Ilham_Akbar_CV.pdf"
              className="flex items-center justify-center w-full max-w-[320px] px-6 py-3 border border-[#00dbe9]/30 backdrop-blur-md text-[#00dbe9] font-bold rounded-lg hover:bg-[#00dbe9]/10 hover:scale-105 active:scale-95 transition-all"
            >
              DOWNLOAD_CV.bin
            </a>
          </div>
        </div>
      </section>

      {/* Execution Timeline Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-6xl mx-auto py-xl" id="timeline">
        <div className="mb-xl text-center">
          <h2 className="font-mono-label text-mono-label text-secondary tracking-widest uppercase mb-xs">
            Life_Cycle_Logs
          </h2>
          <h3 className="font-display-lg text-headline-md md:text-display-lg-mobile text-primary uppercase">
            EXECUTION_TIMELINE
          </h3>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-container via-secondary to-transparent -translate-x-1/2 hidden md:block"></div>

          <div className="space-y-lg relative">
            {timelineData.map((item, index) => {
              const isEven = index % 2 === 0;
              
              // Map class themes dynamically
              const themeClasses = {
                primary: {
                  text: 'text-primary',
                  dot: 'bg-primary-container',
                  border: 'border-primary/20 group-hover:border-primary/50',
                  tagBg: 'bg-primary/10 text-primary'
                },
                secondary: {
                  text: 'text-secondary',
                  dot: 'bg-secondary',
                  border: 'border-secondary/20 group-hover:border-secondary/50',
                  tagBg: 'bg-secondary/10 text-secondary'
                },
                tertiary: {
                  text: 'text-tertiary',
                  dot: 'bg-tertiary',
                  border: 'border-tertiary/20 group-hover:border-tertiary/50',
                  tagBg: 'bg-tertiary/10 text-tertiary'
                }
              }[item.theme];

              return (
                <div key={item.id} className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-md md:gap-xl group`}>
                  <div className={`md:w-1/2 ${isEven ? 'text-right' : 'text-left'} hidden md:block`}>
                    <h4 className={`font-headline-md ${themeClasses.text} font-bold`}>{item.role}</h4>
                    <p className="text-on-surface-variant font-mono-code text-mono-code text-xs uppercase opacity-90">{item.company}</p>
                    <p className="text-outline font-mono-code text-mono-code text-xs">{item.period}</p>
                  </div>
                  <div className={`relative z-10 w-4 h-4 rounded-full ${themeClasses.dot} neural-glow border-4 border-[#0A0A14] hidden md:block transition-transform duration-300 group-hover:scale-125`}></div>
                  <div className={`w-full md:w-1/2 glass-pane p-md rounded-xl ${themeClasses.border} transition-all`}>
                    <div className="md:hidden mb-sm">
                      <h4 className={`font-headline-md ${themeClasses.text} font-bold`}>{item.role}</h4>
                      <p className="text-on-surface-variant font-mono-code text-mono-code text-xs uppercase opacity-90">{item.company}</p>
                      <p className="text-outline font-mono-code text-mono-code text-xs">{item.period}</p>
                    </div>
                    <p className="text-on-surface-variant font-body-sm mb-md opacity-80">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-xs">
                      {item.tags.map((tag) => (
                        <span key={tag} className={`chip-hover cursor-default px-2 py-0.5 rounded-full ${themeClasses.tagBg} text-[10px] font-mono-label`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-xl flex justify-center relative z-10">
            <Link
              href="/logs"
              className="group/btn px-lg py-md border border-primary/30 hover:border-primary bg-primary/5 text-primary font-mono-label text-xs font-bold rounded-lg hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-sm cursor-pointer neural-glow"
            >
              VIEW_FULL_EXECUTION_LOGS
              <span className="material-symbols-outlined text-base transition-transform duration-300 group-hover/btn:translate-x-1">terminal</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Stack / Skills Bento */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto py-xl" id="stack">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md mb-xl">
          <div className="space-y-sm">
            <h2 className="font-mono-label text-mono-label text-secondary tracking-widest uppercase">
              Technical_Capabilities
            </h2>
            <h3 className="font-headline-md text-headline-md text-primary uppercase">
              STACK_ARCHITECTURE
            </h3>
          </div>
          <p className="text-on-surface-variant font-mono-code text-mono-code max-w-[28rem] opacity-70 hidden lg:block">
            A multi-layered stack built for high-performance AI integration.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-gutter">
          {capabilitiesData.map((item) => {
            const isFrontend = item.id === 'frontend';
            const isHovered = hoveredCard === item.id;
            const isAnyHovered = hoveredCard !== null;
            
            const flexClass = isAnyHovered
              ? (isHovered ? 'md:flex-[2]' : 'md:flex-[1]')
              : (isFrontend ? 'md:flex-[2]' : 'md:flex-[1]');
              
            const themeClasses = isFrontend
              ? {
                  icon: 'text-primary-container',
                  tagBorder: 'border-primary/20',
                  color: 'text-primary'
                }
              : {
                  icon: 'text-secondary',
                  tagBorder: 'border-secondary/20',
                  color: 'text-secondary'
                };

            return (
              <div 
                key={item.id}
                onMouseEnter={() => setHoveredCard(item.id as 'frontend' | 'intelligence')}
                onMouseLeave={() => setHoveredCard(null)}
                className={`glass-pane rounded-xl p-md flex flex-col gap-md relative overflow-hidden transition-all duration-500 ease-in-out ${flexClass} ${
                  !isFrontend ? 'border-secondary/10 hover:border-secondary/30' : ''
                } group`}
              >
                {isFrontend && (
                  <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl group-hover:bg-primary-container/10 transition-colors pointer-events-none"></div>
                )}
                
                <div className="flex items-start justify-between">
                  <span className={`material-symbols-outlined ${themeClasses.icon} text-4xl`}>
                    {item.icon}
                  </span>
                  <span className={`px-2 py-1 glass-pane ${themeClasses.tagBorder} rounded font-mono-label text-mono-label ${themeClasses.color}`}>
                    {item.label}
                  </span>
                </div>
                
                <h4 className="font-headline-md text-headline-md font-bold mt-md uppercase tracking-wider">
                  {item.title}
                </h4>

                {isFrontend ? (
                  <div className={`grid gap-sm mt-auto pt-md transition-all duration-500 ${
                    hoveredCard === 'intelligence' ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'
                  }`}>
                    {item.skills.map((skill) => (
                      <div key={skill} className="chip-hover cursor-default p-sm glass-pane rounded-lg border-white/5 flex flex-col items-center gap-xs">
                        <span className="font-mono-label text-[10px] sm:text-mono-label text-on-surface text-center break-words">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className={`grid gap-sm font-mono-code text-mono-code text-on-surface-variant mt-auto pt-md transition-all duration-500 ${
                    hoveredCard === 'intelligence' ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1'
                  }`}>
                    {item.skills.map((skill) => (
                      <li key={skill} className="group/skill flex items-center gap-sm transition-transform duration-200 hover:translate-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0 transition-transform duration-200 group-hover/skill:scale-150"></span>
                        <span className="break-words group-hover/skill:text-secondary transition-colors duration-200">{skill}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Neural Portfolio */}
      <section className="bg-surface-container-lowest/30 relative py-xl" id="portfolio">
        <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
          <div className="mb-xl text-center md:text-left">
            <h2 className="font-display-lg text-display-lg-mobile md:text-headline-md text-primary mb-sm uppercase font-bold break-words">
              NEURAL_PORTFOLIO
            </h2>
            <p className="font-mono-code text-mono-code text-on-surface-variant">
              EXECUTING_PROJECT_QUEUE...
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
            {portfolioData.map((project) => {
              const isFlagship = project.flagship;
              const accentColor = project.theme === 'primary' ? 'text-primary' : 'text-secondary';
              const hoverColor = project.theme === 'primary' ? 'group-hover:text-primary' : 'group-hover:text-secondary';
              const borderClass = project.theme === 'primary' ? 'border-primary/10' : 'border-secondary/10';

              if (isFlagship) {
                return (
                  <Link 
                    key={project.id}
                    href={`/portfolio/${project.id}`}
                    className={`glass-pane rounded-xl overflow-hidden group cursor-pointer ${borderClass} lg:col-span-2 flex flex-col md:flex-row`}
                  >
                    <div className="md:w-1/2 h-64 md:h-auto relative overflow-hidden bg-surface-container-low min-h-[250px]">
                      <img 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        alt={project.title}
                        src={project.image}
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface-container-lowest hidden md:block"></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-surface-container-lowest md:hidden"></div>
                    </div>
                    <div className="md:w-1/2 p-md md:p-lg space-y-md flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-xs text-primary font-mono-label text-xs uppercase">
                          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                          Flagship_Node
                        </div>
                        <h3 className="font-headline-md text-on-surface font-bold mt-sm group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-on-surface-variant text-body-sm opacity-80 mt-sm">
                          {project.description}
                        </p>
                      </div>
                      <div className="pt-base border-t border-outline-variant/10 font-mono-code text-[11px] text-on-surface-variant flex flex-wrap gap-md mt-md">
                        <span>{project.arch}</span>
                        <span>{project.core}</span>
                      </div>
                    </div>
                  </Link>
                );
              }

              return (
                <Link 
                  key={project.id}
                  href={`/portfolio/${project.id}`}
                  className={`glass-pane rounded-xl overflow-hidden group cursor-pointer ${borderClass} flex flex-col h-full`}
                >
                  <div className="h-64 relative overflow-hidden bg-surface-container-low">
                    <img 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      alt={project.title}
                      src={project.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent opacity-80"></div>
                  </div>
                  <div className="p-md space-y-md flex flex-col flex-grow justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className={`font-headline-md text-on-surface ${hoverColor} transition-colors font-bold`}>
                          {project.title}
                        </h3>
                        <span className={`material-symbols-outlined ${accentColor} transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1`}>north_east</span>
                      </div>
                      <p className="text-on-surface-variant text-body-sm opacity-80 mt-sm">
                        {project.description}
                      </p>
                    </div>
                    <div className="pt-base border-t border-outline-variant/10 font-mono-code text-[11px] text-on-surface-variant flex flex-wrap gap-md">
                      <span>{project.arch}</span>
                      <span>{project.core}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* System Override CTA */}
      <section className="px-margin-mobile md:px-margin-desktop py-xl" id="handshake">
        <div className="max-w-5xl mx-auto glass-pane rounded-xl p-md md:p-xl relative overflow-hidden text-center space-y-lg border-primary/20">
          <div className="relative z-10 space-y-md">
            <h2 className="font-display-lg heading-fluid text-primary uppercase break-words">
              INITIATE_HANDSHAKE
            </h2>
            <p className="text-on-surface-variant font-body-base text-body-base max-w-2xl mx-auto opacity-80">
              Ready to integrate neural capabilities into your next digital construct? Initiate the connection protocol below to begin our collaboration.
            </p>

            <form onSubmit={handleSubmit} className="space-y-md pt-md max-w-2xl mx-auto text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="relative group">
                  <label htmlFor="name" className="block font-mono-label text-xs text-on-surface-variant/70 uppercase mb-xs ml-1">
                    CLIENT_NAME
                  </label>
                  <input 
                    id="name"
                    className="w-full bg-surface-container-low/50 border border-outline-variant/40 rounded-lg px-md py-md font-mono-code text-mono-code text-primary hover:border-primary/40 focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all outline-none" 
                    placeholder="ENTER_YOUR_NAME" 
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={status === 'sending' || status === 'success'}
                  />
                </div>
                <div className="relative group">
                  <label htmlFor="email" className="block font-mono-label text-xs text-on-surface-variant/70 uppercase mb-xs ml-1">
                    UPLINK_EMAIL
                  </label>
                  <input 
                    id="email"
                    className="w-full bg-surface-container-low/50 border border-outline-variant/40 rounded-lg px-md py-md font-mono-code text-mono-code text-primary hover:border-primary/40 focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all outline-none" 
                    placeholder="ENTER_EMAIL_FOR_UPLINK" 
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === 'sending' || status === 'success'}
                  />
                </div>
              </div>
              
              <div className="relative group">
                <label htmlFor="message" className="block font-mono-label text-xs text-on-surface-variant/70 uppercase mb-xs ml-1">
                  COLLABORATION_MESSAGE
                </label>
                <textarea 
                  id="message"
                  rows={4}
                  className="w-full bg-surface-container-low/50 border border-outline-variant/40 rounded-lg px-md py-md font-mono-code text-mono-code text-primary hover:border-primary/40 focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all outline-none resize-none" 
                  placeholder="TRANSMIT_COLLABORATION_DETAILS_AND_PROJECT_SCOPE..." 
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={status === 'sending' || status === 'success'}
                />
              </div>

              <div className="flex justify-center pt-sm">
                <button
                  type="submit"
                  disabled={status === 'sending' || status === 'success'}
                  className="w-full md:w-auto px-xl py-md bg-primary-container text-on-primary-container font-headline-md text-body-base rounded-lg font-bold neural-glow hover:scale-105 active:scale-95 transition-transform flex items-center justify-center gap-sm cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                >
                  {status === 'idle' && (
                    <>
                      INITIALIZE_HANDSHAKE
                      <span className="material-symbols-outlined">bolt</span>
                    </>
                  )}
                  {status === 'sending' && 'UPLINKING...'}
                  {status === 'success' && 'HANDSHAKE_ESTABLISHED ✓'}
                </button>
              </div>
            </form>
            {status === 'success' && (
              <p className="text-primary-container font-mono-code text-sm animate-pulse mt-md text-center">
                Uplink established. Collaboration message sent to email buffer.
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
