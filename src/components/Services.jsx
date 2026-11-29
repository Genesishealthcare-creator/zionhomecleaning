import { useState } from 'react';
import './Services.css';
import ServiceModal from './ServiceModal';
import kitchenImg from '../assets/kitchen cleaning.jpeg';
import bathroomImg from '../assets/Professional Bathroom Cleaning Service.png';

const services = [
  {
    icon: '🏠',
    name: 'Full Home Deep Cleaning',
    desc: 'Comprehensive top-to-bottom deep cleaning for your entire home. Leave every corner spotless.',
    img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&q=85&auto=format&fit=crop',
    fullDesc: 'Our Full Home Deep Cleaning service is a thorough, room-by-room cleaning of your entire property. Our trained team covers every surface, corner, and hidden area — leaving your home fresh, hygienic and sparkling from top to bottom.',
    duration: '4–8 hours',
    team: '2–3 professionals',
    features: [
      'All bedrooms & living areas', 'Kitchen surfaces & appliances',
      'Bathrooms & toilets', 'Dusting ceiling fans & fixtures',
      'Floor mopping & vacuuming', 'Doors, handles & switches',
      'Balcony & common areas', 'Inside cabinets on request',
    ],
    benefits: [
      { icon: '🌿', text: 'Eco-friendly products' },
      { icon: '✅', text: 'Trained professionals' },
      { icon: '💯', text: 'Satisfaction guaranteed' },
      { icon: '🔒', text: 'Insured service' },
    ],
  },
  {
    icon: '🍳',
    name: 'Kitchen Cleaning',
    desc: 'Professional degreasing and sanitization of your kitchen surfaces, appliances and fixtures.',
    img: kitchenImg,
    modalImg: kitchenImg,
    fullDesc: 'Our Kitchen Cleaning service removes stubborn grease, oil stains, food residue and bacteria from every surface in your kitchen. We clean countertops, cabinets, appliances, chimney, tiles and sinks — leaving your kitchen spotless and hygienic.',
    duration: '2–3 hours',
    team: '1–2 professionals',
    features: [
      'Counter & surface degreasing', 'Chimney & exhaust fan cleaning',
      'Stove & hob cleaning', 'Sink & tap sanitization',
      'Cabinet fronts & handles', 'Wall tiles & backsplash',
      'Microwave interior cleaning', 'Floor mopping',
    ],
    benefits: [
      { icon: '🧴', text: 'Non-toxic cleaners' },
      { icon: '✨', text: 'Grease removal' },
      { icon: '🦠', text: 'Bacteria-free' },
      { icon: '🌿', text: 'Eco-safe products' },
    ],
  },
  {
    icon: '🚿',
    name: 'Bathroom Cleaning',
    desc: 'Deep scrubbing, tile grout cleaning, and full sanitization for sparkling clean bathrooms.',
    img: bathroomImg,
    modalImg: bathroomImg,
    fullDesc: 'Our Bathroom Cleaning service provides a deep sanitization of your entire bathroom. We scrub tiles, clean grout lines, disinfect toilets, washbasins and fixtures — removing soap scum, limescale and bacteria to leave your bathroom sparkling clean.',
    duration: '1–2 hours',
    team: '1–2 professionals',
    features: [
      'Toilet deep cleaning & disinfection', 'Washbasin & counter scrubbing',
      'Floor & wall tile scrubbing', 'Grout line cleaning',
      'Shower & bathtub cleaning', 'Mirror & glass cleaning',
      'Taps & fittings polishing', 'Exhaust fan cleaning',
    ],
    benefits: [
      { icon: '🦠', text: '99.9% germ-free' },
      { icon: '🧽', text: 'Deep scrubbing' },
      { icon: '✨', text: 'Limescale removal' },
      { icon: '🌿', text: 'Safe chemicals' },
    ],
  },
  {
    icon: '🛋️',
    name: 'Sofa Cleaning',
    desc: 'Fabric sofa steam cleaning and stain removal to restore freshness and hygiene.',
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=85&auto=format&fit=crop',
    fullDesc: 'Our Sofa Cleaning service uses steam cleaning and professional-grade extraction to remove dust mites, stains, allergens and odours from your sofas, cushions and upholstered furniture — restoring their original freshness and appearance.',
    duration: '1–3 hours',
    team: '1–2 professionals',
    features: [
      'Fabric & leather sofa cleaning', 'Deep steam extraction',
      'Stain & spot removal', 'Cushion & pillow cleaning',
      'Dust mite elimination', 'Odour neutralization',
      'Armchair & recliner cleaning', 'Quick drying process',
    ],
    benefits: [
      { icon: '💨', text: 'Steam cleaning' },
      { icon: '🤧', text: 'Allergen removal' },
      { icon: '👃', text: 'Odour-free' },
      { icon: '🛋️', text: 'All sofa types' },
    ],
  },
  {
    icon: '✨',
    name: 'Floor Cleaning',
    desc: 'Professional mopping, polishing and restoration of all floor types including marble and tiles.',
    img: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500&q=85&auto=format&fit=crop',
    fullDesc: 'Our Floor Cleaning service covers all types of flooring including marble, granite, vitrified tiles, ceramic and wooden floors. We use professional-grade scrubbers, polishers and appropriate cleaners to restore shine and remove embedded dirt.',
    duration: '2–4 hours',
    team: '1–2 professionals',
    features: [
      'Marble & granite polishing', 'Vitrified tile scrubbing',
      'Ceramic floor cleaning', 'Grout line cleaning',
      'Anti-slip treatment available', 'Stain & mark removal',
      'Machine scrubbing', 'Final buffing & shining',
    ],
    benefits: [
      { icon: '✨', text: 'Mirror shine finish' },
      { icon: '🧹', text: 'Machine scrubbing' },
      { icon: '🏠', text: 'All floor types' },
      { icon: '⚡', text: 'Fast results' },
    ],
  },
  {
    icon: '🏢',
    name: 'Office Cleaning',
    desc: 'Complete commercial and office cleaning services keeping your workspace pristine and productive.',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=85&auto=format&fit=crop',
    fullDesc: 'Our Office Cleaning service keeps your commercial workspace clean, hygienic and professional. We handle all areas including workstations, meeting rooms, restrooms, reception areas and common spaces — scheduled at your convenience.',
    duration: '2–6 hours',
    team: '2–4 professionals',
    features: [
      'Workstation & desk cleaning', 'Meeting room sanitization',
      'Restroom deep cleaning', 'Reception area cleaning',
      'Floor vacuuming & mopping', 'Pantry & break room cleaning',
      'Glass & window wiping', 'Waste bin management',
    ],
    benefits: [
      { icon: '📅', text: 'Flexible scheduling' },
      { icon: '🏢', text: 'All office sizes' },
      { icon: '🤝', text: 'Weekly contracts' },
      { icon: '✅', text: 'Trained staff' },
    ],
  },
  {
    icon: '🪟',
    name: 'Window Cleaning',
    desc: 'Crystal-clear window cleaning for homes and offices using streak-free, eco-safe solutions.',
    img: 'https://images.unsplash.com/photo-1421940943431-d392fcc1079f?w=500&q=85&auto=format&fit=crop',
    fullDesc: 'Our Window Cleaning service delivers streak-free, crystal-clear results for all types of windows, glass doors and glass partitions. We use professional squeegees and eco-safe solutions to remove dust, grime, water stains and fingerprints.',
    duration: '1–3 hours',
    team: '1–2 professionals',
    features: [
      'Interior & exterior window cleaning', 'Glass door cleaning',
      'Streak-free finish', 'Frame & sill cleaning',
      'Water stain removal', 'Glass partition cleaning',
      'Balcony glass cleaning', 'High-rise available on request',
    ],
    benefits: [
      { icon: '🪟', text: 'Streak-free' },
      { icon: '🌿', text: 'Eco-safe solutions' },
      { icon: '☀️', text: 'More natural light' },
      { icon: '🏠', text: 'Home & office' },
    ],
  },
  {
    icon: '📦',
    name: 'Move-In/Out Cleaning',
    desc: 'Complete move-in or move-out cleaning to ensure your property is spotless for new occupants.',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=85&auto=format&fit=crop',
    fullDesc: 'Our Move-In/Move-Out Cleaning service provides a comprehensive clean of your property before you move in or after you vacate. We ensure the property is spotless, hygienic and ready for the next occupant — helping you secure your deposit.',
    duration: '4–8 hours',
    team: '2–4 professionals',
    features: [
      'Full property deep clean', 'Inside cabinet & drawer cleaning',
      'All bathrooms & kitchens', 'Wall marks & scuff removal',
      'Window & glass cleaning', 'All floor types cleaned',
      'Balcony & terrace cleaning', 'Final inspection walkthrough',
    ],
    benefits: [
      { icon: '🔑', text: 'Deposit recovery' },
      { icon: '📋', text: 'Checklist-based' },
      { icon: '⚡', text: 'Same-day available' },
      { icon: '💯', text: 'Guaranteed result' },
    ],
  },
];

export default function Services() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services__header">
          <span className="section-chip">Our Services</span>
          <h2 className="section-title">Professional Cleaning Solutions</h2>
          <p className="section-sub">
            From homes to offices, we deliver spotless results with eco-friendly products and trained professionals.
            <br /><span className="services__hint">👆 Click any service to see full details</span>
          </p>
        </div>

        <div className="services__grid">
          {services.map((s, i) => (
            <div
              className="service-card"
              key={i}
              onClick={() => setSelected(s)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelected(s)}
              aria-label={`View details for ${s.name}`}
            >
              <div className="service-card__img-wrap">
                <img
                  src={s.img}
                  alt={s.name}
                  className="service-card__img"
                  loading="lazy"
                />
                <span className="service-card__badge">{s.icon}</span>
                {/* Hover overlay */}
                <div className="service-card__overlay">
                  <span>View Details</span>
                </div>
              </div>
              <div className="service-card__body">
                <h3 className="service-card__name">{s.name}</h3>
                <p className="service-card__desc">{s.desc}</p>
                <button
                  className="service-card__btn"
                  onClick={(e) => { e.stopPropagation(); setSelected(s); }}
                >
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <ServiceModal
          service={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
