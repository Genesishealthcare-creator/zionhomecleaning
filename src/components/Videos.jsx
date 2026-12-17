import { useState, useRef } from 'react';
import './Videos.css';

import kitchenImg  from '../assets/kitchen cleaning.jpeg';
import bathroomImg from '../assets/Professional Bathroom Cleaning Service.png';

import vid1 from '../assets/1.mp4';
import vid2 from '../assets/2.mp4';
import vid3 from '../assets/3.mp4';
import vid4 from '../assets/4.mp4';
import vid5 from '../assets/5.mp4';
import vid6 from '../assets/6.mp4';

const videos = [
  {
    id: 1,
    title: 'Full Home Deep Cleaning',
    desc: 'Watch our team perform a complete top-to-bottom home deep cleaning in Visakhapatnam.',
    thumb: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=85&auto=format&fit=crop',
    tag: 'Deep Cleaning',
    src: vid1,
  },
  {
    id: 2,
    title: 'Kitchen Deep Cleaning',
    desc: 'Professional kitchen degreasing and sanitization by Zion Home Cleaning team.',
    thumb: kitchenImg,
    tag: 'Kitchen Cleaning',
    src: vid2,
  },
  {
    id: 3,
    title: 'Bathroom Cleaning & Sanitization',
    desc: 'Deep scrubbing, tile cleaning and full bathroom sanitization process.',
    thumb: bathroomImg,
    tag: 'Bathroom Cleaning',
    src: vid3,
  },
  {
    id: 4,
    title: 'Sofa Steam Cleaning',
    desc: 'Watch how we restore sofas to like-new condition with professional steam cleaning.',
    thumb: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=85&auto=format&fit=crop',
    tag: 'Sofa Cleaning',
    src: vid4,
  },
  {
    id: 5,
    title: 'Office Cleaning Service',
    desc: 'Complete office and commercial space cleaning in Visakhapatnam.',
    thumb: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=85&auto=format&fit=crop',
    tag: 'Office Cleaning',
    src: vid5,
  },
  {
    id: 6,
    title: 'Floor Polishing & Restoration',
    desc: 'Professional marble and tile floor polishing to restore original shine.',
    thumb: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&q=85&auto=format&fit=crop',
    tag: 'Floor Cleaning',
    src: vid6,
  },
];

function VideoModal({ video, onClose }) {
  const videoRef = useRef(null);

  const openWhatsApp = () => {
    const msg = encodeURIComponent(`Hello Zion Home Cleaning! I saw your ${video.title} video and would like to book this service. Please share details.`);
    window.open(`https://wa.me/918886012126?text=${msg}`, '_blank');
  };

  return (
    <div className="video-modal__backdrop" onClick={onClose}>
      <div className="video-modal__box" onClick={e => e.stopPropagation()}>
        <button className="video-modal__close" onClick={onClose} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        {/* Native HTML5 video player */}
        <div className="video-modal__player">
          <video
            ref={videoRef}
            src={video.src}
            controls
            autoPlay
            playsInline
            className="video-modal__video"
            poster={typeof video.thumb === 'string' ? video.thumb : undefined}
          >
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Info + CTA */}
        <div className="video-modal__info">
          <span className="video-modal__tag">{video.tag}</span>
          <h3>{video.title}</h3>
          <p>{video.desc}</p>
          <div className="video-modal__actions">
            <button className="btn-wa" onClick={openWhatsApp}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Book This Service
            </button>
            <a href="tel:+918886012126" className="btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
              Call 8886012126
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Videos() {
  const [activeVideo, setActiveVideo] = useState(null);

  const openWhatsApp = () => {
    const msg = encodeURIComponent('Hello Zion Home Cleaning! I saw your cleaning videos and would like to book a service.');
    window.open(`https://wa.me/918886012126?text=${msg}`, '_blank');
  };

  return (
    <section className="videos" id="videos">
      <div className="container">
        {/* Header */}
        <div className="videos__header">
          <span className="section-chip">Our Work in Action</span>
          <h2 className="section-title">Watch Us Clean</h2>
          <p className="section-sub">
            Real cleaning videos by our professional team in Visakhapatnam.
            See the quality before you book.
          </p>
        </div>

        {/* Grid */}
        <div className="videos__grid">
          {videos.map(v => (
            <div
              className="video-card"
              key={v.id}
              onClick={() => setActiveVideo(v)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && setActiveVideo(v)}
              aria-label={`Play video: ${v.title}`}
            >
              <div className="video-card__thumb">
                <img
                  src={typeof v.thumb === 'string' ? v.thumb : v.thumb}
                  alt={v.title}
                  loading="lazy"
                />
                <div className="video-card__overlay">
                  <div className="video-card__play">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="5 3 19 12 5 21 5 3"/>
                    </svg>
                  </div>
                </div>
                <span className="video-card__tag">{v.tag}</span>
                {/* Small video preview on hover */}
                <video
                  className="video-card__preview"
                  src={v.src}
                  muted
                  loop
                  playsInline
                  preload="none"
                  onMouseEnter={e => e.target.play()}
                  onMouseLeave={e => { e.target.pause(); e.target.currentTime = 0; }}
                />
              </div>
              <div className="video-card__info">
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="videos__cta">
          <div className="videos__cta-text">
            <h3>Impressed with our work?</h3>
            <p>Book your cleaning service today — trusted by 500+ families in Visakhapatnam.</p>
          </div>
          <div className="videos__cta-btns">
            <button className="btn-wa" onClick={openWhatsApp}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Book Now on WhatsApp
            </button>
            <a href="tel:+918886012126" className="btn-primary">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
              Call 8886012126
            </a>
          </div>
        </div>
      </div>

      {/* Modal */}
      {activeVideo && (
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </section>
  );
}
