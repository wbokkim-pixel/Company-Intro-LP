import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BrochurePreviewModal, BrochurePrintSheet } from './components/BrochurePrintSheet';
import { BusinessSection } from './components/BusinessSection';
import { ContactAndLocationSection } from './components/ContactAndLocationSection';
import { Footer, PrivacyPolicyModal } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TechAndNewsSection } from './components/TechAndNewsSection';

export default function App() {
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [selectedInquiryType, setSelectedInquiryType] = useState<string | undefined>(undefined);

  // Close active overlays cleanly with Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBrochureOpen(false);
        setPrivacyOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInquiryFromDetail = (inquiryType: string) => {
    setSelectedInquiryType(inquiryType);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Screen Interactive Corporate Landing Experience */}
      <Header
        onOpenBrochure={() => setBrochureOpen(true)}
        onNavigateContact={() => scrollToSection('contact')}
      />

      <main>
        <HeroSection
          onNavigatePortfolio={() => scrollToSection('portfolio')}
          onNavigateContact={() => scrollToSection('contact')}
        />
        <AboutSection />
        <BusinessSection onSelectInquiryType={handleInquiryFromDetail} />
        <PortfolioSection onSelectInquiryType={handleInquiryFromDetail} />
        <TechAndNewsSection />
        <ContactAndLocationSection
          preselectedInquiryType={selectedInquiryType}
          onOpenBrochure={() => setBrochureOpen(true)}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>

      <Footer
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenBrochure={() => setBrochureOpen(true)}
      />

      {/* Modals */}
      <BrochurePreviewModal isOpen={brochureOpen} onClose={() => setBrochureOpen(false)} />
      <PrivacyPolicyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />

      {/* Dedicated A4 Print / PDF Save Sheet */}
      <BrochurePrintSheet />
    </div>
  );
}
