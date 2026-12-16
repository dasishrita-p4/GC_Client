import { Suspense, lazy } from 'react';
import { Seo } from '../components/Seo';
import { pageSeo } from '../lib/seo';
import { Hero } from '../sections/Hero';

const HomeSections = lazy(() => import('./HomeSections'));

export function HomePage() {
  return (
    <>
      <Seo page={pageSeo.home} />
      <Hero />
      {/* Tall enough to keep the footer off screen, so nothing visible jumps when the sections arrive. */}
      <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
        <HomeSections />
      </Suspense>
    </>
  );
}
