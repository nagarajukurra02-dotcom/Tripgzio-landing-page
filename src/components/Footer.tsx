import { ENV } from '../config/env';

export default function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Info Column */}
          <div className="footer-brand">
            <a href="#" className="footer-logo" aria-label="TripGzio Home">
              <img src="/images/PMS.svg" alt="TripGzio" className="brand-logo-img" />
            </a>
            <p className="footer-desc">
              Next-generation Cloud PMS & In-Room Entertainment ecosystem built to automate hotel operations, boost RevPAR, and deliver unforgettable guest stays.
            </p>
            <div className="footer-socials">
              <a href="#footer" className="social-link" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#footer" className="social-link" aria-label="Twitter"><i className="fab fa-x-twitter"></i></a>
              <a href="#footer" className="social-link" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
              <a href="#footer" className="social-link" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
              <a href="#footer" className="social-link" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            </div>
          </div>

          {/* Column 2: PMS Features */}
          <div className="footer-column">
            <h4>PMS Features</h4>
            <ul className="footer-links">
              <li><a href="#about" className="footer-link">About PMS & Gigglezen</a></li>
              <li><a href="#features-frontdesk" className="footer-link">Front Desk Operations</a></li>
              <li><a href="#features-housekeeping" className="footer-link">Housekeeping Module</a></li>
              <li><a href="#features-pos" className="footer-link">Point of Sale (POS)</a></li>
              <li><a href="#features-booking" className="footer-link">Direct Booking Engine</a></li>
              <li><a href={ENV.TV_APP_URL} target="_blank" rel="noopener noreferrer" className="footer-link">Smart TV App (Hotels) <i className="fas fa-external-link-alt" style={{ fontSize: '0.68rem', marginLeft: '4px', opacity: 0.7 }}></i></a></li>
            </ul>
          </div>

          {/* Column 3: Property Types */}
          <div className="footer-column">
            <h4>Property Types</h4>
            <ul className="footer-links">
              <li><a href="#demo-form" className="footer-link">Hotels & Motels</a></li>
              <li><a href="#demo-form" className="footer-link">Resorts & Boutiques</a></li>
              <li><a href="#demo-form" className="footer-link">Bed & Breakfasts</a></li>
              <li><a href="#demo-form" className="footer-link">Serviced Apartments</a></li>
              <li><a href="#demo-form" className="footer-link">Hostels & Lodges</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="footer-column">
            <h4>Contact & Developer</h4>
            <div className="footer-contact-info">
              <span style={{ color: '#93c5fd', fontWeight: 600 }}><i className="fas fa-code-branch"></i> {ENV.COMPANY_NAME}</span>
              <span><i className="fas fa-envelope"></i> <a href={`mailto:${ENV.SALES_EMAIL}`} style={{ color: 'inherit' }}>{ENV.SALES_EMAIL}</a></span>
              <span><i className="fas fa-envelope"></i> <a href={`mailto:${ENV.SUPPORT_EMAIL}`} style={{ color: 'inherit' }}>{ENV.SUPPORT_EMAIL}</a></span>
              <span><i className="fas fa-phone"></i> <a href={`tel:${ENV.SUPPORT_PHONE.replace(/[^0-9+]/g, '')}`} style={{ color: 'inherit' }}>{ENV.SUPPORT_PHONE}</a></span>
              <span><i className="fas fa-headphones"></i> 24x7 Priority PMS Support</span>
            </div>
          </div>

          {/* Column 5: Mobile Apps */}
          <div className="footer-column">
            <h4>Mobile Apps</h4>
            <p className="footer-desc" style={{ marginBottom: '0.5rem', fontSize: '0.8rem' }}>
              Download housekeeping & manager companion apps:
            </p>
            <div className="footer-apps">
              <a href="#demo-form" className="app-btn">
                <i className="fab fa-apple"></i>
                <div className="app-btn-text">
                  <span>Download on the</span>
                  <strong>App Store</strong>
                </div>
              </a>
              <a href="#demo-form" className="app-btn">
                <i className="fab fa-google-play"></i>
                <div className="app-btn-text">
                  <span>Get it on</span>
                  <strong>Google Play</strong>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="copyright">
            © 2026 TripGzio. Developed & Engineered by <strong>Gigglezen Technologies Pvt Ltd</strong>. All rights reserved.
          </div>
          <ul className="footer-legal-links">
            <li><a href="#about" className="legal-link">About Us</a></li>
            <li><a href="#" className="legal-link">Privacy Policy</a></li>
            <li><a href="#" className="legal-link">Terms of Service</a></li>
            <li><a href="#" className="legal-link">GDPR Compliance</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
