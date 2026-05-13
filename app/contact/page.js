import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Contact Us - Luxine Architecture & Interior Design',
  description: 'Get in touch with our architecture and interior design team for consultations and project inquiries.',
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      {/* Page Header Section */}
      <div className="page-header dark-section parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="page-header-box">
                <h1 className="text-anime-style-3" data-cursor="-opaque">Contact US</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scrolling Ticker Section */}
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

      {/* Page Contact Us Section */}
      <div className="page-contact-us">
        <div className="container">
          <div className="row">

            {/* Contact Info Column */}
            <div className="col-xl-5">
              <div className="contact-us-box">
                <div className="contact-us-box-content wow fadeInUp">
                  <h3>Get In Touch</h3>
                  <p>We&apos;d love to hear from you! Whether you have questions, need a consultation, or want to discuss a new project.</p>
                </div>

                <div className="contact-info-list">

                  <div className="contact-info-item wow fadeInUp" data-wow-delay="0.2s">
                    <div className="icon-box">
                      <img src="/assets/images/icon-phone-accent.svg" alt="" />
                    </div>
                    <div className="contact-info-item-content">
                      <h3>Phone Number</h3>
                      <p><a href="tel:123456789">+(123) 456-789</a></p>
                    </div>
                  </div>

                  <div className="contact-info-item wow fadeInUp" data-wow-delay="0.4s">
                    <div className="icon-box">
                      <img src="/assets/images/icon-mail-accent.svg" alt="" />
                    </div>
                    <div className="contact-info-item-content">
                      <h3>Email Address</h3>
                      <p><a href="mailto:info@domainname.com">info@domainname.com</a></p>
                    </div>
                  </div>

                  <div className="contact-info-item wow fadeInUp" data-wow-delay="0.6s">
                    <div className="icon-box">
                      <img src="/assets/images/icon-location-accent.svg" alt="" />
                    </div>
                    <div className="contact-info-item-content">
                      <h3>Our Location</h3>
                      <p>2118 Thornridge Cir. Syracuse, Connecticut 35624</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="col-xl-7">
              <div className="contact-us-form">
                <div className="section-title">
                  <h3 className="wow fadeInUp">Get In Touch</h3>
                  <h2 className="text-anime-style-3" data-cursor="-opaque">Send Us A Message</h2>
                  <p className="wow fadeInUp" data-wow-delay="0.2s">Have a question, project idea, or design inquiry? We&apos;d love to hear from you! Whether you&apos;re looking for expert advice, a consultation, or just want to explore design possibilities.</p>
                </div>

                <div className="contact-form">
                  <form id="contactForm" action="#" method="POST" data-toggle="validator" className="wow fadeInUp" data-wow-delay="0.4s">
                    <div className="row">

                      <div className="form-group col-md-6 mb-4">
                        <label className="form-label">First Name *</label>
                        <input type="text" name="fname" className="form-control" id="fname" placeholder="Enter Your First Name" required />
                        <div className="help-block with-errors"></div>
                      </div>

                      <div className="form-group col-md-6 mb-4">
                        <label className="form-label">Last Name *</label>
                        <input type="text" name="lname" className="form-control" id="lname" placeholder="Enter Your Last Name" required />
                        <div className="help-block with-errors"></div>
                      </div>

                      <div className="form-group col-md-6 mb-4">
                        <label className="form-label">Phone Number *</label>
                        <input type="text" name="phone" className="form-control" id="phone" placeholder="Enter Your Phone Number" required />
                        <div className="help-block with-errors"></div>
                      </div>

                      <div className="form-group col-md-6 mb-4">
                        <label className="form-label">Email Address *</label>
                        <input type="email" name="email" className="form-control" id="email" placeholder="Enter Your Email Address" required />
                        <div className="help-block with-errors"></div>
                      </div>

                      <div className="form-group col-md-12 mb-5">
                        <label className="form-label">Message</label>
                        <textarea name="message" className="form-control" id="message" rows="10" placeholder="Any Additional Message...."></textarea>
                        <div className="help-block with-errors"></div>
                      </div>

                      <div className="col-lg-12">
                        <div className="contact-form-btn">
                          <button type="submit" className="btn-default"><span>Submit Message</span></button>
                          <div id="msgSubmit" className="h3 hidden"></div>
                        </div>
                      </div>

                    </div>
                  </form>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

     

      <Footer />
    </>
  );
}
