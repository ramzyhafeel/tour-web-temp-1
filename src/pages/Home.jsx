import Arrival from '../components/home/Arrival';
import { Suspense, useEffect } from 'react';
import { showArrival } from '../lib/arrival';
import Hero from '../components/home/Hero';
import { lazyWhenVisible } from '../utils/lazyWhenVisible';
const HomeBelowFold = lazyWhenVisible(
  () => import('../components/home/HomeBelowFold'),
  '.home-sections',
  '-1px',
);
export default function Home() {
  useEffect(() => {
    if (!document.getElementById('root').hasAttribute('data-prerendered')) showArrival();
  }, []);
  return (
    <>
      <Hero />
      <Arrival />
      <Suspense fallback={null}>
        <HomeBelowFold />
      </Suspense>
    </>
  );
}
