'use client';

import Link from 'next/link';

/**
 * Navbar — converted from the original HTML header.
 *
 * Drop-down menus and the mobile nav are driven by SlickNav + custom JS
 * loaded in app/layout.js (jquery.slicknav.js + function.js).
 * No React state is needed here; the existing JS handles all interactions.
 */

export default function Navbar() {
  return (
    <>
      {/* ───── Topbar ───── */}
      <div className="topbar">
        <div className="container">
          <div className="row align-items-center">

            {/* Contact info */}
            <div className="col-lg-7 col-md-6">
              <div className="topbar-contact-info">
                <ul>
                  <li>
                    <img src="/assets/images/icon-phone-white.svg" alt="" />
                    <a href="tel:123456789">+(123) 456-789</a>
                  </li>
                  <li>
                    <img src="/assets/images/icon-mail-white.svg" alt="" />
                    <a href="mailto:info@domainname.com">info@domainname.com</a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Social links */}
            <div className="col-lg-5 col-md-6">
              <div className="topbar-social-links">
                <ul>
                  <li>
                    <a href="#">
                      <i className="fa-brands fa-instagram"></i>Instagram
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="fa-brands fa-facebook-f"></i>Facebook
                    </a>
                  </li>
                
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
      {/* ───── Topbar End ───── */}

      {/* ───── Header ───── */}
      <header className="main-header">
        <div className="header-sticky">
          <nav className="navbar navbar-expand-lg">
            <div className="container">

              {/* Logo */}
              <Link className="navbar-brand" href="/">
                <img src="/assets/images/logo.svg" alt="Logo" />
              </Link>

              {/* ── Main Menu ── */}
              <div className="collapse navbar-collapse main-menu">
                <div className="nav-menu-wrapper">
                  <ul className="navbar-nav mr-auto" id="menu">

                    <li className="nav-item">
                      <Link className="nav-link" href="/">Home</Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" href="/about">About Us</Link>
                    </li>

                    {/* Services — dropdown handled by SlickNav JS */}
                    <li className="nav-item submenu">
                      <a className="nav-link" href="#">Services</a>
                      <ul>
                        <li className="nav-item">
                          <Link className="nav-link" href="/services/residential-architecture">Residential Architecture</Link>
                        </li>
                        <li className="nav-item">
                          <Link className="nav-link" href="/services/commercial-architecture">Commercial Architecture</Link>
                        </li>
                        <li className="nav-item">
                          <Link className="nav-link" href="/services/interior-design-styling">Interior Design &amp; Styling</Link>
                        </li>
                        <li className="nav-item">
                          <Link className="nav-link" href="/services/3d-visualization">3D Visualization</Link>
                        </li>
                        <li className="nav-item">
                          <Link className="nav-link" href="/services/renovation-remodeling">Renovation &amp; Remodeling</Link>
                        </li>
                        <li className="nav-item">
                          <Link className="nav-link" href="/services/landscape-design">Landscape Design</Link>
                        </li>
                      </ul>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" href="/projects">Our Projects</Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" href="/testimonials">Testimonials</Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" href="/contact">Contact Us</Link>
                    </li>

                  </ul>
                </div>

                {/* CTA Button */}
                <div className="header-btn">
                  <Link href="/contact" className="btn-default">Contact Us</Link>
                </div>
              </div>
              {/* ── Main Menu End ── */}

              {/* Mobile toggle — populated by SlickNav JS at runtime */}
              <div className="navbar-toggle"></div>

            </div>
          </nav>

          {/* Mobile menu container — SlickNav injects the responsive nav here */}
          <div className="responsive-menu"></div>
        </div>
      </header>
      {/* ───── Header End ───── */}
    </>
  );
}
