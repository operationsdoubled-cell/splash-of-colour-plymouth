import Link from 'next/link';

export const metadata = {
  title: "Gallery | Splash of Colour",
  description: "Gallery of decorating work by Splash of Colour. Real jobs across Plymouth and the South West.",
};

const photos = [
  {
    src: '/images/IMG_1787.jpg',
    alt: 'Elegant living room with grasscloth wallpaper, wainscoting and white woodwork',
    label: 'Living Room',
    detail: 'Grasscloth wallpaper, wainscoting and white painted woodwork',
    tall: false,
  },
  {
    src: '/images/IMG_1789.jpg',
    alt: 'Clean white hallway with painted panelled doors and brass handles',
    label: 'Hallway & Doors',
    detail: 'White painted doors, skirting and ceiling throughout',
    tall: true,
  },
  {
    src: '/images/IMG_1790.jpg',
    alt: 'Sophisticated living room with painted built-in TV unit and grey walls',
    label: 'Living Room Feature',
    detail: 'Painted built-in cabinetry, grey walls and coving',
    tall: false,
  },
  {
    src: '/images/IMG_1792.jpg',
    alt: 'Crisp white painted staircase with brass handrail brackets',
    label: 'Staircase',
    detail: 'Full staircase repaint in brilliant white gloss',
    tall: true,
  },
  {
    src: '/images/IMG_1791.jpg',
    alt: 'Loft room with dramatic navy blue feature wall and Velux window',
    label: 'Loft Room',
    detail: 'Navy blue feature walls and white woodwork throughout',
    tall: true,
  },
  {
    src: '/images/IMG_1788.jpg',
    alt: 'Modern kitchen with freshly painted black gloss units and white walls',
    label: 'Kitchen',
    detail: 'Walls, ceiling and painted kitchen unit refresh',
    tall: false,
  },
];

export default function GalleryPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: "url('/images/IMG_1787.jpg')", backgroundPosition: 'center 40%' }}></div>
        <div className="container">
          <span className="eyebrow center" data-animate>Our Work</span>
          <h1 data-animate data-delay="1">Rooms we are proud of</h1>
          <p data-animate data-delay="2">Real jobs, real homes. Every photo is work completed by Splash of Colour across Plymouth and the South West.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {photos.map((p, i) => (
              <div
                key={i}
                className={p.tall ? 'gallery-item tall' : 'gallery-item'}
                data-full={p.src}
                data-animate="scale"
                data-delay={String((i % 4) + 1)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} loading={i < 4 ? 'eager' : 'lazy'} />
                <div className="overlay">
                  <span>
                    <i data-lucide="maximize-2"></i>
                    <span>
                      <strong style={{ display: 'block', fontSize: '0.9rem' }}>{p.label}</strong>
                      <span style={{ fontWeight: 400, opacity: 0.85, fontSize: '0.78rem' }}>{p.detail}</span>
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta section">
        <div className="container">
          <h2 data-animate>Like what you see?</h2>
          <p data-animate data-delay="1">Get in touch to talk about what we can do for your home.</p>
          <div className="cta-actions" data-animate data-delay="2">
            <a href="tel:07950582891" className="btn btn-ghost"><i data-lucide="phone"></i> 07950 582891</a>
            <Link href="/contact" className="btn btn-brass">Request a Quote <i data-lucide="arrow-right"></i></Link>
          </div>
        </div>
      </section>
    </>
  );
}
