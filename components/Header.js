import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <nav className="nav-inner">
          <Link className="nav-logo" href="/">
            <span className="nav-logo-mark"><i data-lucide="paintbrush"></i></span>
            <span className="nav-logo-text">
              <strong>Splash of Colour</strong>
              <span>Decorating · Plymouth, Devon</span>
            </span>
          </Link>
          <button className="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
          <ul className="nav-links" id="navLinks">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/reviews">Reviews</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link className="btn-book" href="/contact#quote">Get a Quote</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
