/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { BookingModal } from './components/BookingModal';
import { FaqSection } from './components/FaqSection';
import { Hero } from './components/Hero';
import { LocationFooter } from './components/LocationFooter';
import { Navbar } from './components/Navbar';
import { PricingSection, type BillingMode } from './components/PricingSection';
import { PromoStrip } from './components/PromoStrip';
import { ReviewsCarousel } from './components/ReviewsCarousel';
import { Toast, type ToastMessage } from './components/Toast';
import { TrustBar } from './components/TrustBar';
import { WhyChooseUs } from './components/WhyChooseUs';
import { WASH_PLANS, type WashPlan } from './data/siteData';

export default function App() {
  const [billingMode, setBillingMode] = useState<BillingMode>('monthly');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<WashPlan>(WASH_PLANS[2]); // Ceramic Shield default
  const [bookingMode, setBookingMode] = useState<BillingMode>('monthly');

  const showToast = useCallback((title: string, description?: string, variant: 'success' | 'info' = 'success') => {
    setToast({ id: Date.now(), title, description, variant });
  }, []);

  const scrollToSection = useCallback((selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleViewUnlimited = useCallback(() => {
    setBillingMode('monthly');
    scrollToSection('#packages');
  }, [scrollToSection]);

  const handleBookSingle = useCallback(() => {
    setBillingMode('single');
    scrollToSection('#packages');
  }, [scrollToSection]);

  const handleClaimOffer = useCallback(() => {
    scrollToSection('#claim-offer');
  }, [scrollToSection]);

  const handleSelectPlan = useCallback((plan: WashPlan, mode: BillingMode) => {
    setSelectedPlan(plan);
    setBookingMode(mode);
    setBookingOpen(true);
  }, []);

  const handleTryCeramic = useCallback(() => {
    setBillingMode('monthly');
    setSelectedPlan(WASH_PLANS[2]);
    setBookingMode('monthly');
    setBookingOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B132B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0B132B] focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar onClaimOffer={handleClaimOffer} />

      <main id="main-content" className="flex-1">
        <Hero
          onViewUnlimited={handleViewUnlimited}
          onBookSingle={handleBookSingle}
        />

        <TrustBar />

        <PricingSection
          billingMode={billingMode}
          onBillingModeChange={setBillingMode}
          onSelectPlan={handleSelectPlan}
        />

        <BeforeAfterSlider onTryCeramic={handleTryCeramic} />

        <WhyChooseUs onExplorePlans={() => scrollToSection('#packages')} />

        <ReviewsCarousel />

        <PromoStrip
          onSuccessToast={(offer, email) =>
            showToast(
              'First-Visit Voucher Sent!',
              `Your ${offer} demo code is ready for ${email}.`
            )
          }
        />

        <FaqSection />

        <LocationFooter
          onCopiedAddress={() =>
            showToast(
              'Address copied to clipboard',
              '1234 Shine Way, Suite 100, Anytown, CA 90001 (Demo)',
              'info'
            )
          }
          onClaimOffer={handleClaimOffer}
        />
      </main>

      <BookingModal
        open={bookingOpen}
        initialPlan={selectedPlan}
        initialMode={bookingMode}
        onClose={() => setBookingOpen(false)}
        onConfirmed={(summary) =>
          showToast('Reservation Confirmed', summary)
        }
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
