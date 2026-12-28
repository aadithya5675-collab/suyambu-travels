import React, { useState, useEffect, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useMediaQuery } from './utils/useMediaQuery';
import { AdaptivePerformanceProvider } from './adaptive/AdaptivePerformanceProvider';
import { useAdaptivePerformance } from './adaptive/useAdaptivePerformance';

// Desktop Sections
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { TrustIntro } from './sections/TrustIntro';
import { SignatureFleet } from './sections/SignatureFleet';
import { BookingProcess } from './sections/BookingProcess';
import { TravelCTA } from './sections/TravelCTA';
import { Footer } from './sections/Footer';

// Mobile-Optimized Presentation Sections (<= 768px)
import { MobileFleetSwipe } from './sections/mobile/MobileFleetSwipe';
import { MobileBookingProcess } from './sections/mobile/MobileBookingProcess';
import { MobileTravelCTA } from './sections/mobile/MobileTravelCTA';
import { MobileActionBar } from './sections/mobile/MobileActionBar';
import { MobileFooter } from './sections/mobile/MobileFooter';

// Shared Components
const BookingPanel = lazy(() => import('./components/BookingPanel').then(m => ({ default: m.BookingPanel })));

import { vehicles } from './data/vehicles';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

function AppContent() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const { features } = useAdaptivePerformance();
  const [bookingPanelOpen, setBookingPanelOpen] = useState(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);

  useEffect(() => {
    let lenis;
    let updateLenis;
    
    if (features.smoothScroll && !isMobile) {
      lenis = new Lenis({
        lerp: 0.08,
        wheelMultiplier: 0.9,
        touchMultiplier: 2,
        infinite: false,
      });

      updateLenis = (time) => {
        lenis.raf(time * 1000);
      };

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(updateLenis);
    }

    return () => {
      if (lenis) {
        if (updateLenis) gsap.ticker.remove(updateLenis);
        lenis.destroy();
      }
    };
  }, [features.smoothScroll, isMobile]);

  const handleOpenBooking = (vehicleId = null) => {
    if (vehicleId && typeof vehicleId === 'object' && vehicleId.id) {
      setSelectedVehicleId(vehicleId.id);
    } else {
      setSelectedVehicleId(vehicleId);
    }
    setBookingPanelOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingPanelOpen(false);
  };

  return (
    <>
      <Navbar onBook={handleOpenBooking} />
      
      <main>
        <Hero vehicles={vehicles} onBook={handleOpenBooking} />
        {isMobile ? (
          /* Mobile-Optimized View (<= 768px): Speed, Decision, Conversion */
          <>
            <MobileFleetSwipe vehicles={vehicles} onBook={handleOpenBooking} />
            <TrustIntro enableAnimation={false} />
            <MobileBookingProcess />
            <MobileTravelCTA />
          </>
        ) : (
          /* Desktop & Laptop View (>= 769px): Full Cinematic Spatial Storytelling Architecture */
          <>
            <TrustIntro enableAnimation={Boolean(features.cinematicGSAP)} />
            <SignatureFleet 
              vehicles={vehicles} 
              onBook={handleOpenBooking} 
              enableSpatial={features.cinematicGSAP === true} 
              preloadImages={features.preloadFleetImages}
            />
            <BookingProcess enableGSAP={Boolean(features.cinematicGSAP)} />
            <TravelCTA enableGSAP={Boolean(features.cinematicGSAP)} />
          </>
        )}
      </main>

      {isMobile ? <MobileFooter /> : <Footer enableGSAP={Boolean(features.cinematicGSAP)} />}
      
      {isMobile && <MobileActionBar />}

      <Suspense fallback={null}>
        <BookingPanel 
          isOpen={bookingPanelOpen} 
          onClose={handleCloseBooking} 
          vehicles={vehicles} 
          initialVehicleId={selectedVehicleId} 
        />
      </Suspense>

    </>
  );
}

function App() {
  return (
    <AdaptivePerformanceProvider>
      <AppContent />
    </AdaptivePerformanceProvider>
  );
}

export default App;
