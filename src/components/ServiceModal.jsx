import { useEffect } from 'react';
import './ServiceModal.css';

export default function ServiceModal({ service, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!service) return null;

  const handleBook = () => {
    const msg = encodeURIComponent(
      `Hello Zion Home Cleaning! 👋\n\nI'm interested in your *${service.name}* service.\n\nPlease share more details and pricing.\n\nThank you!`
    );
    window.open(`https://wa.me/918886012126?text=${msg}`, '_blank');
  };

  const handleCall = () => {
    window.location.href = 'tel:+918886012126';
  };

  return (
    <div className="smodal__backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="smodal__box" onClick={(e) => e.stopPropagation()}>

        {/* Close button */}
        <button className="smodal__close" onClick={onClose} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        {/* Image */}
        <div className="smodal__img-wrap">
          <img src={service.modalImg || service.img} alt={service.name} className="smodal__img" />
          <div className="smodal__img-overlay">
            <span className="smodal__icon">{service.icon}</span>
          </div>
        </div>

        {/* Content */}
        <div className="smodal__content">
          <div className="smodal__header">
            <span className="smodal__tag">Professional Service</span>
            <h2 className="smodal__title">{service.name}</h2>
            <p className="smodal__desc">{service.fullDesc}</p>
          </div>

          {/* What's included */}
          <div className="smodal__section">
            <h3>What's Included</h3>
            <ul className="smodal__features">
              {service.features.map((f, i) => (
                <li key={i}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#269B65"/>
                    <path d="M7 12.5l3.5 3.5L17 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div className="smodal__benefits">
            {service.benefits.map((b, i) => (
              <div className="smodal__benefit" key={i}>
                <span>{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>

          {/* Duration & note */}
          <div className="smodal__meta">
            <div className="smodal__meta-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <span>Duration: <strong>{service.duration}</strong></span>
            </div>
            <div className="smodal__meta-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
              </svg>
              <span>Team: <strong>{service.team}</strong></span>
            </div>
            <div className="smodal__meta-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <span>Products: <strong>Eco-friendly & Safe</strong></span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="smodal__actions">
            <button className="smodal__btn-wa" onClick={handleBook}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Book via WhatsApp
            </button>
            <button className="smodal__btn-call" onClick={handleCall}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
              Call 8886012126
            </button>
          </div>

          <p className="smodal__note">
            🔒 Free estimate · No advance payment · Satisfaction guaranteed
          </p>
        </div>

      </div>
    </div>
  );
}
