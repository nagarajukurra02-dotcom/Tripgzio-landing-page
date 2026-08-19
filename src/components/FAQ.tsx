import { useState } from 'react';

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      id: 1,
      question: 'What is TripGzio Smart Hospitality OS?',
      answer: 'TripGzio is an all-in-one cloud Property Management System (PMS) designed for modern hotels, boutique resorts, and guest houses. It unifies front desk reservation grids, mobile housekeeping task sync, POS folio billing, direct booking channels, and interactive guest Smart TV casting into one central cloud console.'
    },
    {
      id: 2,
      question: 'How does the Smart TV casting integration work?',
      answer: 'Upon guest check-in, the Front Desk registers their reservation. The in-room TV interface (running from tv.tripgzio.com) automatically renders a personalized welcome slide with a dynamic QR code. When guests scan the QR code on their smartphone, they authenticate securely and cast personal media streams (Netflix, YouTube, Spotify) without ever exposing passwords on the television.'
    },
    {
      id: 3,
      question: 'Does TripGzio require specialized hardware inside guest rooms?',
      answer: 'No proprietary hardware is required. TripGzio TV functions smoothly on standard hospitality-grade smart TVs (LG webOS, Samsung Tizen, Android TV, or standard televisions equipped with Chromecast/Apple TV media receivers). Our architecture communicates directly over secure cloud APIs.'
    },
    {
      id: 4,
      question: 'What are the pricing & deployment terms for TripGzio?',
      answer: 'We offer transparent, scalable subscription tiers based on your property room count. Standard Cloud PMS modules start at $3 per room per month. Complete PMS + In-Room TV Casting suites start at $5 per room per month, with zero setup fees, no lock-in contracts, and a full 14-day free trial.'
    }
  ];

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="section section-light" id="faqs">
      <div className="container">
        <h2 className="section-title text-center" id="faqTitle">Frequently Asked Questions</h2>
        <p className="section-subtitle text-center max-w-xl">
          Find clear answers regarding our cloud PMS features, smart TV casting integration, and deployment process.
        </p>
        
        <div className="faq-grid" id="faqGridContainer">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div 
                key={faq.id} 
                className={`faq-item ${isOpen ? 'active' : ''}`} 
                id={`faqItem${faq.id}`}
              >
                <button 
                  className="faq-header" 
                  id={`faqBtn${faq.id}`}
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                >
                  {faq.question}
                  <i className={`fas fa-chevron-down ${isOpen ? 'rotate' : ''}`} style={{ transition: 'transform 0.3s' }}></i>
                </button>
                <div 
                  className="faq-body"
                  style={{
                    maxHeight: isOpen ? '250px' : '0px',
                    opacity: isOpen ? 1 : 0,
                    overflow: 'hidden',
                    transition: 'max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease-in-out',
                    padding: isOpen ? '1rem 0' : '0'
                  }}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
