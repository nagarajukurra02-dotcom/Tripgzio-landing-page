
export default function Hero() {
  return (
    <section className="hero" id="heroSection">
      <div className="container">
        <div className="hero-grid">
          {/* Hero Text */}
          <div className="hero-content">
            <div className="hero-tag">
              <i className="fas fa-tv"></i> SMART HOSPITALITY OS + GUEST MEDIA SYNC
            </div>
            <h1 className="hero-title" id="mainHeroTitle">
              <span>Next-Gen Smart Hospitality OS.</span> Built for Modern Hotels & In-Room Media.
            </h1>
            <p className="hero-subtitle">
              Unify reservation management, automated room cleaning, point of sale charges, and interactive guest TV streaming into one fluid cloud ecosystem.
            </p>
            <div className="hero-ctas">
              <a href="#demo-form" className="btn btn-accent" id="heroCtaPrimary">Launch 14-Day Free Trial</a>
              <a href="#tv-spotlight" className="btn btn-outline" id="heroCtaSecondary">
                <i className="fas fa-play-circle" style={{ marginRight: '8px' }}></i> Explore In-Room TV Casting
              </a>
            </div>
            <div className="hero-features-preview">
              <div className="hero-feat-item">
                <i className="fas fa-check-circle"></i> 24/7 Dedicated Concierge Support
              </div>
              <div className="hero-feat-item">
                <i className="fas fa-check-circle"></i> Instant Setup • No Credit Card Required
              </div>
              <div className="hero-feat-item">
                <i className="fas fa-check-circle"></i> 100% Cloud-Native • Zero Server Hardware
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
