import Link from 'next/link';

export const metadata = {
  title: "Services | Splash of Colour",
  description: "Decorating services in Plymouth and the South West. Interior and exterior painting, wallpapering, repairs, commercial work and listed building restoration.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: "url('/images/IMG_1787.jpg')", backgroundPosition: 'center 40%' }}></div>
        <div className="container">
          <span className="eyebrow center" data-animate>Our Services</span>
          <h1 data-animate data-delay="1">Everything your home needs</h1>
          <p data-animate data-delay="2">Interior to exterior, residential to commercial. Here is how we can help.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">

          <div className="service-row" data-animate>
            <div className="num">01</div>
            <div>
              <h3>Interior Painting &amp; Decorating</h3>
              <p>A fresh coat changes everything. We prep properly first: filling, sanding, priming. Then we paint carefully so the finish is clean and even. Walls, ceilings, hallways, bedrooms, living rooms. Want eggshell on the woodwork and flat on the walls? No problem. We will help you pick the right finishes if you are not sure.</p>
            </div>
            <div className="chev"><i data-lucide="paintbrush"></i></div>
          </div>

          <div className="service-row" data-animate>
            <div className="num">02</div>
            <div>
              <h3>Exterior Painting</h3>
              <p>The South West weather is hard on paintwork. We use the right exterior paints and primers for every surface whether that is render, pebbledash, timber cladding, soffits or fascias. Prep is everything: we clean down, fill cracks and spot-treat problem areas before any top coat goes on. Done right, it holds for years.</p>
            </div>
            <div className="chev"><i data-lucide="home"></i></div>
          </div>

          <div className="service-row" data-animate>
            <div className="num">03</div>
            <div>
              <h3>Wallpapering &amp; Wallcoverings</h3>
              <p>Good papering takes real patience: getting drops lined up, patterns matched, edges neat. We have done it hundreds of times, from full-room lining paper to intricate feature walls and bespoke wallcoverings. Hung straight, trimmed cleanly, no bubbles or lifted seams. Already chosen your paper? We will hang it. Still deciding? We are happy to advise.</p>
            </div>
            <div className="chev"><i data-lucide="layers"></i></div>
          </div>

          <div className="service-row" data-animate>
            <div className="num">04</div>
            <div>
              <h3>Repairs &amp; Surface Preparation</h3>
              <p>A great finish starts with a great surface. We skim over rough or damaged plaster, fill cracks and holes, sand back and seal before any paint or paper goes on. If your walls have been knocked about by building work or just need some love before redecorating, we will get them ready properly.</p>
            </div>
            <div className="chev"><i data-lucide="hammer"></i></div>
          </div>

          <div className="service-row" data-animate>
            <div className="num">05</div>
            <div>
              <h3>Commercial Work</h3>
              <p>We work regularly with insurance companies, schools, hospitals and surgeries across the Plymouth area. We understand the need to work quickly, tidily and around your schedule. Maintenance contracts available for commercial clients who need ongoing decorating support.</p>
            </div>
            <div className="chev"><i data-lucide="building-2"></i></div>
          </div>

          <div className="service-row" data-animate>
            <div className="num">06</div>
            <div>
              <h3>Listed Building Restoration</h3>
              <p>Heritage and listed properties need specialist knowledge, the right materials and a careful hand. We have extensive experience working on listed buildings across Devon, using appropriate paints and techniques to preserve the character of the property while bringing it back to its best.</p>
            </div>
            <div className="chev"><i data-lucide="landmark"></i></div>
          </div>

        </div>
      </section>

      <section className="cta section">
        <div className="container">
          <h2 data-animate>Not sure what you need?</h2>
          <p data-animate data-delay="1">Give us a call and we will pop round, have a look and recommend the best approach.</p>
          <div className="cta-actions" data-animate data-delay="2">
            <a href="tel:07950582891" className="btn btn-ghost"><i data-lucide="phone"></i> 07950 582891</a>
            <Link href="/contact" className="btn btn-brass">Get a Free Quote <i data-lucide="arrow-right"></i></Link>
          </div>
        </div>
      </section>
    </>
  );
}
