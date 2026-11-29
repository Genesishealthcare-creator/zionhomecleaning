import './Gallery.css';
import kitchenAfterImg from '../assets/kitchen cleaning.jpeg';
import bathroomAfterImg from '../assets/Professional Bathroom Cleaning Service.png';

const pairs = [
  {
    room: 'Kitchen',
    // Before: messy/dirty kitchen
    before: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=85&auto=format&fit=crop',
    // After: our branded kitchen cleaning photo
    after: null, // kitchenAfterImg
  },
  {
    room: 'Bathroom',
    // Before: basic bathroom
    before: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&q=85&auto=format&fit=crop',
    // After: our branded bathroom cleaning photo
    after: null, // bathroomAfterImg
  },
  {
    room: 'Living Room',
    // Before: cluttered/dull living room
    before: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=85&auto=format&fit=crop',
    // After: bright clean living room
    after: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=85&auto=format&fit=crop',
  },
  {
    room: 'Office Space',
    // Before: empty plain office
    before: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=85&auto=format&fit=crop',
    // After: clean bright modern office
    after: 'https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=500&q=85&auto=format&fit=crop',
  },
];

export default function Gallery() {
  const getImg = (pair, type) => {
    if (type === 'after') {
      if (pair.room === 'Kitchen') return kitchenAfterImg;
      if (pair.room === 'Bathroom') return bathroomAfterImg;
      return pair.after;
    }
    return pair.before;
  };

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="gallery__header">
          <span className="section-chip">Our Work</span>
          <h2 className="section-title">Before &amp; After Gallery</h2>
          <p className="section-sub gallery__sub">
            See the Zion difference — real results from real homes and offices in Visakhapatnam.
          </p>
        </div>
        <div className="gallery__grid">
          {pairs.map((pair, i) => (
            <div className="gallery__pair" key={i}>
              <div className="gallery__pair-label">{pair.room}</div>
              <div className="gallery__pair-imgs">
                <div className="gallery__img-wrap">
                  <img
                    src={getImg(pair, 'before')}
                    alt={`${pair.room} before cleaning`}
                    className="gallery__img"
                    loading="lazy"
                  />
                  <span className="gallery__tag gallery__tag--before">Before</span>
                </div>
                <div className="gallery__img-wrap">
                  <img
                    src={getImg(pair, 'after')}
                    alt={`${pair.room} after cleaning by Zion`}
                    className="gallery__img"
                    loading="lazy"
                  />
                  <span className="gallery__tag gallery__tag--after">After</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
