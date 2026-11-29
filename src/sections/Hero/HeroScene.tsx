'use client';

import dynamic from 'next/dynamic';

// A cena usa WebGL, que só existe no navegador. O ssr:false também tira o Three.js do pacote principal.
const HeroCanvas = dynamic(() => import('./HeroCanvas'), { ssr: false });

export default function HeroScene() {
  return <HeroCanvas />;
}
