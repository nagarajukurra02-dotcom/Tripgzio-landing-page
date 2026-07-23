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
      question: 'What is TripGzio?',
      answer: 'TripGzio is an all-in-one cloud Property Management System (PMS) designed for modern hotels, boutique resorts, and guest houses. It integrates front desk operations, housekeeping, POS, direct booking engine channels, and direct guest Smart TV casting services from a single console.'
    },
    {
      id: 2,
      question: 'How does the Smart TV casting integration work?',
      answer: 'Upon guest check-in, the Front Desk registers their name and reservation. The in-room TV interface (running from tv.tripgzio.com) automatically generates a localized welcome slide containing a secure QR code. When the guest scans the code, they log in via their phone and cast content directly without entering accounts on the television.'
    },
    {
      id: 3,
      question: 'Does TripGzio require specific hardware inside hotel rooms?',
      answer: 'No specific custom hardware is needed. TripGzio TV runs on standard hospitality-grade smart TVs (LG webOS, Samsung Tizen, Android TV, or standard televisions equipped with a Chromecast/Apple TV receiver). We interface directly over the cloud.'
    },
    {
      id: 4,
      question: 'How much does TripGzio cost?',
      answer: 'We offer flexible subscription plans scaling with your room count. Basic PMS starts at $3 per room per month. Complete PMS + TV Casting suites start at $5 per room per month, with no hidden fees, no lock-in contracts, and a 14-day free trial.'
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
          Have questions about getting started? Here are answers to common questions about our PMS and tv.tripgzio.com setup.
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
