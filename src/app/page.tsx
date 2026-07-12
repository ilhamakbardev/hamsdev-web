'use client';

import { useState } from 'react';
import Link from 'next/link';
import NeuralCoreCanvas from '@/components/NeuralCoreCanvas';
import { timelineData } from '@/data/timeline';
import { capabilitiesData } from '@/data/capabilities';

export default function HomePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [hoveredCard, setHoveredCard] = useState<'frontend' | 'intelligence' | null>(null);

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

        <div className="relative z-10 text-center max-w-5xl space-y-md">
          <div className="inline-flex items-center gap-sm px-4 py-1 rounded-full border border-primary/20 bg-primary/5 mb-md backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse active-tab-indicator"></span>
            <span className="font-mono-label text-mono-label text-primary tracking-widest uppercase">
              Status: Core_Architecture_Online
            </span>
          </div>

          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary leading-tight drop-shadow-2xl uppercase">
            HELLO, I&apos;M HAMS. <br />
            <span className="bg-gradient-to-r from-primary-container via-secondary to-primary-container bg-clip-text text-transparent font-extrabold">
              FROM_PIXELS_TO_PROBABILITY:
            </span>
          </h1>

          <p className="text-on-surface-variant max-w-2xl mx-auto font-body-base text-body-base opacity-80 leading-relaxed drop-shadow-md">
            Evolving from a seasoned <strong>Frontend Developer</strong> to a specialized <strong>AI Engineer</strong>. 
            I specialize in building high-performance neural interfaces and bridging the gap between complex cognitive models and pixel-perfect execution. 
            My workflow executes at the intersection of logical inference and creative UI engineering.
          </p>

          <div className="pt-lg flex flex-col sm:flex-row gap-md justify-center">
            <a 
              href="#handshake" 
              className="px-md sm:px-xl py-md text-center bg-gradient-to-r from-primary-container to-secondary text-on-primary font-headline-md text-body-base rounded-lg hover:scale-105 transition-transform neural-glow font-bold"
            >
              CONTACT_UPLINK
            </a>
            <a 
              href="/Muhammad_Ilham_Akbar_CV.pdf"
              download="Muhammad_Ilham_Akbar_CV.pdf"
              className="px-md sm:px-xl py-md text-center border border-primary/30 backdrop-blur-md text-primary font-headline-md text-body-base rounded-lg hover:bg-primary/10 transition-colors font-bold cursor-pointer"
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
                  <div className={`relative z-10 w-4 h-4 rounded-full ${themeClasses.dot} neural-glow border-4 border-[#0A0A14] hidden md:block`}></div>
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
                        <span key={tag} className={`px-2 py-0.5 rounded-full ${themeClasses.tagBg} text-[10px] font-mono-label`}>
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
              className="px-lg py-md border border-primary/30 hover:border-primary bg-primary/5 text-primary font-mono-label text-xs font-bold rounded-lg hover:scale-105 transition-all duration-300 flex items-center gap-sm cursor-pointer neural-glow"
            >
              VIEW_FULL_EXECUTION_LOGS
              <span className="material-symbols-outlined text-base">terminal</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Stack / Skills Bento */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto py-xl" id="stack">
        <div className="flex flex-col md:flex-row justify-between items-end gap-md mb-xl">
          <div className="space-y-sm">
            <h2 className="font-mono-label text-mono-label text-secondary tracking-widest uppercase">
              Technical_Capabilities
            </h2>
            <h3 className="font-headline-md text-headline-md text-primary uppercase">
              STACK_ARCHITECTURE
            </h3>
          </div>
          <p className="text-on-surface-variant font-mono-code text-mono-code max-w-md opacity-70">
            A multi-layered ecosystem optimized for high-performance AI integration.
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
                      <div key={skill} className="p-sm glass-pane rounded-lg border-white/5 flex flex-col items-center gap-xs">
                        <span className="font-mono-label text-mono-label text-on-surface text-center whitespace-nowrap">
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
                      <li key={skill} className="flex items-center gap-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                        <span className="whitespace-nowrap">{skill}</span>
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
            <h2 className="font-display-lg text-display-lg-mobile md:text-headline-md text-primary mb-sm uppercase font-bold">
              NEURAL_PORTFOLIO
            </h2>
            <p className="font-mono-code text-mono-code text-on-surface-variant">
              EXECUTING_PROJECT_QUEUE...
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
            {/* Project 1 */}
            <div className="glass-pane rounded-xl overflow-hidden group cursor-pointer border-primary/10 flex flex-col h-full">
              <div className="h-64 relative overflow-hidden bg-surface-container-low">
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  alt="Futuristic glowing dashboard interface with data nodes" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCN_p5kJVFOopy7vVe42vQNp2rFjs0uquzQlKj8qlpKj_8ICfcgB2aEiQrvF7X_ZiqSIAvZhSBBY7FFC3dwEmUiIxhVR3qvqd0AfgNI7612cbTsy-KGySwm0UJMWXLKbtfFXwB3sWa7yLMwMCzbe2H6DzS4M2HK5Cfko65dFciXnVjXtq6G5grWJTjLzj4zVf7CC2yypaFPFRLmFbLcMHSFacyC2Qc5Cj3302_TBjJPIj-bsFY-pCwMD-KzAPnx0oTr-gHRkHM-K5s"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent opacity-80"></div>
              </div>
              <div className="p-md space-y-md flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-headline-md text-on-surface group-hover:text-primary transition-colors font-bold">
                      Deep-UI Generator
                    </h3>
                    <span className="material-symbols-outlined text-primary">north_east</span>
                  </div>
                  <p className="text-on-surface-variant text-body-sm opacity-80 mt-sm">
                    An autonomous UI system that generates pixel-perfect Next.js components from high-level natural language descriptions.
                  </p>
                </div>
                <div className="pt-base border-t border-outline-variant/10 font-mono-code text-[11px] text-on-surface-variant flex flex-wrap gap-md">
                  <span>ARCH: TRANSFORMER-BASED</span>
                  <span>CORE: NEXT.JS + OPENAI</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="glass-pane rounded-xl overflow-hidden group cursor-pointer border-secondary/10 flex flex-col h-full">
              <div className="h-64 relative overflow-hidden bg-surface-container-low">
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  alt="Abstract 3D manifold visualization" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_Z5HOd3oXd-Bq_YIow3xtwOkzmPGWaGvMNYjOHMmDLnDjbaROpiyuFAsAo2mLezx2SORF49E32cdJSxSFEVxEYeg86Oti8A6SuJHBuIvFe3RAWvJioSjshBIao1qZeJOEAAJ7n9jnKm-DwuQJX5YGkwJmgiJptAlX8U6y_1Rl3835UXk-Y-xzOGkCzVnr3h8aMzMwsvFdDSIMDk_dPfICLcs2SrH0q4Kx2CGi_bJmuVCT4BE-VdJmkTDRxj-DtE0OK_RWktcf-hc"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent opacity-80"></div>
              </div>
              <div className="p-md space-y-md flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-headline-md text-on-surface group-hover:text-secondary transition-colors font-bold">
                      Latent Space Explorer
                    </h3>
                    <span className="material-symbols-outlined text-secondary">north_east</span>
                  </div>
                  <p className="text-on-surface-variant text-body-sm opacity-80 mt-sm">
                    Visualizing high-dimensional embedding spaces using WebGL. Real-time semantic clustering for large-scale document datasets.
                  </p>
                </div>
                <div className="pt-base border-t border-outline-variant/10 font-mono-code text-[11px] text-on-surface-variant flex flex-wrap gap-md">
                  <span>ARCH: T-SNE / UMAP</span>
                  <span>CORE: THREE.JS + PINECONE</span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="glass-pane rounded-xl overflow-hidden group cursor-pointer border-white/10 lg:col-span-2 flex flex-col md:flex-row">
              <div className="md:w-1/2 h-64 md:h-auto relative bg-surface-container-low min-h-[250px]">
                <img 
                  className="w-full h-full object-cover" 
                  alt="Matrix rain code effect with glowing text" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRQ3F4vCWm6PFbsVSl1psZjvu8Y4jo04cAm7u3K6X-09SEHAbTJeTBhm_NeC0GJdefnoLevv6rz2Jr__S7vdfYZY8YRF3E1bEeNjIlkzxsgfsgM-dZaxDDGdxcIAIQ4T4jZDeun2QLbhNvwGiKCvwngxhued8qEzqg1M7OdP38MW2xegc3-F1D_SUsryNT77yniPy4zkcz8oQyhh5LwcxfMOZshVHTFK9fi8ZlbtwEg1C2yzbZ_2XjHQ7dQy-jbo1IOk9l7jauHCA"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface-container-lowest hidden md:block"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-transparent to-surface-container-lowest md:hidden"></div>
              </div>
              <div className="md:w-1/2 p-lg space-y-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-xs text-primary font-mono-label text-xs uppercase">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    Flagship_Node
                  </div>
                  <h3 className="font-headline-md text-on-surface font-bold mt-sm">Synapse Context-Manager</h3>
                  <p className="text-on-surface-variant text-body-sm opacity-80 mt-sm">
                    A persistent memory layer for autonomous agents using hybrid vector-relational storage. Designed for multi-session long-term reasoning tasks.
                  </p>
                </div>
                <div className="pt-base border-t border-outline-variant/10 font-mono-code text-[11px] text-on-surface-variant flex flex-wrap gap-md mt-md">
                  <span>ARCH: RAG PIPELINE v2</span>
                  <span>CORE: LANGCHAIN + POSTGRES</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* System Override CTA */}
      <section className="px-margin-mobile md:px-margin-desktop py-xl" id="handshake">
        <div className="max-w-5xl mx-auto glass-pane rounded-xl p-md md:p-xl relative overflow-hidden text-center space-y-lg border-primary/20">
          <div className="relative z-10 space-y-md">
            <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary tracking-tighter uppercase font-bold">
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
                    className="w-full bg-surface-container-low/50 border border-outline-variant/40 rounded-lg px-md py-md font-mono-code text-mono-code text-primary focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all outline-none" 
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
                    className="w-full bg-surface-container-low/50 border border-outline-variant/40 rounded-lg px-md py-md font-mono-code text-mono-code text-primary focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all outline-none" 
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
                  className="w-full bg-surface-container-low/50 border border-outline-variant/40 rounded-lg px-md py-md font-mono-code text-mono-code text-primary focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all outline-none resize-none" 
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
                  className="w-full md:w-auto px-xl py-md bg-primary-container text-on-primary-container font-headline-md text-body-base rounded-lg font-bold neural-glow hover:scale-105 transition-transform flex items-center justify-center gap-sm cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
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
