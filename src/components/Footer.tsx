export default function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Info Column */}
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <img src="/images/PMS.svg" alt="TripGzio" className="brand-logo-img" />
            </a>
            <p className="footer-desc">
              A state-of-the-art Property Management System and room TV Casting companion designed to elevate reservations, housekeeping status sync, and guest lodging luxury.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="social-link" aria-label="Twitter"><i className="fab fa-x-twitter"></i></a>
              <a href="#" className="social-link" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
              <a href="#" className="social-link" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
              <a href="#" className="social-link" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            </div>
          </div>

          {/* Column 2: PMS Features */}
          <div className="footer-column">
            <h4>PMS Features</h4>
            <ul className="footer-links">
              <li><a href="#features-org" className="footer-link">Organization Dashboard</a></li>
              <li><a href="#features-hierarchy" className="footer-link">System Hierarchy & Tenant Hub</a></li>
              <li><a href="#features-properties" className="footer-link">Properties & Room Admin</a></li>
              <li><a href="#features-analytics" className="footer-link">Performance & TV Analytics</a></li>
              <li><a href="#features-support" className="footer-link">Customer Support & Escalation</a></li>
              <li><a href="#features-tvcast" className="footer-link">Smart Guest TV Companion</a></li>
            </ul>
          </div>

          {/* Column 3: Property Types */}
          <div className="footer-column">
            <h4>Property Types</h4>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Hotels & Motels</a></li>
              <li><a href="#" className="footer-link">Resorts & Boutiques</a></li>
              <li><a href="#" className="footer-link">Bed & Breakfasts</a></li>
              <li><a href="#" className="footer-link">Serviced Apartments</a></li>
              <li><a href="#" className="footer-link">Hostels & Lodges</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="footer-column">
            <h4>Contact Us</h4>
            <div className="footer-contact-info">
              <span><i className="fas fa-envelope"></i> sales@tripgzio.com</span>
              <span><i className="fas fa-envelope"></i> support@tripgzio.com</span>
              <span><i className="fas fa-phone"></i> +1 530 2311 223</span>
              <span><i className="fas fa-headphones"></i> 24x7 Live Chat Support</span>
            </div>
          </div>

          {/* Column 5: Mobile Apps */}
          <div className="footer-column">
            <h4>Mobile Apps</h4>
            <p className="footer-desc" style={{ marginBottom: '0.5rem', fontSize: '0.8rem' }}>
              Download housekeeping & manager companion apps:
            </p>
            <div className="footer-apps">
              <a href="#" className="app-btn">
                <i className="fab fa-apple"></i>
                <div className="app-btn-text">
                  <span>Download on the</span>
                  <strong>App Store</strong>
                </div>
              </a>
              <a href="#" className="app-btn">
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
            © 2026 TripGzio. All rights reserved. Globally trusted PMS & Casting technology.
          </div>
          <ul className="footer-legal-links">
            <li><a href="#" className="legal-link">Privacy Policy</a></li>
            <li><a href="#" className="legal-link">Terms of Service</a></li>
            <li><a href="#" className="legal-link">GDPR Compliance</a></li>
            <li><a href="#" className="legal-link">Sitemap</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
