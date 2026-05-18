/**
 * Footer — global footer component.
 * Purely presentational — no client-side React state needed.
 */

export default function Footer() {
  return (
    <footer className="main-footer dark-section">
      <div className="container">

        {/* ── Footer Header ── */}
        <div className="footer-header">
          <div className="row align-items-center">

            {/* Logo + description */}
            <div className="col-xl-9">
              <div className="about-footer">
                <div className="footer-logo">
                  <img src="/assets/images/logo.svg" alt="Luxine" />
                </div>
                <div className="about-footer-content">
                  <p>
                  Follow us for interior inspiration, space transformations, and everyday design ideas that feel timeless and personal. 
                    
                  </p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="col-xl-3">
              <div className="footer-social-links">
                <ul>
                  <li>
                    <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                  </li>
                 
                  <li>
                    <a href="#"><i className="fa-brands fa-instagram"></i></a>
                  </li>
                  <li>
                    <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
        {/* ── Footer Header End ── */}

        <div className="row">

          {/* Newsletter column */}
          <div className="col-xl-4">
            <div className="footer-newsletter-box">
              <h3> Disclaimer : </h3>
              <p>
              The information, designs, and visual content presented on this website are intended for general informational and creative presentation purposes only. Project outcomes, visuals, materials, and timelines may vary depending on site conditions, project scope, and execution requirements.
              </p>
            </div>
          </div>

          {/* Footer links */}
          <div className="col-xl-8">
            <div className="footer-links-box">

              {/* Quick Links */}
              <div className="footer-links">
                <h3>Quick Links</h3>
                <ul>
                  <li><a href="/">Home</a></li>
                  <li><a href="/about">About us</a></li>
                  <li><a href="/projects">Our Projects</a></li>
                  <li><a href="/contact">Contact Us</a></li>
                </ul>
              </div>

              {/* Our Services */}
              <div className="footer-links">
                <h3>Our Services</h3>
                <ul>
                <li><a href="/services/residential-architecture">Residential Architecture</a></li>
                <li><a href="/services/commercial-architecture"> Commercial Architecture </a></li>
                 <li><a href="/services/interior-design-styling"> Interior Design & Styling </a></li>
                  <li><a href="/services/3d-visualization">3D Visualization</a></li>
                  <li><a href="/services/renovation-remodeling">Renovation & Remodeling</a></li>
                   <li><a href="/services/landscape-design">Landscape Design</a></li>
                </ul>
              </div>

              {/* Get In Touch */}
              <div className="footer-links footer-contact-links">
                <h3>Get In Touch</h3>
                <div className="footer-contact-list">

                  <div className="footer-contact-item">
                    <div className="icon-box">
                      <img src="/assets/images/icon-mail-white.svg" alt="" />
                    </div>
                    <div className="footer-contact-content">
                      <h3>E-mail Us</h3>
                      <p>
                        <a href="mailto:info@domainname.com">info@domainname.com</a>
                      </p>
                    </div>
                  </div>

                  <div className="footer-contact-item">
                    <div className="icon-box">
                      <img src="/assets/images/icon-phone-white.svg" alt="" />
                    </div>
                    <div className="footer-contact-content">
                      <h3>Urgent Inquiries</h3>
                      <p>
                        <a href="tel:123456789">+(123)456-789</a>
                      </p>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

          {/* Copyright bar */}
          <div className="col-lg-12">
            <div className="footer-copyright">
              <div className="footer-copyright-text">
                <p>Copyright &copy; 2025 All Rights Reserved.{' '}
                  <a
                    href="https://techomatrix.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'inherit', textDecoration: 'none' }}
                  >
                    Developed By TechoMatrix
                  </a>
                </p>
              </div>
              <div className="footer-privacy-policy">
                <ul>
                  <li><a href="/privacy-policy">Privacy Policy</a></li>
                  <li><a href="/terms-conditions">Terms &amp; Conditions</a></li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
