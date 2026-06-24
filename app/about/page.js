import Link from 'next/link';

export const metadata = {
  title: "About | Splash of Colour",
  description: "Meet Steve and the Splash of Colour team. Fully qualified, fully insured decorators based in Plymouth, Devon with over 11 years experience.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: "url('/images/IMG_1790.jpg')", backgroundPosition: 'center 40%' }}></div>
        <div className="container">
          <span className="eyebrow center" data-animate>About Us</span>
          <h1 data-animate data-delay="1">The team behind the work</h1>
          <p data-animate data-delay="2">Qualified, insured and genuinely proud of every room we leave behind.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split-media placeholder" data-animate="left">
              <i data-lucide="paintbrush"></i>
              <div className="badge"><strong>11+ yrs</strong><span>decorating across the South West</span></div>
            </div>
            <div data-animate="right">
              <span className="eyebrow">Meet the Team</span>
              <h2 style={{ marginBottom: '24px' }}>Hi, I&apos;m Steve</h2>
              <div className="tiles">
                <div className="text-tile" data-animate data-delay="1">
                  <span className="tile-tag"><i data-lucide="paintbrush"></i> How it started</span>
                  <p>I started Splash of Colour over eleven years ago with one simple goal: to do the job properly and treat every customer&apos;s home with the same care I&apos;d want for my own. That hasn&apos;t changed.</p>
                </div>
                <div className="text-tile" data-animate data-delay="2">
                  <span className="tile-tag"><i data-lucide="users"></i> The team</span>
                  <p>These days it&apos;s me and James, and we work as a tight unit. Fully qualified, fully insured and thorough in everything we do. Interior, exterior, wallpapering, commercial, listed buildings. We cover the lot.</p>
                </div>
                <div className="text-tile feature-tile" data-animate data-delay="3">
                  <span className="tile-tag"><i data-lucide="heart-handshake"></i> Our promise</span>
                  <p>We listen first. We plan the job with you, not around you. And we don&apos;t consider a job done until you&apos;re completely happy with the result. Portfolio and references available any time you ask.</p>
                  <p style={{ marginTop: '12px' }}><strong>Steve</strong></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream-deep">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow center" data-animate>What We Stand For</span>
            <h2 data-animate data-delay="1">Values that guide every job</h2>
          </div>
          <div className="grid grid-4">
            <div className="value-card" data-animate data-delay="1">
              <div className="card-icon"><i data-lucide="award"></i></div>
              <h3>Quality Always</h3>
              <p>From a single room to a full commercial fit-out, the standard of finish is the same every time.</p>
            </div>
            <div className="value-card" data-animate data-delay="2">
              <div className="card-icon"><i data-lucide="ear"></i></div>
              <h3>We Listen</h3>
              <p>We take time to understand exactly what you want before we start. No assumptions, no surprises.</p>
            </div>
            <div className="value-card" data-animate data-delay="3">
              <div className="card-icon"><i data-lucide="clock"></i></div>
              <h3>Reliable</h3>
              <p>We turn up on time, work to agreed timescales and keep you informed throughout.</p>
            </div>
            <div className="value-card" data-animate data-delay="4">
              <div className="card-icon"><i data-lucide="shield-check"></i></div>
              <h3>Fully Covered</h3>
              <p>Fully qualified and fully insured. You&apos;re protected, and so is your property.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center" style={{ maxWidth: '680px' }}>
          <span className="eyebrow center" data-animate>Where We Work</span>
          <h2 data-animate data-delay="1">Plymouth &amp; the South West</h2>
          <p className="lead" data-animate data-delay="2">We are based in <strong>Plymouth, Devon (PL3 6RZ)</strong> and cover the wider South West. Not sure if we reach you? Give us a quick call and we&apos;ll let you know straight away.</p>
          <div data-animate data-delay="3" style={{ marginTop: '24px' }}>
            <Link href="/contact" className="btn btn-dark">Get in Touch <i data-lucide="arrow-right"></i></Link>
          </div>
        </div>
      </section>

      <section className="cta section">
        <div className="container">
          <h2 data-animate>Let&apos;s talk about your decorating</h2>
          <p data-animate data-delay="1">Get in touch for a free, no-obligation quote.</p>
          <div className="cta-actions" data-animate data-delay="2">
            <a href="tel:07950582891" className="btn btn-ghost"><i data-lucide="phone"></i> 07950 582891</a>
            <Link href="/contact" className="btn btn-brass">Contact Us <i data-lucide="arrow-right"></i></Link>
          </div>
        </div>
      </section>
    </>
  );
}
