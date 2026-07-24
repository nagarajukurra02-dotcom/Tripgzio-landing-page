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
            🚀 <strong>Introducing TripGzio TV:</strong> The first PMS with direct smart-TV casting and guest portal integration!
          </span>
          <a href="#tv-spotlight">
            Learn More <i className="fas fa-arrow-right"></i>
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
          <div className="logos-title">Globally Trusted Property Management & Entertainment</div>
          <div className="logos-slider">
            <div className="logo-item"><i className="fas fa-umbrella-beach"></i> Kokotel Hotels</div>
            <div className="logo-item"><i className="fas fa-hotel"></i> Faros Suites</div>
            <div className="logo-item"><i className="fas fa-mountain-city"></i> Fountain Inn</div>
            <div className="logo-item"><i className="fas fa-city"></i> Regency Grand</div>
            <div className="logo-item"><i className="fas fa-spa"></i> La Alhambra Hotel</div>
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
                <div className="tv-content-tag">The Smart TV Revolution</div>
                <h2>Smart Room Entertainment Sync via <span>tv.tripgzio.com</span></h2>
                <p>
                  Provide a boutique room experience that bridges the gap between desk management and in-room comfort.
                </p>
                <p style={{ fontSize: '0.95rem', marginTop: '-1rem' }}>
                  When guests access the check-in redirect URL <strong>https://tripgzio.com/login?redirect=https://tv.tripgzio.com</strong>, they activate the Smart Room Companion. The in-room TV logs them in securely using a dynamic QR code, allowing them to:
                </p>
                <div className="tv-bullets-col">
                  <div className="tv-bullet-item"><i className="fas fa-qrcode"></i> Personal Devices Casting (Netflix, YouTube, Spotify)</div>
                  <div className="tv-bullet-item"><i className="fas fa-concierge-bell"></i> Request Room Service, Towels, or Valet from TV</div>
                  <div className="tv-bullet-item"><i className="fas fa-receipt"></i> Inspect Live Folio room charges and POS receipts</div>
                  <div className="tv-bullet-item"><i className="fas fa-sign-out-alt"></i> Complete Instant Self-Checkout & get email bill</div>
                </div>
                <a href="#demo-form" className="btn btn-accent">Start Smart TV Free Trial</a>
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

      {/* Secondary Features Grid ("Our Best Features") */}
      <section className="section section-light" id="best-features">
        <div className="container text-center">
          <h2 className="section-title">Designed to Maximize Operations & Revenue</h2>
          <p className="section-subtitle max-w-xl">
            Experience an easier way to control your properties with advanced cloud features designed to cut overhead and delight visitors.
          </p>
          
          <div className="features-grid" id="featuresGridContainer">
            {/* Card 1 */}
            <div className="feat-card" id="featCard1">
              <div className="feat-icon-wrapper"><i className="fas fa-network-wired"></i></div>
              <h3>Multi-Property Hub</h3>
              <p>Oversee multiple locations, franchises, or boutique hostels under one unified admin panel with consolidated reporting.</p>
            </div>

            {/* Card 2 */}
            <div className="feat-card" id="featCard2">
              <div className="feat-icon-wrapper"><i className="fas fa-random"></i></div>
              <h3>Distribution Channel Sync</h3>
              <p>Instantly synchronize rates and room allotments across Booking.com, Expedia, and Airbnb to prevent double bookings.</p>
            </div>

            {/* Card 3 */}
            <div className="feat-card" id="featCard3">
              <div className="feat-icon-wrapper"><i className="fas fa-chart-line"></i></div>
              <h3>Real-Time Analytics</h3>
              <p>Track ADR, RevPAR, and occupancy rates metrics on an interactive graphs dashboard to maximize nightly revenue yields.</p>
            </div>

            {/* Card 4 */}
            <div className="feat-card" id="featCard4">
              <div className="feat-icon-wrapper"><i className="fas fa-file-invoice-dollar"></i></div>
              <h3>Automated Invoicing</h3>
              <p>Generate digital tax invoices, calculate commission fees, and split billing folios dynamically for business and leisure guests.</p>
            </div>

            {/* Card 5 */}
            <div className="feat-card" id="featCard5">
              <div className="feat-icon-wrapper"><i className="fas fa-tv"></i></div>
              <h3>Smart Folio TV Sync</h3>
              <p>Let guests review checkout bills directly on their room screen, with POS itemizations updated instantly in real-time.</p>
            </div>

            {/* Card 6 */}
            <div className="feat-card" id="featCard6">
              <div className="feat-icon-wrapper"><i className="fas fa-headset"></i></div>
              <h3>24/7 Operations Support</h3>
              <p>Access round-the-clock live chat, online phone consultations, and responsive email troubleshooting from our PMS specialists.</p>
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
