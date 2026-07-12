'use client';

import { useState } from 'react';
import NeuralParticlesCanvas from '@/components/NeuralParticlesCanvas';

export default function ReportsPage() {
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState<'idle' | 'subscribing' | 'success'>('idle');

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
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg font-extrabold tracking-tighter uppercase text-on-background">
          RESEARCH<span className="text-surface-tint">&amp;</span>INSIGHTS
        </h1>
      </header>

      {/* Featured Report (Major Article) */}
      <article className="mb-xl group relative overflow-hidden rounded-xl glass-pane min-h-[500px] flex flex-col justify-end p-lg z-10">
        <div className="absolute inset-0 z-0 overflow-hidden bg-surface-container-lowest/80">
          <img 
            className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 opacity-40" 
            alt="A macro shot of hyper-detailed glowing glass fiber optic cables" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2mW5thV3YlZXAMwda5dNpIip4EWyXqfqnbcXIk2GRxAviTm2iBy8i-e_8hXiDrQqXZFDit5zWqoPELJOqSPq05yeIyIr8522IEgtOgib3q2V5tWjXeXlxf2_8v_mssqGfvdtaojAnYyS_Aw1NJ6JejejFrjF_iBQtq5mBqQOcxhfZMWePiLcSEY_MS4jw64PHahDGMqtS-zmOqFEWOTd0gzD8z5HVCxsWVsKsTpUTXaGAzVNecfID"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-3xl space-y-md">
          <div className="flex flex-wrap items-center gap-md font-mono-label text-[12px] text-surface-tint uppercase tracking-widest">
            <span className="px-sm py-1 bg-surface-tint/10 border border-surface-tint/30 rounded-full">
              LLM Research
            </span>
            <span className="text-outline">OCT 24, 2024</span>
            <span className="text-outline">12 MIN READ</span>
          </div>
          <h2 className="font-display-lg text-display-lg-mobile md:text-4xl text-white glow-cyan leading-tight font-bold">
            Emergent Reasoning in Latent Transformer v4: A Multi-Modal Breakthrough
          </h2>
          <p className="text-body-base text-on-surface-variant line-clamp-3">
            Exploring the architectural shift from monolithic dense layers to Sparse-MoE configurations and how it enables 99.8% stability in trillion-parameter inference cycles. This report breaks down the neural interconnects of our latest engine.
          </p>
          <div className="flex items-center gap-lg pt-base">
            <button className="px-lg py-md bg-white/5 hover:bg-white/10 border border-white/20 rounded font-mono-label text-[12px] uppercase tracking-widest transition-all group-hover:border-surface-tint cursor-pointer font-bold">
              READ FULL REPORT
            </button>
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border-2 border-surface bg-surface-tint flex items-center justify-center text-[10px] text-on-primary font-bold">JD</div>
              <div className="w-8 h-8 rounded-full border-2 border-surface bg-secondary flex items-center justify-center text-[10px] text-on-secondary font-bold">AL</div>
            </div>
          </div>
        </div>
      </article>

      {/* Secondary Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter mb-xl relative z-10">
        {/* Article 1: Vision Engine */}
        <article className="glass-pane rounded-xl overflow-hidden flex flex-col h-full group">
          <div className="h-56 relative overflow-hidden bg-surface-container-low">
            <img 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8S12lduHPHQWGzbMdB1gFCex4iHQKInS-t2CwF_v0Y-oeKRplgzxbd24p08nlcTFeEfUxoF03bGc5JJixECBkmkot-jHzSqqjSbRhtc6oNAWH-_GA-a7sCG1dAfGZVFurrzDRE8ZzQHjQsgst6K_aPAKdbzlk8NN5_QneZdy0QIrg1W09iM_oz-STWDgQYX0ajBRbLYJK9YWGJvoinETKZCsxwdtFSpq1z4KE3c1WNn_OlTCsTznv"
              alt="Neural-Vision rendering"
            />
            <div className="absolute top-4 left-4">
              <span className="px-sm py-1 bg-secondary/20 backdrop-blur-md border border-secondary/30 text-secondary font-mono-label text-[10px] rounded uppercase">
                UI Architecture
              </span>
            </div>
          </div>
          <div className="p-md flex-1 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-sm font-mono-code text-[10px] text-outline">
                <span>OCT 22, 2024</span>
                <span>8 MIN READ</span>
              </div>
              <h3 className="font-headline-md text-white mb-sm group-hover:text-surface-tint transition-colors font-bold">
                Spatial Reasoning in Neural-Vision Units
              </h3>
              <p className="text-body-sm text-on-surface-variant line-clamp-3 mb-md opacity-85">
                How the 14ms latency threshold was achieved through hardware-level spectral audio and visual fusion kernels.
              </p>
            </div>
            <a className="inline-flex items-center gap-xs font-mono-label text-[11px] text-surface-tint uppercase tracking-widest hover:gap-sm transition-all" href="#">
              CONTINUE READING <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </div>
        </article>

        {/* Article 2: Vector Flow */}
        <article className="glass-pane rounded-xl p-md flex flex-col h-full group justify-between">
          <div>
            <div className="mb-md flex justify-between items-start">
              <div className="p-base rounded-lg bg-surface-tint/10 border border-surface-tint/20">
                <span className="material-symbols-outlined text-surface-tint">query_stats</span>
              </div>
              <span className="px-sm py-1 bg-surface-container-highest border border-outline-variant/30 text-outline font-mono-label text-[10px] rounded uppercase">
                Data Engineering
              </span>
            </div>
            <div>
              <div className="flex gap-md font-mono-code text-[10px] text-outline mb-sm">
                <span>OCT 20, 2024</span>
                <span>15 MIN READ</span>
              </div>
              <h3 className="font-headline-md text-white mb-sm group-hover:text-surface-tint transition-colors font-bold">
                Mapping Multidimensional Latent Spaces
              </h3>
              <p className="text-body-sm text-on-surface-variant mb-md opacity-85">
                A deep dive into Semantic Vector-Flow and the OSI-CORE training methodology for 540B parameter models.
              </p>
            </div>
          </div>
          <div className="pt-md border-t border-outline-variant/20 flex items-center justify-between mt-md">
            <div className="flex items-center gap-sm">
              <div className="w-6 h-6 rounded-full bg-outline/20"></div>
              <span className="text-[11px] font-mono-code text-outline">AUTHOR: SVF-CORE</span>
            </div>
            <button className="p-2 rounded-full border border-outline-variant/30 hover:bg-surface-tint/10 transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-outline text-[20px]">bookmark</span>
            </button>
          </div>
        </article>

        {/* Article 3: Logic Engine */}
        <article className="glass-pane rounded-xl p-md flex flex-col h-full group justify-between">
          <div>
            <div className="mb-md flex justify-between items-start">
              <div className="p-base rounded-lg bg-secondary/10 border border-secondary/20">
                <span className="material-symbols-outlined text-secondary">psychology</span>
              </div>
              <span className="px-sm py-1 bg-surface-container-highest border border-outline-variant/30 text-outline font-mono-label text-[10px] rounded uppercase">
                Logic Systems
              </span>
            </div>
            <div>
              <div className="flex gap-md font-mono-code text-[10px] text-outline mb-sm">
                <span>OCT 18, 2024</span>
                <span>10 MIN READ</span>
              </div>
              <h3 className="font-headline-md text-white mb-sm group-hover:text-secondary transition-colors font-bold">
                Recursive Logic v2: Zero-Shot Reasoning
              </h3>
              <p className="text-body-sm text-on-surface-variant mb-md opacity-85">
                Analyzing the self-reflection cycles that allow HYDRA-Z to perform complex deductive tasks without fine-tuning.
              </p>
            </div>
          </div>
          <div className="pt-md border-t border-outline-variant/20 flex items-center justify-between mt-md">
            <div className="flex items-center gap-sm">
              <div className="w-6 h-6 rounded-full bg-outline/20"></div>
              <span className="text-[11px] font-mono-code text-outline">AUTHOR: LOGIC_LAB</span>
            </div>
            <button className="p-2 rounded-full border border-outline-variant/30 hover:bg-secondary/10 transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-outline text-[20px]">bookmark</span>
            </button>
          </div>
        </article>
      </div>

      {/* Newsletter / Subscribe Strip */}
      <section className="glass-pane rounded-xl p-lg flex flex-col md:flex-row items-center justify-between gap-lg mb-xl neural-gradient-border relative z-10">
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
            className="w-full md:w-80 bg-surface-container-lowest border border-outline-variant/30 text-mono-code text-sm rounded px-md py-md focus:ring-surface-tint focus:border-surface-tint outline-none text-primary" 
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
            className="w-full sm:w-auto px-md sm:px-lg py-md bg-surface-tint text-on-primary font-bold text-mono-label uppercase tracking-widest rounded hover:shadow-[0_0_20px_rgba(0,219,233,0.4)] transition-all cursor-pointer disabled:opacity-50"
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
