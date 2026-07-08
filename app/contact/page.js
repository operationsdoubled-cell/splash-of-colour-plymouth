export const metadata = {
  title: "Contact | Splash of Colour",
  description: "Contact Splash of Colour in Plymouth, Devon. Call, email or fill in our enquiry form for a free quote.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: "url('/images/IMG_1792.jpg')", backgroundPosition: 'center 30%' }}></div>
        <div className="container">
          <span className="eyebrow center" data-animate>Get in Touch</span>
          <h1 data-animate data-delay="1">Let&apos;s talk about your decorating</h1>
          <p data-animate data-delay="2">Call us, send a message or use the form below. We would love to hear from you.</p>
        </div>
      </section>

      <section className="section" id="quote">
        <div className="container">
          <div className="contact-grid">

            <div data-animate="left">
              <span className="eyebrow">Contact Details</span>
              <h2 style={{ marginBottom: '24px' }}>Reach us directly</h2>

              <div className="contact-detail">
                <div className="ci"><i data-lucide="phone"></i></div>
                <div><strong>Phone</strong><p><a href="tel:07950582891">07950 582891</a></p></div>
              </div>
              <div className="contact-detail">
                <div className="ci"><i data-lucide="mail"></i></div>
                <div><strong>Email</strong><p><a href="mailto:hello@splashofcolour.co.uk">hello@splashofcolour.co.uk</a></p></div>
              </div>
              <div className="contact-detail">
                <div className="ci"><i data-lucide="map-pin"></i></div>
                <div><strong>Based In</strong><p>Plymouth, Devon, PL3 6RZ<br />Covering the wider South West</p></div>
              </div>
              <div className="contact-detail">
                <div className="ci"><i data-lucide="clock"></i></div>
                <div><strong>Working Hours</strong><p>Mon – Sat: 8:00am – 8:00pm<br />Sunday: 8:00am – 2:00pm</p></div>
              </div>
            </div>

            <div data-animate="right">
              <div className="contact-form">
                <h3 style={{ marginBottom: '24px' }}>Send us a message</h3>
                <form action="#" method="POST" id="contactForm">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Your Name *</label>
                      <input type="text" id="name" name="name" required placeholder="Jane Smith" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>
                      <input type="tel" id="phone" name="phone" placeholder="07700 900000" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input type="email" id="email" name="email" required placeholder="jane@example.com" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Service Interested In</label>
                    <select id="service" name="service" defaultValue="">
                      <option value="">Please select</option>
                      <option>Interior Painting</option>
                      <option>Exterior Painting</option>
                      <option>Wallpapering &amp; Wallcoverings</option>
                      <option>Repairs &amp; Surface Preparation</option>
                      <option>Commercial Work</option>
                      <option>Listed Building Restoration</option>
                      <option>Full House Redecoration</option>
                      <option>General Enquiry</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea id="message" name="message" required placeholder="Tell us about the job. Rooms involved, any prep needed, rough timescale..."></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Send Message <i data-lucide="send"></i></button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="map-frame" data-animate>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2529.7!2d-4.1347716!3d50.3773411!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x486cecfbd5e7709d%3A0x32cf213b4e3f69e8!2sSplash%20Of%20Colour!5e0!3m2!1sen!2suk!4v1720368000000!5m2!1sen!2suk"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Splash of Colour Plymouth location"
            />
          </div>
        </div>
      </section>
    </>
  );
}
