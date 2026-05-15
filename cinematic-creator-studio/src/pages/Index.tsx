import { HeroScene } from '@/components/wedding/HeroScene';
import { SaveTheDateScene } from '@/components/wedding/SaveTheDateScene';
import { InviteScene } from '@/components/wedding/InviteScene';
import { PortraitScene } from '@/components/wedding/PortraitScene';
import { CountdownScene } from '@/components/wedding/CountdownScene';
import { RouteScene } from '@/components/wedding/RouteScene';
import { ArrivalScene } from '@/components/wedding/ArrivalScene';
import { useEffect } from 'react';

const Index = () => {
  useEffect(() => {
    document.title = 'Aarav weds Meera · A Sacred Union · 18 December 2026';
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'description');
      document.head.appendChild(m);
      return m;
    })();
    meta.setAttribute('content', 'Cinematic South Indian temple wedding invitation of Aarav & Meera. Join us at Sri Meenakshi Amman Temple, Madurai on 18 December 2026.');
  }, []);

  return (
    <main className="bg-[hsl(var(--maroon-deep))]">
      <h1 className="sr-only">Aarav weds Meera — Wedding Invitation, December 18 2026, Madurai</h1>
      <HeroScene />
      <SaveTheDateScene />
      <InviteScene />
      <PortraitScene />
      <CountdownScene />
      <RouteScene />
      <ArrivalScene />
    </main>
  );
};

export default Index;
