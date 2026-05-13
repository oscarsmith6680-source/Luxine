import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Privacy Policy - Luxine Architecture & Interior Design',
  description:
    'Read the Luxine privacy policy to understand how we collect, use, and protect your personal information.',
};

export default function PrivacyPolicyPage() {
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
                  Privacy Policy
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
          Privacy Policy Content
      ───────────────────────────────────────── */}
      <div className="our-faqs">
        <div className="container">

          {/* Page intro */}
          <div className="row section-row">
            <div className="col-lg-12">
              <div className="section-title">
                <h3 className="wow fadeInUp">Our Commitment</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                  Your Privacy Matters to Us
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                  At Luxine, we are committed to protecting your personal information and your right
                  to privacy. This policy explains how we collect, use, and safeguard your information
                  when you visit our website or engage with our services. It was last updated on{' '}
                  <strong>May 13, 2026</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* 10 policy points */}
          <div className="row">
            <div className="col-lg-8 col-md-10">

              {[
                {
                  no: '01',
                  heading: 'Information We Collect',
                  body: 'We collect personal information you voluntarily provide — such as your name, email address, phone number, and project details — when you contact us, request a consultation, or subscribe to our communications.',
                },
                {
                  no: '02',
                  heading: 'Automatically Collected Data',
                  body: 'When you visit our website, we automatically receive technical data including your IP address, browser type, pages visited, and time spent on each page. This data helps us understand site performance and user behaviour.',
                },
                {
                  no: '03',
                  heading: 'How We Use Your Information',
                  body: 'We use the information we collect to respond to your enquiries, deliver our design services, send project updates, improve our website, and meet our legal obligations. We do not use your data for purposes beyond those stated here.',
                },
                {
                  no: '04',
                  heading: 'Cookies & Tracking Technologies',
                  body: 'Our website uses cookies to enhance your browsing experience, remember your preferences, and analyse site traffic. You can control cookie settings through your browser at any time. Disabling certain cookies may affect site functionality.',
                },
                {
                  no: '05',
                  heading: 'Data Protection & Security',
                  body: 'We apply appropriate technical and organisational measures — including SSL encryption, restricted staff access, and regular security reviews — to protect your personal data from unauthorised access, loss, or misuse.',
                },
                {
                  no: '06',
                  heading: 'Data Retention',
                  body: 'We retain your personal information only for as long as necessary to fulfil the purposes described in this policy or as required by applicable law. When no longer needed, your data is securely deleted or anonymised.',
                },
                {
                  no: '07',
                  heading: 'Third-Party Services',
                  body: 'We may engage trusted third-party providers — such as analytics platforms, email services, and payment processors — to support our operations. These partners are contractually bound to handle your data securely and only for specified purposes.',
                },
                {
                  no: '08',
                  heading: 'Sharing Your Information',
                  body: 'We do not sell or trade your personal information. We may share it only with our service providers, when required by law, or in the event of a business transfer — always with appropriate safeguards in place.',
                },
                {
                  no: '09',
                  heading: 'Your Rights',
                  body: 'You have the right to access, correct, or request deletion of your personal data at any time. You may also object to certain processing, request data portability, or withdraw previously given consent by contacting us directly.',
                },
                {
                  no: '10',
                  heading: 'Contact Us',
                  body: 'If you have any questions about this Privacy Policy or wish to exercise your data rights, please contact us at privacy@luxine.com or through the contact form on our website. We aim to respond within 5 business days.',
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
                  Have a privacy question?{' '}
                  <a href="/contact">Reach out to our team</a>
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
