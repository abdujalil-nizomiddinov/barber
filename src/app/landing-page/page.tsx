import LandingHero from './components/LandingHero';
import ServicesSection from './components/ServicesSection';
import BarbersSection from './components/BarbersSection';
import TestimonialsSection from './components/TestimonialsSection';
import LandingFooter from './components/LandingFooter';
import StickyBookingBar from './components/StickyBookingBar';
import WorkGallery from './components/WorkGallery';
import MapSection from './components/MapSection';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-dark-bg overflow-x-hidden">
      <LandingHero />
      <ServicesSection />
      <BarbersSection />
      <TestimonialsSection />
      <LandingFooter />
      <StickyBookingBar />
      <WorkGallery />
      <MapSection />
    </main>
  );
}