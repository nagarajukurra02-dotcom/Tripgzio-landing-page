import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeatureTabs from './components/FeatureTabs';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import DemoForm from './components/DemoForm';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import FreeTrialModal from './components/FreeTrialModal';
import { ENV } from './config/env';

export default function App() {
  const [showPromo, setShowPromo] = useState(true);
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>('home');
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const checkHash = () => {
      const hash = window.location.hash;
      if (hash === '#about') {
        setCurrentPage('about');
        document.title = 'About TripGzio PMS & Gigglezen Technologies | Enterprise Cloud Hospitality OS';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setCurrentPage('home');
        document.title = 'TripGzio | Next-Gen Hotel Cloud PMS Application & Smart TV Ecosystem';
      }
    };

    checkHash();
    window.addEventListener('hashchange', checkHash);

    // Global event listener to open trial modal from any child component
    const handleOpenModal = () => setIsTrialModalOpen(true);
    window.addEventListener('open-free-trial-modal', handleOpenModal);

    return () => {
      window.removeEventListener('hashchange', checkHash);
      window.removeEventListener('open-free-trial-modal', handleOpenModal);
    };
  }, []);

  const handleNavigate = (page: 'home' | 'about') => {
    setCurrentPage(page);
    if (page === 'home') {
      document.title = 'TripGzio | Next-Gen Hotel Cloud PMS Application & Smart TV Ecosystem';
      if (window.location.hash === '#about') {
        window.location.hash = '';
      }
    } else {
      document.title = 'About TripGzio PMS & Gigglezen Technologies | Enterprise Cloud Hospitality OS';
      window.location.hash = 'about';
    }
  };

  return (
    <div className="app-root">
      {/* 14-Day Free Trial Modal (Displayed only when a user clicks Free Trial) */}
      <FreeTrialModal 
        isOpen={isTrialModalOpen} 
        onClose={() => setIsTrialModalOpen(false)} 
      />

      {/* Promo Top Alert Banner */}
      {showPromo && (
        <div className="alert-banner" id="promoBanner">
          <span>
            ✨ <strong>TripGzio Cloud PMS Application & Smart TV Ecosystem:</strong> Streamline front desk, housekeeping & in-room guest casting!
          </span>
          <a href={ENV.TV_APP_URL} target="_blank" rel="noopener noreferrer">
            Launch Smart TV App <i className="fas fa-arrow-right"></i>
          </a>
          <button 
            onClick={() => setShowPromo(false)} 
            className="promo-close-btn"
            aria-label="Close promotion banner"
            style={{
              background: 'none',
              border: 'none',
              color: 'rgba(255,255,255,0.8)',
              cursor: 'pointer',
              marginLeft: '1rem',
              padding: '0.25rem',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.9rem',
              transition: 'opacity 0.2s'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.8')}
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
      )}

      {/* Header Navigation */}
      <Header 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
        onOpenTrialModal={() => setIsTrialModalOpen(true)}
      />

      {currentPage === 'about' ? (
        /* Dedicated About TripGzio PMS & Gigglezen Technologies Page */
        <AboutPage onNavigateHome={() => handleNavigate('home')} />
      ) : (
        /* Home Landing Page */
        <>
          {/* Hero Section */}
          <Hero onOpenTrialModal={() => setIsTrialModalOpen(true)} />

          {/* Trusted Logos Section */}
          <section className="logos-section text-center" id="logosSection">
            <div className="container">
              <div className="logos-title">Powering Forward-Thinking Hotels & Boutique Resorts with TripGzio PMS Application</div>
              <div className="logos-slider">
                <div className="logo-item"><i className="fas fa-umbrella-beach"></i> Aetheria Suites</div>
                <div className="logo-item"><i className="fas fa-hotel"></i> Lumina Grand Hotel</div>
                <div className="logo-item"><i className="fas fa-mountain-city"></i> Silverstone Lodge</div>
                <div className="logo-item"><i className="fas fa-city"></i> Solaria Resort</div>
                <div className="logo-item"><i className="fas fa-spa"></i> Palacio Real Hotel</div>
              </div>
            </div>
          </section>

          {/* Core Features Tab Switcher Section */}
          <FeatureTabs onOpenTrialModal={() => setIsTrialModalOpen(true)} />

          {/* TripGzio TV Spotlight Section */}
          <section className="section section-dark" id="tv-spotlight">
            <div className="container">
              <div className="tv-integration-banner">
                <div className="tv-banner-grid">
                  {/* Left: content details */}
                  <div className="tv-banner-content">
                    <div className="tv-content-tag">In-Room Entertainment Hub</div>
                    <h2>Smart Room Media Sync via <span>tv.tripgzio.com</span></h2>
                    <p>
                      Elevate guest stays by connecting front desk operations with effortless in-room smart entertainment.
                    </p>
                    <p style={{ fontSize: '0.95rem', marginTop: '-1rem' }}>
                      When guests access the check-in portal <a href={ENV.TV_APP_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}><strong>tv.tripgzio.com (Smart TV App)</strong></a>, their in-room television presents a dynamic welcome screen powered by dynamic QR code authentication:
                    </p>
                    <div className="tv-bullets-col">
                      <div className="tv-bullet-item"><i className="fas fa-qrcode"></i> Seamless Personal Device Casting (Netflix, YouTube, Spotify)</div>
                      <div className="tv-bullet-item"><i className="fas fa-concierge-bell"></i> Instant In-Room Service, Amenities & Valet Requests</div>
                      <div className="tv-bullet-item"><i className="fas fa-receipt"></i> Real-Time Folio Inspection & POS Itemization</div>
                      <div className="tv-bullet-item"><i className="fas fa-sign-out-alt"></i> One-Touch Express Self-Checkout & Digital Receipt</div>
                    </div>
                    <a href={ENV.TV_APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
                      Launch Smart TV App Demo <i className="fas fa-external-link-alt" style={{ marginLeft: '8px', fontSize: '0.85rem' }}></i>
                    </a>
                  </div>
                  
                  {/* Right: TV Graphic */}
                  <div className="tv-image-wrapper">
                    <a href={ENV.TV_APP_URL} target="_blank" rel="noopener noreferrer" title="Click to launch Smart TV App">
                      <img 
                        src="/images/guest_room_tv_cast.png" 
                        alt="Modern Guest Room showing TripGzio TV Portal" 
                        className="tv-banner-img" 
                        id="tvSpotlightImg" 
                        style={{ cursor: 'pointer', transition: 'transform 0.3s ease' }}
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Secondary Features Grid */}
          <section className="section section-light" id="best-features">
            <div className="container text-center">
              <h2 className="section-title">Engineered for Operational Excellence & Revenue Growth</h2>
              <p className="section-subtitle max-w-xl">
                Streamline property workflows, reduce overhead costs, and deliver unforgettable stay experiences.
              </p>
              
              <div className="features-grid" id="featuresGridContainer">
                {/* Card 1 */}
                <div className="feat-card" id="featCard1">
                  <div className="feat-icon-wrapper"><i className="fas fa-network-wired"></i></div>
                  <h3>Portfolio Command Center</h3>
                  <p>Oversee multiple hotels, boutique resorts, and guest houses from a single master organization dashboard with consolidated reporting.</p>
                </div>

                {/* Card 2 */}
                <div className="feat-card" id="featCard2">
                  <div className="feat-icon-wrapper"><i className="fas fa-random"></i></div>
                  <h3>Omnichannel Rate & Inventory Sync</h3>
                  <p>Automatically adjust rates and availability across OTAs in real-time to eliminate overbooking risks and rate parity issues.</p>
                </div>

                {/* Card 3 */}
                <div className="feat-card" id="featCard3">
                  <div className="feat-icon-wrapper"><i className="fas fa-chart-line"></i></div>
                  <h3>AI Revenue & Yield Intelligence</h3>
                  <p>Gain actionable insights into RevPAR, ADR, and occupancy trends to optimize nightly room rates and maximize profit margins.</p>
                </div>

                {/* Card 4 */}
                <div className="feat-card" id="featCard4">
                  <div className="feat-icon-wrapper"><i className="fas fa-file-invoice-dollar"></i></div>
                  <h3>Dynamic Tax & Folio Billing</h3>
                  <p>Automate tax invoices, split billing among corporate guests, and streamline checkout payment processing effortlessly.</p>
                </div>

                {/* Card 5 */}
                <div className="feat-card" id="featCard5">
                  <div className="feat-icon-wrapper"><i className="fas fa-tv"></i></div>
                  <h3>In-Room TV Folio Inspection</h3>
                  <p>Allow guests to view real-time folio receipts on their room TV before initiating express self-checkout with instant digital delivery.</p>
                </div>

                {/* Card 6 */}
                <div className="feat-card" id="featCard6">
                  <div className="feat-icon-wrapper"><i className="fas fa-headset"></i></div>
                  <h3>24/7 Priority Hospitality Care</h3>
                  <p>Dedicated support specialists available around the clock via live chat, phone, and remote assistance to keep your hotel running 24/7.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <Testimonials />

          {/* FAQ Section */}
          <FAQ />

          {/* Request a Trial CTA Banner Block */}
          <DemoForm onOpenModal={() => setIsTrialModalOpen(true)} />
        </>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
