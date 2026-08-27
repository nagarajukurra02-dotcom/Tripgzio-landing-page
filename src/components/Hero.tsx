
import { ENV } from '../config/env';

export default function Hero() {
  return (
    <section className="hero" id="heroSection">
      <div className="container">
        <div className="hero-grid">
          {/* Hero Text */}
          <div className="hero-content">
            <div className="hero-tag">
              <i className="fas fa-hotel"></i> NEXT-GEN HOTEL CLOUD PMS APPLICATION
            </div>
            <h1 className="hero-title" id="mainHeroTitle">
              <span>Next-Gen Cloud PMS Application.</span> Built for Modern Hotels & Guest In-Room Media.
            </h1>
            <p className="hero-subtitle">
              TripGzio is an all-in-one <strong>Hotel PMS Application</strong> designed to streamline front desk operations, housekeeping workflows, POS folio billing, and interactive in-room TV streaming into a unified cloud ecosystem.
            </p>
            <div className="hero-ctas">
              <a href="#demo-form" className="btn btn-accent" id="heroCtaPrimary">Launch 14-Day Free Trial</a>
              <a href={ENV.TV_APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline" id="heroCtaSecondary">
                <i className="fas fa-tv" style={{ marginRight: '8px' }}></i> Launch Smart TV App
              </a>
            </div>
            <div className="hero-features-preview">
              <div className="hero-feat-item">
                <i className="fas fa-check-circle"></i> Complete PMS Application
              </div>
              <div className="hero-feat-item">
                <i className="fas fa-check-circle"></i> Instant Setup • Zero Server Hardware
              </div>
              <div className="hero-feat-item">
                <i className="fas fa-check-circle"></i> 24/7 Dedicated Concierge Support
              </div>
            </div>
          </div>
          
          {/* Hero Visual Mockup */}
          <div className="hero-visuals">
            <div className="mockup-container">
              <img 
                src="/images/pms_tv_combined_dashboard.png" 
                alt="TripGzio Cloud PMS & Smart TV Integration Mockup" 
                className="mockup-image" 
                id="heroMockupImg" 
              />
              <div className="mockup-backdrop"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
