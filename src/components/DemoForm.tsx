import { useState } from 'react';

export default function DemoForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setEmail('');
    setSubmitted(false);
  };

  return (
    <section className="section section-dark" id="demo-form" style={{ paddingTop: '4rem' }}>
      <div className="container">
        <div className="cta-banner">
          <h2>Transform Your Hotel Operations Today</h2>
          <p>
            Experience how TripGzio unifies front desk management, room cleaning workflows, and interactive guest TV streaming. Get started with your 14-day free trial now.
          </p>

          {!submitted ? (
            <form className="cta-form" id="leadForm" onSubmit={handleSubmit}>
              <input
                type="email"
                className="cta-input"
                placeholder="Enter your business email address..."
                required
                id="leadEmailInput"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-accent" id="leadSubmitBtn">
                Get Started <i className="fas fa-arrow-right" style={{ marginLeft: '8px' }}></i>
              </button>
            </form>
          ) : (
            <div 
              className="success-message" 
              style={{
                background: 'rgba(204, 164, 59, 0.1)',
                border: '1px solid var(--accent)',
                padding: '2rem',
                borderRadius: '8px',
                marginTop: '1.5rem',
                animation: 'fadeIn 0.5s ease-out',
                textAlign: 'center'
              }}
            >
              <i 
                className="fas fa-check-circle" 
                style={{ 
                  color: 'var(--accent)', 
                  fontSize: '2.5rem', 
                  marginBottom: '1rem',
                  display: 'block'
                }}
              ></i>
              <h3 style={{ color: '#ffffff', marginBottom: '0.5rem' }}>Thank You for Registering!</h3>
              <p style={{ color: 'var(--text-muted-dark)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                Our hotel operations consultant will contact you at <strong>{email}</strong> within the next 24 hours.
              </p>
              <button 
                type="button" 
                className="btn btn-outline btn-sm" 
                onClick={handleReset}
                style={{ margin: '0 auto' }}
              >
                Submit another email
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
