import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container">
          <div className="hero-inner">
            <span className="eyebrow" data-animate>Plymouth & South West Decorating Specialists</span>
            <h1 data-animate data-delay="1">Rooms finished<br /><em>to be proud of</em></h1>
            <p className="hero-sub" data-animate data-delay="2">Splash of Colour are fully qualified, fully insured decorators based in Plymouth. Interior and exterior painting, wallpapering, specialist finishes and listed building work. Done properly, every time.</p>
            <div className="hero-actions" data-animate data-delay="3">
              <Link href="/contact" className="btn btn-brass">Get a Free Quote <i data-lucide="arrow-right"></i></Link>
              <Link href="/services" className="btn btn-ghost">Our Services</Link>
            </div>
          </div>
        </div>
        <div className="hero-scroll">
          <span className="mouse"></span>
          Scroll
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow center" data-animate>Welcome</span>
            <h2 data-animate data-delay="1">Decorating done with care</h2>
            <p data-animate data-delay="2">We are Steve and the Splash of Colour team. Over a decade of professional decorating across Plymouth and the South West. We take the time to listen, prepare properly and deliver a finish you will be genuinely proud of.</p>
          </div>
          <div className="tiles tiles-2" style={{ marginTop: '8px' }}>
            <div className="text-tile feature-tile" data-animate data-delay="1">
              <span className="tile-tag"><i data-lucide="shield-check"></i> Fully qualified and insured</span>
              <h3>Professionals you can trust</h3>
              <p>Every job is covered by full public liability insurance and carried out by qualified tradespeople. Portfolio and references available on request.</p>
            </div>
            <div className="text-tile feature-tile" data-animate data-delay="2">
              <span className="tile-tag"><i data-lucide="check-check"></i> One call does it all</span>
              <h3>Interior to exterior, we cover it</h3>
              <p>From a single room to a full house, commercial premises to listed buildings. We handle every aspect of the job so you only need one number.</p>
            </div>
          </div>
        </div>
        <div className="stats section-tight">
          <div className="container">
            <div className="stats-grid">
              <div data-animate data-delay="1">
                <div className="stat-num"><span data-count="11">0</span><span className="suffix">+</span></div>
                <div className="stat-label">Years Trading</div>
              </div>
              <div data-animate data-delay="2">
                <div className="stat-num"><span data-count="5">0</span><span className="suffix">★</span></div>
                <div className="stat-label">Star Rating</div>
              </div>
              <div data-animate data-delay="3">
                <div className="stat-num"><span data-count="100">0</span><span className="suffix">%</span></div>
                <div className="stat-label">Fully Insured</div>
              </div>
              <div data-animate data-delay="4">
                <div className="stat-num"><span data-count="6">0</span></div>
                <div className="stat-label">Core Services</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream-deep">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow center" data-animate>What We Do</span>
            <h2 data-animate data-delay="1">A complete decorating service</h2>
            <p data-animate data-delay="2">From a one-room refresh to complex commercial and heritage projects across Plymouth and the South West.</p>
          </div>
          <div className="grid grid-3">
            <div className="card" data-animate data-delay="1">
              <div className="card-icon"><i data-lucide="paintbrush"></i></div>
              <h3>Interior Painting</h3>
              <p>Walls, ceilings, woodwork, cornices. Clean prep, quality materials and a finish that lasts.</p>
            </div>
            <div className="card" data-animate data-delay="2">
              <div className="card-icon"><i data-lucide="home"></i></div>
              <h3>Exterior Painting</h3>
              <p>Render, timber, soffits and fascias. Properly prepared and painted to withstand the South West weather.</p>
            </div>
            <div className="card" data-animate data-delay="3">
              <div className="card-icon"><i data-lucide="layers"></i></div>
              <h3>Wallpapering</h3>
              <p>Lining paper, feature walls, bespoke wallcoverings. Hung straight, matched perfectly, every time.</p>
            </div>
            <div className="card" data-animate data-delay="1">
              <div className="card-icon"><i data-lucide="hammer"></i></div>
              <h3>Repairs & Prep</h3>
              <p>Filling, sanding, patching and surface repair. We get walls right before anything goes on them.</p>
            </div>
            <div className="card" data-animate data-delay="2">
              <div className="card-icon"><i data-lucide="building-2"></i></div>
              <h3>Commercial Work</h3>
              <p>Schools, surgeries, offices and insurance work. Reliable, tidy and worked around your schedule.</p>
            </div>
            <div className="card" data-animate data-delay="3">
              <div className="card-icon"><i data-lucide="landmark"></i></div>
              <h3>Listed Buildings</h3>
              <p>Specialist restoration and decoration of listed and heritage buildings with appropriate materials and care.</p>
            </div>
          </div>
          <div className="text-center" style={{ marginTop: '46px' }} data-animate>
            <Link href="/services" className="btn btn-dark">View All Services <i data-lucide="arrow-right"></i></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow center" data-animate>Why Splash of Colour</span>
            <h2 data-animate data-delay="1">The difference is in the detail</h2>
          </div>
          <div className="grid grid-4">
            <div className="feature" data-animate data-delay="1">
              <div className="feature-icon"><i data-lucide="award"></i></div>
              <h3>Quality Finish</h3>
              <p>Every job gets the same thorough prep and careful application. No shortcuts.</p>
            </div>
            <div className="feature" data-animate data-delay="2">
              <div className="feature-icon"><i data-lucide="ear"></i></div>
              <h3>We Listen</h3>
              <p>We take the time to understand exactly what you want before we pick up a brush.</p>
            </div>
            <div className="feature" data-animate data-delay="3">
              <div className="feature-icon"><i data-lucide="map-pin"></i></div>
              <h3>Local to Plymouth</h3>
              <p>Based in Plymouth, covering Devon and the wider South West.</p>
            </div>
            <div className="feature" data-animate data-delay="4">
              <div className="feature-icon"><i data-lucide="shield-check"></i></div>
              <h3>Fully Insured</h3>
              <p>Fully qualified and covered. References and portfolio available on request.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta section">
        <div className="container">
          <h2 data-animate>Ready to get started?</h2>
          <p data-animate data-delay="1">Get in touch today for a free, no-obligation quote.</p>
          <div className="cta-actions" data-animate data-delay="2">
            <a href="tel:07950582891" className="btn btn-ghost"><i data-lucide="phone"></i> 07950 582891</a>
            <Link href="/contact" className="btn btn-brass">Request a Quote <i data-lucide="arrow-right"></i></Link>
          </div>
        </div>
      </section>
    </>
  );
}
