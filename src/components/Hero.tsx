
export default function Hero() {
  return (
    <section className="hero" id="heroSection">
      <div className="container">
        <div className="hero-grid">
          {/* Hero Text */}
          <div className="hero-content">
            <div className="hero-tag">
              <i className="fas fa-tv"></i> CLOUD PMS + GUEST TV CASTING
            </div>
            <h1 className="hero-title" id="mainHeroTitle">
              <span>Pioneers. Trusted. Future-Ready.</span> All-in-One Cloud PMS.
            </h1>
            <p className="hero-subtitle">
              Reservations, revenue management, housekeeping, POS, and guest room smart TV casting — TripGzio unifies your entire property operations for effortless control and modern guest experiences.
            </p>
            <div className="hero-ctas">
              <a href="#demo-form" className="btn btn-accent" id="heroCtaPrimary">Start Free Trial</a>
              <a href="#tv-spotlight" className="btn btn-outline" id="heroCtaSecondary">
                <i className="fas fa-play-circle" style={{ marginRight: '8px' }}></i> Watch TV Experience
              </a>
            </div>
            <div className="hero-features-preview">
              <div className="hero-feat-item">
                <i className="fas fa-check-circle"></i> 24x7 Live Support
              </div>
              <div className="hero-feat-item">
                <i className="fas fa-check-circle"></i> 14-Day Free Trial
              </div>
              <div className="hero-feat-item">
                <i className="fas fa-check-circle"></i> Zero Setup Fee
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
