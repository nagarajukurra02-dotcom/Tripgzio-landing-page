import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeatureTabs from './components/FeatureTabs';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import DemoForm from './components/DemoForm';
import Footer from './components/Footer';

export default function App() {
  const [showPromo, setShowPromo] = useState(true);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="app-root">
      {/* Promo Top Alert Banner */}
      {showPromo && (
        <div className="alert-banner" id="promoBanner">
          <span>
            🚀 <strong>Introducing TripGzio TV Ecosystem:</strong> Elevate in-room guest streaming & dynamic digital guest check-ins!
          </span>
          <a href="#tv-spotlight">
            Explore Ecosystem <i className="fas fa-arrow-right"></i>
          </a>
          <button 
            onClick={() => setShowPromo(false)} 
            className="promo-close-btn"
            aria-label="Close promotion banner"
            style={{
              background: 'none',
              border: 'none',
              color: '#ffffff',
              marginLeft: '1rem',
              cursor: 'pointer',
              fontSize: '1rem',
              opacity: 0.8,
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
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Trusted Logos Section */}
      <section className="logos-section text-center" id="logosSection">
        <div className="container">
          <div className="logos-title">Powering Forward-Thinking Hotels & Boutique Resorts Worldwide</div>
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
      <FeatureTabs />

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
                  When guests access the check-in portal <strong>https://tripgzio.com/login?redirect=https://tv.tripgzio.com</strong>, their in-room television presents a dynamic welcome screen powered by dynamic QR code authentication:
                </p>
                <div className="tv-bullets-col">
                  <div className="tv-bullet-item"><i className="fas fa-qrcode"></i> Seamless Personal Device Casting (Netflix, YouTube, Spotify)</div>
                  <div className="tv-bullet-item"><i className="fas fa-concierge-bell"></i> Instant In-Room Service, Amenities & Valet Requests</div>
                  <div className="tv-bullet-item"><i className="fas fa-receipt"></i> Real-Time Folio Inspection & POS Itemization</div>
                  <div className="tv-bullet-item"><i className="fas fa-sign-out-alt"></i> One-Touch Express Self-Checkout & Digital Receipt</div>
                </div>
                <a href="#demo-form" className="btn btn-accent">Start TV Integration Trial</a>
              </div>
              
              {/* Right: TV Graphic */}
              <div className="tv-image-wrapper">
                <img 
                  src="/images/guest_room_tv_cast.png" 
                  alt="Modern Guest Room showing TripGzio TV Portal" 
                  className="tv-banner-img" 
                  id="tvSpotlightImg" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Features Grid ("Engineered for Operational Excellence & Revenue Growth") */}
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

      {/* Request a Demo Form Block */}
      <DemoForm />

      {/* Footer */}
      <Footer />
    </div>
  );
}
