import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Terms & Conditions - Luxine Architecture & Interior Design',
  description:
    'Read the Luxine terms and conditions governing the use of our website and design services.',
};

export default function TermsConditionsPage() {
  return (
    <>
      {/* ─────────────────────────────────────────
          Navbar (Topbar + Header)
      ───────────────────────────────────────── */}
      <Navbar />

      {/* ─────────────────────────────────────────
          Page Header
      ───────────────────────────────────────── */}
      <div className="page-header parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="page-header-box">
                <h1 className="text-anime-style-3" data-cursor="-opaque">
                  Terms &amp; Conditions
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────
          Scrolling Ticker
      ───────────────────────────────────────── */}
      <div className="our-scrolling-ticker">
        <div className="scrolling-ticker-box">
          <div className="scrolling-content">
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Building Design</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Construction</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Renovation &amp; Remodeling</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Commercial Projects</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Interior &amp; Exterior Design</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Renovation &amp; Remodeling</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Building Design</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Construction</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Renovation &amp; Remodeling</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Commercial Projects</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Interior &amp; Exterior Design</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Renovation &amp; Remodeling</span>
          </div>
          <div className="scrolling-content">
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Building Design</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Construction</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Renovation &amp; Remodeling</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Commercial Projects</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Interior &amp; Exterior Design</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Renovation &amp; Remodeling</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Building Design</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Construction</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Renovation &amp; Remodeling</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Commercial Projects</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Interior &amp; Exterior Design</span>
            <span><img src="/assets/images/icon-asterisk-white.svg" alt="" />Renovation &amp; Remodeling</span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────
          Terms & Conditions Content
      ───────────────────────────────────────── */}
      <div className="our-faqs">
        <div className="container">

          {/* Page intro */}
          <div className="row section-row">
            <div className="col-lg-8">
              <div className="section-title">
                <h3 className="wow fadeInUp">Please Read Carefully</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                  Introduction
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                  Welcome to our website. By accessing or using this website and our services, you agree to comply with and be bound by the following Terms &amp; Conditions. Please read them carefully before using our website or engaging with our services.
                </p>
              </div>
            </div>
          </div>

          {/* Terms points */}
          <div className="row">
            <div className="col-lg-8 col-md-10">

              <div className="faq-accordion mb-4 wow fadeInUp">
                <div className="accordion-item" style={{ border: 'none', background: 'transparent' }}>
                  <div className="accordion-body px-0 py-4" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                    <div className="d-flex align-items-baseline gap-4">
                      <span style={{ minWidth: '2.5rem', fontWeight: 700, opacity: 0.35, fontSize: '0.9rem', letterSpacing: '0.05em' }}>01</span>
                      <div>
                        <h3 className="mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Use of Website</h3>
                        <p className="mb-0" style={{ lineHeight: '1.75' }}>This website is intended to provide information about our architecture, interior design, renovation, landscape, and visualization services. You agree to use this website only for lawful purposes and in a manner that does not affect the performance, security, or accessibility of the website.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="faq-accordion mb-4 wow fadeInUp" data-wow-delay="0.05s">
                <div className="accordion-item" style={{ border: 'none', background: 'transparent' }}>
                  <div className="accordion-body px-0 py-4" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                    <div className="d-flex align-items-baseline gap-4">
                      <span style={{ minWidth: '2.5rem', fontWeight: 700, opacity: 0.35, fontSize: '0.9rem', letterSpacing: '0.05em' }}>02</span>
                      <div>
                        <h3 className="mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Intellectual Property</h3>
                        <p className="mb-0" style={{ lineHeight: '1.75' }}>All website content including text, images, graphics, layouts, branding, logos, designs, and visual material is the property of the company unless otherwise stated. Unauthorized copying, reproduction, distribution, or commercial use of any content is strictly prohibited without prior written permission.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="faq-accordion mb-4 wow fadeInUp" data-wow-delay="0.1s">
                <div className="accordion-item" style={{ border: 'none', background: 'transparent' }}>
                  <div className="accordion-body px-0 py-4" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                    <div className="d-flex align-items-baseline gap-4">
                      <span style={{ minWidth: '2.5rem', fontWeight: 700, opacity: 0.35, fontSize: '0.9rem', letterSpacing: '0.05em' }}>03</span>
                      <div>
                        <h3 className="mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Project Information &amp; Estimates</h3>
                        <p className="mb-0" style={{ lineHeight: '1.75' }}>Any project timelines, pricing estimates, concepts, or consultations shared through the website or communication channels are subject to review, project scope, material selection, and final approval.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="faq-accordion mb-4 wow fadeInUp" data-wow-delay="0.15s">
                <div className="accordion-item" style={{ border: 'none', background: 'transparent' }}>
                  <div className="accordion-body px-0 py-4" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                    <div className="d-flex align-items-baseline gap-4">
                      <span style={{ minWidth: '2.5rem', fontWeight: 700, opacity: 0.35, fontSize: '0.9rem', letterSpacing: '0.05em' }}>04</span>
                      <div>
                        <h3 className="mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Design &amp; Visualization Disclaimer</h3>
                        <p className="mb-0" style={{ lineHeight: '1.75' }}>3D renders, concepts, mood boards, layouts, and visual presentations are intended to provide design direction and visualization. Final executed results may vary slightly due to material availability, lighting conditions, site limitations, and practical execution factors.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="faq-accordion mb-4 wow fadeInUp" data-wow-delay="0.2s">
                <div className="accordion-item" style={{ border: 'none', background: 'transparent' }}>
                  <div className="accordion-body px-0 py-4" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                    <div className="d-flex align-items-baseline gap-4">
                      <span style={{ minWidth: '2.5rem', fontWeight: 700, opacity: 0.35, fontSize: '0.9rem', letterSpacing: '0.05em' }}>05</span>
                      <div>
                        <h3 className="mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Client Responsibilities</h3>
                        <p className="mb-0" style={{ lineHeight: '1.75' }}>Clients are responsible for providing accurate project information, site details, measurements, approvals, and timely communication throughout the project process.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="faq-accordion mb-4 wow fadeInUp" data-wow-delay="0.25s">
                <div className="accordion-item" style={{ border: 'none', background: 'transparent' }}>
                  <div className="accordion-body px-0 py-4" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                    <div className="d-flex align-items-baseline gap-4">
                      <span style={{ minWidth: '2.5rem', fontWeight: 700, opacity: 0.35, fontSize: '0.9rem', letterSpacing: '0.05em' }}>06</span>
                      <div>
                        <h3 className="mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Third-Party Materials &amp; Services</h3>
                        <p className="mb-0" style={{ lineHeight: '1.75' }}>Some projects may involve third-party vendors, contractors, suppliers, or materials. While we coordinate and recommend solutions carefully, availability, delays, or third-party performance may occasionally affect timelines or execution.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="faq-accordion mb-4 wow fadeInUp" data-wow-delay="0.3s">
                <div className="accordion-item" style={{ border: 'none', background: 'transparent' }}>
                  <div className="accordion-body px-0 py-4" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                    <div className="d-flex align-items-baseline gap-4">
                      <span style={{ minWidth: '2.5rem', fontWeight: 700, opacity: 0.35, fontSize: '0.9rem', letterSpacing: '0.05em' }}>07</span>
                      <div>
                        <h3 className="mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Payment Terms</h3>
                        <p className="mb-0" style={{ lineHeight: '1.75' }}>Project payments, deposits, milestones, and related financial agreements will be discussed and finalized separately before project commencement.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="faq-accordion mb-4 wow fadeInUp" data-wow-delay="0.35s">
                <div className="accordion-item" style={{ border: 'none', background: 'transparent' }}>
                  <div className="accordion-body px-0 py-4" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                    <div className="d-flex align-items-baseline gap-4">
                      <span style={{ minWidth: '2.5rem', fontWeight: 700, opacity: 0.35, fontSize: '0.9rem', letterSpacing: '0.05em' }}>08</span>
                      <div>
                        <h3 className="mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Limitation of Liability</h3>
                        <p className="mb-0" style={{ lineHeight: '1.75' }}>We strive to maintain accurate information and professional service standards; however, we are not liable for indirect, incidental, or consequential damages arising from website usage, delays, technical interruptions, or third-party involvement.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="faq-accordion mb-4 wow fadeInUp" data-wow-delay="0.4s">
                <div className="accordion-item" style={{ border: 'none', background: 'transparent' }}>
                  <div className="accordion-body px-0 py-4" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                    <div className="d-flex align-items-baseline gap-4">
                      <span style={{ minWidth: '2.5rem', fontWeight: 700, opacity: 0.35, fontSize: '0.9rem', letterSpacing: '0.05em' }}>09</span>
                      <div>
                        <h3 className="mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Privacy</h3>
                        <p className="mb-0" style={{ lineHeight: '1.75' }}>Any personal information shared through contact forms, consultations, or communication channels will be handled responsibly and used only for project-related or communication purposes.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="faq-accordion mb-4 wow fadeInUp" data-wow-delay="0.45s">
                <div className="accordion-item" style={{ border: 'none', background: 'transparent' }}>
                  <div className="accordion-body px-0 py-4" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                    <div className="d-flex align-items-baseline gap-4">
                      <span style={{ minWidth: '2.5rem', fontWeight: 700, opacity: 0.35, fontSize: '0.9rem', letterSpacing: '0.05em' }}>10</span>
                      <div>
                        <h3 className="mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Changes to Terms</h3>
                        <p className="mb-0" style={{ lineHeight: '1.75' }}>We reserve the right to update or modify these Terms &amp; Conditions at any time without prior notice. Continued use of the website constitutes acceptance of any updated terms.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom CTA strip */}
          <div className="row">
            <div className="col-lg-12">
              <div className="section-footer-text section-satisfy-img wow fadeInUp" data-wow-delay="0.2s">
                <div className="satisfy-client-images">
                  <div className="satisfy-client-image">
                    <figure className="image-anime">
                      <img src="/assets/images/author-1.jpg" alt="" />
                    </figure>
                  </div>
                  <div className="satisfy-client-image add-more">
                    <img src="/assets/images/icon-phone-white.svg" alt="" />
                  </div>
                </div>
                <p>
                  Have a question about our terms?{' '}
                  <a href="/contact">Get in touch with our team</a>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ─────────────────────────────────────────
          Footer
      ───────────────────────────────────────── */}
      <Footer />
    </>
  );
}
