'use client';

import { useEffect, useState } from 'react';

export default function NeuralCoreCanvas() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    import('@/components/web-components/neural-core')
      .then(() => setMounted(true))
      .catch((err) => console.error('Failed to load neural-core web component:', err));
  }, []);

  if (!mounted) {
    return <div className="absolute inset-0 w-full h-full bg-transparent -z-10" />;
  }

  return <neural-core className="absolute inset-0 w-full h-full bg-transparent -z-10 pointer-events-none" style={{ display: 'block' }} />;
}
