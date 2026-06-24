import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-brand">
              <span className="nav-logo-mark"><i data-lucide="paintbrush"></i></span>
              <strong>Splash of Colour</strong>
            </div>
            <p>Fully qualified, fully insured painting and decorating across Plymouth and the South West. Professional, honest, reliable.</p>
            <div className="footer-social">
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i data-lucide="instagram"></i></a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i data-lucide="facebook"></i></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Pages</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/reviews">Reviews</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Working Hours</h4>
            <ul>
              <li>Mon – Sat: 8:00am – 8:00pm</li>
              <li>Sunday: 8:00am – 2:00pm</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Get in Touch</h4>
            <ul className="footer-contact">
              <li><i data-lucide="phone"></i> <a href="tel:07950582891">07950 582891</a></li>
              <li><i data-lucide="mail"></i> <a href="mailto:hello@splashofcolour.co.uk">hello@splashofcolour.co.uk</a></li>
              <li><i data-lucide="map-pin"></i> Plymouth, Devon, PL3 6RZ</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Splash of Colour · Plymouth, Devon</p>
        </div>
      </div>
    </footer>
  );
}
