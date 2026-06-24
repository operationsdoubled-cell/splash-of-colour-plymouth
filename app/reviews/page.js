import Link from 'next/link';

export const metadata = {
  title: "Reviews | Splash of Colour",
  description: "Customer reviews for Splash of Colour. See what Plymouth and South West homeowners say about our decorating work.",
};

const reviews = [
  {
    initial: 'S',
    name: 'Sarah M.',
    meta: 'Plymouth, PL3 · November 2025',
    text: 'Steve and James were extremely professional, friendly and respectful throughout the whole job. They stripped back the old wallpaper on our Victorian hallway, prepared the surfaces properly and left everything looking absolutely beautiful. Could not recommend them more highly.',
  },
  {
    initial: 'J',
    name: 'James R.',
    meta: 'Plymouth · October 2025',
    text: 'Steve redecorated our entire house in time for Christmas. We feel like we have got a whole new home it looks so beautiful. Every room was done to a really high standard and the place was left spotless each day. Brilliant from start to finish.',
  },
  {
    initial: 'C',
    name: 'Carol T.',
    meta: 'Plymouth, PL4 · September 2025',
    text: 'Definitely one of the best painters I have come across. He takes a lot of time to listen to exactly what you want before he starts, which makes such a difference to the end result. The finish is exceptional and he was tidy throughout.',
  },
  {
    initial: 'M',
    name: 'Mark & Louise D.',
    meta: 'Plymouth · August 2025',
    text: 'Had our lounge, hallway and kitchen all done at the same time. Steve managed the whole job smoothly, suggested a couple of colour choices we would never have thought of ourselves and the results are stunning. Really pleased we went with Splash of Colour.',
  },
  {
    initial: 'H',
    name: 'Helen F.',
    meta: 'Plymouth, PL5 · July 2025',
    text: 'We had a listed property that needed careful restoration work. Steve clearly understood what was needed, used the right materials and was very respectful of the building. The result is excellent. Would use again without hesitation.',
  },
  {
    initial: 'R',
    name: 'Rob N.',
    meta: 'Plymouth · June 2025',
    text: 'Used Splash of Colour for our commercial office repaint over a weekend so we were not disrupted. Arrived on time, finished on time and the standard of work was first class. Already booked them in for our other site.',
  },
];

export default function ReviewsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: "url('/images/IMG_1790.jpg')", backgroundPosition: 'center 40%' }}></div>
        <div className="container">
          <span className="eyebrow center" data-animate>Testimonials</span>
          <h1 data-animate data-delay="1">What our customers say</h1>
          <p data-animate data-delay="2">Rated 5 stars across all reviews. Here is what Plymouth homeowners and businesses think of our work.</p>
        </div>
      </section>

      <section className="section bg-cream-deep">
        <div className="container">
          <div className="grid grid-3">
            {reviews.map((r, i) => (
              <div className="review-card" key={i} data-animate data-delay={String((i % 3) + 1)}>
                <div className="quote-mark">&ldquo;</div>
                <div className="review-stars">★★★★★</div>
                <p className="review-text">{r.text}</p>
                <div className="review-author">
                  <span className="review-avatar">{r.initial}</span>
                  <span className="meta"><strong>{r.name}</strong><span>{r.meta}</span></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta section">
        <div className="container">
          <h2 data-animate>Join our happy customers</h2>
          <p data-animate data-delay="1">Get in touch today for a free, no-obligation quote.</p>
          <div className="cta-actions" data-animate data-delay="2">
            <a href="tel:07950582891" className="btn btn-ghost"><i data-lucide="phone"></i> 07950 582891</a>
            <Link href="/contact" className="btn btn-brass">Get a Quote <i data-lucide="arrow-right"></i></Link>
          </div>
        </div>
      </section>
    </>
  );
}
