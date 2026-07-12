'use client';

import { useEffect, useState } from 'react';

export default function NeuralParticlesCanvas() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    import('@/components/web-components/neural-particles')
      .then(() => setMounted(true))
      .catch((err) => console.error('Failed to load neural-particles web component:', err));
  }, []);

  if (!mounted) {
    return <div className="fixed inset-0 w-full h-full bg-transparent -z-10" />;
  }

  return <neural-particles className="fixed inset-0 w-full h-full bg-transparent opacity-20 -z-10 pointer-events-none" style={{ display: 'block' }} />;
}
