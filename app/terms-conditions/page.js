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
          {[0, 1].map((i) => (
            <div className="scrolling-content" key={i}>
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
          ))}
        </div>
      </div>

      {/* ─────────────────────────────────────────
          Terms & Conditions Content
      ───────────────────────────────────────── */}
      <div className="our-faqs">
        <div className="container">

          {/* Page intro */}
          <div className="row section-row">
            <div className="col-lg-12">
              <div className="section-title">
                <h3 className="wow fadeInUp">Please Read Carefully</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                  Terms That Govern Our Services
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                  By accessing our website or engaging with Luxine&apos;s architecture and interior
                  design services, you agree to be bound by these Terms &amp; Conditions. These terms
                  were last updated on <strong>May 13, 2026</strong>. Please review them before
                  proceeding.
                </p>
              </div>
            </div>
          </div>

          {/* 10 terms points */}
          <div className="row">
            <div className="col-lg-8 col-md-10">

              {[
                {
                  no: '01',
                  heading: 'Acceptance of Terms',
                  body: 'By using our website or engaging our services, you confirm that you are at least 18 years of age and agree to these Terms & Conditions in full. If you do not accept any part of these terms, please refrain from using our website or services.',
                },
                {
                  no: '02',
                  heading: 'Services Provided',
                  body: 'Luxine offers architecture, interior design, 3D visualisation, and renovation consultancy services. All services are subject to a separate written agreement or proposal. We reserve the right to modify, suspend, or discontinue any service at any time without prior notice.',
                },
                {
                  no: '03',
                  heading: 'Intellectual Property',
                  body: 'All content on this website — including designs, drawings, images, text, and branding — is the exclusive intellectual property of Luxine. You may not reproduce, distribute, or use any content for commercial purposes without our prior written permission.',
                },
                {
                  no: '04',
                  heading: 'Project Agreements & Scope',
                  body: 'Each design project is governed by a separate project agreement that outlines the scope, deliverables, timelines, and fees. Any changes to the agreed scope must be approved in writing by both parties and may result in revised pricing or timelines.',
                },
                {
                  no: '05',
                  heading: 'Payment Terms',
                  body: 'Fees for our services are outlined in the individual project proposal or agreement. Invoices are due within the timeframe specified. Late payments may incur interest charges, and we reserve the right to pause project work until outstanding balances are settled.',
                },
                {
                  no: '06',
                  heading: 'Client Responsibilities',
                  body: 'You agree to provide accurate information, timely approvals, and access to spaces or documentation as required for project delivery. Delays caused by incomplete or incorrect information from your side may affect project timelines and are not the responsibility of Luxine.',
                },
                {
                  no: '07',
                  heading: 'Limitation of Liability',
                  body: 'To the fullest extent permitted by law, Luxine shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or services. Our total liability in connection with any project shall not exceed the fees paid for that specific project.',
                },
                {
                  no: '08',
                  heading: 'Confidentiality',
                  body: 'Both parties agree to keep confidential any proprietary information shared during the course of the project. This includes design concepts, pricing, client data, and business information. This obligation survives the termination of any agreement.',
                },
                {
                  no: '09',
                  heading: 'Termination',
                  body: 'Either party may terminate a project agreement with written notice as specified in the individual contract. Upon termination, you agree to pay for all work completed up to the termination date. Luxine retains ownership of all unreleased design deliverables until payment is received in full.',
                },
                {
                  no: '10',
                  heading: 'Governing Law & Contact',
                  body: 'These Terms & Conditions are governed by applicable law. Any disputes shall be resolved through good-faith negotiation before pursuing legal remedies. If you have questions about these terms, please contact us at legal@luxine.com or through the contact form on our website.',
                },
              ].map((point, idx) => (
                <div
                  className="faq-accordion mb-4 wow fadeInUp"
                  key={point.no}
                  data-wow-delay={`${idx * 0.05}s`}
                >
                  <div className="accordion-item" style={{ border: 'none', background: 'transparent' }}>
                    <div className="accordion-body px-0 py-4" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                      <div className="d-flex align-items-baseline gap-4">
                        <span style={{ minWidth: '2.5rem', fontWeight: 700, opacity: 0.35, fontSize: '0.9rem', letterSpacing: '0.05em' }}>
                          {point.no}
                        </span>
                        <div>
                          <h3 className="mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>{point.heading}</h3>
                          <p className="mb-0" style={{ lineHeight: '1.75' }}>{point.body}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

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
