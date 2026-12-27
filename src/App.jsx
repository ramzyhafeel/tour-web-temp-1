import Motion from './components/Motion';
import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Seo from './components/seo/Seo';
import { lazyWhenVisible } from './utils/lazyWhenVisible';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/layout/Navbar';
import { Snowfall } from './components/ChristmasDecor';

import Home from './pages/Home';

const Footer = lazyWhenVisible(() => import('./components/layout/Footer'), 'footer');

const Packages = lazy(() => import('./pages/Packages'));
const PackageDetails = lazy(() => import('./pages/PackageDetails'));
const TravelMap = lazy(() => import('./pages/TravelMap'));
const Destinations = lazy(() => import('./pages/Destinations'));
const DestinationDetails = lazy(() => import('./pages/DestinationDetails'));
const Services = lazy(() => import('./pages/Services'));
const Transportation = lazy(() => import('./pages/Transportation'));
const Hotels = lazy(() => import('./pages/Hotels'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Reviews = lazy(() => import('./pages/Reviews'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const CustomizeTour = lazy(() => import('./pages/CustomizeTour'));
const Blog = lazy(() => import('./pages/Blog'));
const Policy = lazy(() => import('./pages/Policy'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-paper">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-pine border-t-transparent" />
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTop />
      <Motion />
      <Seo path={pathname} />
      <Snowfall />

      <div className="min-h-screen">
        <Navbar />

        <main id="main" tabIndex={-1} className="min-h-[60vh]">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/packages" element={<Packages />} />
              <Route path="/packages/:slug" element={<PackageDetails />} />
              <Route path="/map" element={<TravelMap />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destinations/:slug" element={<DestinationDetails />} />
              <Route path="/services" element={<Services />} />
              <Route path="/transportation" element={<Transportation />} />
              <Route path="/hotels" element={<Hotels />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/customize-tour" element={<CustomizeTour />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<Blog />} />
              <Route path="/privacy-policy" element={<Policy isPrivacy />} />
              <Route path="/terms-and-conditions" element={<Policy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
}
