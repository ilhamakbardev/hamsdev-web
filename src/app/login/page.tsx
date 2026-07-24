'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Check if already authenticated
    fetch('/api/admin/auth')
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) {
          router.push('/admin');
        } else {
          setChecking(false);
        }
      })
      .catch(() => setChecking(false));
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        router.push('/admin');
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-[#0A0A14] flex items-center justify-center font-mono">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-primary text-xs uppercase tracking-widest animate-pulse">Initializing Security Protocol...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A14] flex items-center justify-center px-4 font-mono select-none relative overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10 animate-pulse delay-700"></div>

      <div className="w-full max-w-2xl bg-surface/40 backdrop-blur-xl border border-outline-variant/30 rounded-lg p-8 shadow-[0_0_50px_rgba(0,219,233,0.05)] relative">
        <div className="absolute -top-px left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        <div className="absolute -bottom-px left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent"></div>

        <div className="text-center mb-8">
          <span className="text-[10px] text-primary bg-primary/10 px-2.5 py-1 rounded-full font-bold tracking-widest uppercase mb-3 inline-block">
            AUTHENTICATION_REQUIRED
          </span>
          <h1 className="text-2xl font-extrabold text-white tracking-tighter bg-gradient-to-r from-primary-container to-secondary bg-clip-text text-transparent">
            NEURAL_OS // ADMIN
          </h1>
          <p className="text-xs text-on-surface-variant/60 mt-1 uppercase">
            Access credentials validation node
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded text-xs flex items-center gap-2 animate-shake">
              <span className="material-symbols-outlined text-sm">gpp_maybe</span>
              <span className="uppercase">{error}</span>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">
              SECURE_EMAIL_IDENTIFIER
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. user@domain.com"
              className="w-full bg-[#111122]/50 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-4 py-3 text-sm text-white placeholder-on-surface-variant/30 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">
              ACCESS_KEYCODE
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-[#111122]/50 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-4 py-3 text-sm text-white placeholder-on-surface-variant/30 outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-container text-on-primary-container py-3.5 rounded font-bold hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 cursor-pointer text-sm shadow-[0_0_15px_rgba(0,219,233,0.2)] text-center block uppercase tracking-wider disabled:opacity-50"
          >
            {loading ? 'VALIDATING...' : 'ESTABLISH_CONNECTION'}
          </button>
        </form>
      </div>
    </div>
  );
}
