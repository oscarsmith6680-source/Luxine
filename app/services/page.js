import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Our Services - Luxine Architecture & Interior Design',
  description: 'Explore our full range of architecture and interior design services.',
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      {/* Page Header Section */}
      <div className="page-header dark-section parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="page-header-box">
                <h1 className="text-anime-style-3" data-cursor="-opaque">OUR SERVICES</h1>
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

      {/* Page Services Section */}
      <div className="page-services">
        <div className="container">
          <div className="row service-item-list">

            {/* Service 1 — Residential Architecture */}
            <div className="col-xl-4 col-md-6">
              <div className="service-item active wow fadeInUp">
                <div className="service-item-image">
                  <img src="/assets/images/service-1.jpg" alt="" />
                </div>
                <div className="service-item-body">
                  <div className="icon-box">
                    <img src="/assets/images/icon-service-item-1.svg" alt="" />
                  </div>
                  <div className="service-item-body-content">
                    <div className="service-item-content">
                      <h2><Link href="/services/residential-architecture">Residential Architecture</Link></h2>
                      <p>Designing modern, functional, and personalized high-quality homes</p>
                    </div>
                    <div className="service-item-btn">
                      <Link href="/services/residential-architecture"><img src="/assets/images/arrow-primary.svg" alt="" /></Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 2 — Commercial Architecture */}
            <div className="col-xl-4 col-md-6">
              <div className="service-item wow fadeInUp" data-wow-delay="0.2s">
                <div className="service-item-image">
                  <img src="/assets/images/service-1.jpg" alt="" />
                </div>
                <div className="service-item-body">
                  <div className="icon-box">
                    <img src="/assets/images/icon-service-item-2.svg" alt="" />
                  </div>
                  <div className="service-item-body-content">
                    <div className="service-item-content">
                      <h2><Link href="/services/commercial-architecture">Commercial Architecture</Link></h2>
                      <p>Creating innovative office spaces &amp; unique commercial buildings</p>
                    </div>
                    <div className="service-item-btn">
                      <Link href="/services/commercial-architecture"><img src="/assets/images/arrow-primary.svg" alt="" /></Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 3 — Interior Design & Styling */}
            <div className="col-xl-4 col-md-6">
              <div className="service-item wow fadeInUp" data-wow-delay="0.4s">
                <div className="service-item-image">
                  <img src="/assets/images/service-1.jpg" alt="" />
                </div>
                <div className="service-item-body">
                  <div className="icon-box">
                    <img src="/assets/images/icon-service-item-3.svg" alt="" />
                  </div>
                  <div className="service-item-body-content">
                    <div className="service-item-content">
                      <h2><Link href="/services/interior-design-styling">Interior Design &amp; Styling</Link></h2>
                      <p>Curating elegant interiors with color, lighting, furniture, &amp; material</p>
                    </div>
                    <div className="service-item-btn">
                      <Link href="/services/interior-design-styling"><img src="/assets/images/arrow-primary.svg" alt="" /></Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 4 — 3D Visualization */}
            <div className="col-xl-4 col-md-6">
              <div className="service-item wow fadeInUp" data-wow-delay="0.6s">
                <div className="service-item-image">
                  <img src="/assets/images/service-1.jpg" alt="" />
                </div>
                <div className="service-item-body">
                  <div className="icon-box">
                    <img src="/assets/images/icon-service-item-5.svg" alt="" />
                  </div>
                  <div className="service-item-body-content">
                    <div className="service-item-content">
                      <h2><Link href="/services/3d-visualization">3D Visualization</Link></h2>
                      <p>Offering realistic 3D models and virtual walkthroughs</p>
                    </div>
                    <div className="service-item-btn">
                      <Link href="/services/3d-visualization"><img src="/assets/images/arrow-primary.svg" alt="" /></Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 5 — Renovation & Remodeling */}
            <div className="col-xl-4 col-md-6">
              <div className="service-item wow fadeInUp" data-wow-delay="0.8s">
                <div className="service-item-image">
                  <img src="/assets/images/service-1.jpg" alt="" />
                </div>
                <div className="service-item-body">
                  <div className="icon-box">
                    <img src="/assets/images/icon-service-item-6.svg" alt="" />
                  </div>
                  <div className="service-item-body-content">
                    <div className="service-item-content">
                      <h2><Link href="/services/renovation-remodeling">Renovation &amp; Remodeling</Link></h2>
                      <p>Modernizing and enhancing existing spaces while maintaining</p>
                    </div>
                    <div className="service-item-btn">
                      <Link href="/services/renovation-remodeling"><img src="/assets/images/arrow-primary.svg" alt="" /></Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 6 — Landscape Design */}
            <div className="col-xl-4 col-md-6">
              <div className="service-item wow fadeInUp" data-wow-delay="1s">
                <div className="service-item-image">
                  <img src="/assets/images/service-1.jpg" alt="" />
                </div>
                <div className="service-item-body">
                  <div className="icon-box">
                    <img src="/assets/images/icon-service-item-7.svg" alt="" />
                  </div>
                  <div className="service-item-body-content">
                    <div className="service-item-content">
                      <h2><Link href="/services/landscape-design">Landscape Design</Link></h2>
                      <p>Transforming outdoor spaces into serene, functional, and visually</p>
                    </div>
                    <div className="service-item-btn">
                      <Link href="/services/landscape-design"><img src="/assets/images/arrow-primary.svg" alt="" /></Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Our Features Section */}
      <div className="our-features">
        <div className="container">
          <div className="row section-row align-items-center">
            <div className="col-xl-7">
              <div className="section-title">
                <h3 className="wow fadeInUp">Our Features</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">Creating Functional, Stylish, &amp; Timeless Spaces</h2>
              </div>
            </div>

            <div className="col-xl-5">
              <div className="feature-counter-list wow fadeInUp" data-wow-delay="0.2s">
                <div className="feature-counter-item">
                  <h2><span className="counter">100</span>+</h2>
                  <h3>Commercial &amp; Corporate Spaces Designed</h3>
                </div>
                <div className="feature-counter-item">
                  <h2><span className="counter">120</span>+</h2>
                  <h3>Happy Clients Across industries</h3>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-xl-6">
              <div className="feature-video-box wow fadeInUp">
                <div className="feature-image">
                  <figure>
                    <img src="/assets/images/our-features-image.jpg" alt="" />
                  </figure>
                </div>
                <div className="watch-our-video-circle">
                  <a href="https://www.youtube.com/watch?v=Y-x0efG1seA" className="popup-video" data-cursor-text="Play">
                    <img src="/assets/images/watch-our-video-circle.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>

            <div className="col-xl-6">
              <div className="feature-item-list">
                <div className="feature-item wow fadeInUp" data-wow-delay="0.2s">
                  <div className="feature-item-header">
                    <div className="icon-box">
                      <img src="/assets/images/icon-our-features-1.svg" alt="" />
                    </div>
                    <div className="feature-item-content">
                      <h3>Cutting Edge Technology</h3>
                      <p>Utilizing the latest software for 3D model, virtual walkthroughs.</p>
                    </div>
                  </div>
                  <div className="feature-item-body">
                    <ul>
                      <li>3D model for precise planning</li>
                    </ul>
                  </div>
                </div>

                <div className="feature-item wow fadeInUp" data-wow-delay="0.4s">
                  <div className="feature-item-header">
                    <div className="icon-box">
                      <img src="/assets/images/icon-our-features-2.svg" alt="" />
                    </div>
                    <div className="feature-item-content">
                      <h3>Timely Project Delivery</h3>
                      <p>Our project management ensures that all timelines are met.</p>
                    </div>
                  </div>
                  <div className="feature-item-body">
                    <ul>
                      <li>Premium 3D visuals and mood</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="our-feature-footer wow fadeInUp" data-wow-delay="0.4s">
                <div className="our-feature-footer-list">
                  <ul>
                    <li>Modern Architecture</li>
                    <li>Innovative Solutions</li>
                    <li>Sustainable Architecture</li>
                    <li>Commercial Architecture</li>
                  </ul>
                </div>
                <div className="section-footer-text section-satisfy-img">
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
                  <p>Let&apos;s make something great work together. <Link href="/contact">Get Free Quote</Link></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="how-it-works">
        <div className="container">
          <div className="row section-row align-items-center">
            <div className="col-xl-6">
              <div className="section-title">
                <h3 className="wow fadeInUp">How It Works</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">Transforming Your Ideas Into Stunning Spaces</h2>
              </div>
            </div>

            <div className="col-xl-6">
              <div className="section-content-btn">
                <div className="section-title-content wow fadeInUp" data-wow-delay="0.2s">
                  <p>From initial consultation to final execution, our structured design process ensures every project is handled with creativity, precision, and attention to detail.</p>
                </div>
                <div className="section-btn wow fadeInUp" data-wow-delay="0.4s">
                  <Link href="/contact" className="btn-default">Contact Us</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-xl-3 col-md-6">
              <div className="how-works-item wow fadeInUp">
                <div className="icon-box">
                  <img src="/assets/images/icon-how-works-item-1.svg" alt="" />
                </div>
                <div className="how-works-item-body">
                  <div className="how-works-item-content">
                    <h3>Consultation</h3>
                    <p>We begin by understanding your life style, preferences, &amp; goals.</p>
                    <ul>
                      <li>Capturing Your Unique Vision</li>
                      <li>Assessing Space</li>
                    </ul>
                  </div>
                  <div className="how-works-item-no">
                    <h2>01</h2>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6">
              <div className="how-works-item wow fadeInUp" data-wow-delay="0.2s">
                <div className="icon-box">
                  <img src="/assets/images/icon-how-works-item-2.svg" alt="" />
                </div>
                <div className="how-works-item-body">
                  <div className="how-works-item-content">
                    <h3>Concept Development</h3>
                    <p>Our team creates mood boards, layout sketches, etc.</p>
                    <ul>
                      <li>Visualizing the Final Space in 3D</li>
                      <li>Integrating Functionality</li>
                    </ul>
                  </div>
                  <div className="how-works-item-no">
                    <h2>02</h2>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6">
              <div className="how-works-item wow fadeInUp" data-wow-delay="0.4s">
                <div className="icon-box">
                  <img src="/assets/images/icon-how-works-item-3.svg" alt="" />
                </div>
                <div className="how-works-item-body">
                  <div className="how-works-item-content">
                    <h3>Design Execution</h3>
                    <p>From material selection to furniture, lighting, and d&eacute;cor.</p>
                    <ul>
                      <li>Ensuring Functional Excellence</li>
                      <li>Managing Timelines</li>
                    </ul>
                  </div>
                  <div className="how-works-item-no">
                    <h2>03</h2>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6">
              <div className="how-works-item wow fadeInUp" data-wow-delay="0.6s">
                <div className="icon-box">
                  <img src="/assets/images/icon-how-works-item-4.svg" alt="" />
                </div>
                <div className="how-works-item-body">
                  <div className="how-works-item-content">
                    <h3>Final Reveal</h3>
                    <p>We conduct a final walkthrough to ensure everything meets.</p>
                    <ul>
                      <li>Client Walkthrough &amp; Feedback</li>
                      <li>Presenting the Space</li>
                    </ul>
                  </div>
                  <div className="how-works-item-no">
                    <h2>04</h2>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="section-footer-text section-satisfy-img wow fadeInUp" data-wow-delay="0.4s">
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
                <p>Let&apos;s make something great work together. <Link href="/contact">Get Free Quote</Link></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our FAQs Section */}
      <div className="our-faqs">
        <div className="container">
          <div className="row">
            <div className="col-xl-5">
              <div className="faqs-content">
                <div className="section-title">
                  <h3 className="wow fadeInUp">Frequently Asked Questions</h3>
                  <h2 className="text-anime-style-3" data-cursor="-opaque">Your Design Questions Clearly Explained</h2>
                </div>
                <div className="contact-us-circle wow fadeInUp" data-wow-delay="0.2s">
                  <Link href="/contact">
                    <img src="/assets/images/contact-us-circle.svg" alt="" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-xl-7">
              <div className="faq-accordion" id="faqaccordion">

                <div className="accordion-item wow fadeInUp">
                  <h2 className="accordion-header" id="heading1">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1" aria-expanded="true" aria-controls="collapse1">
                      Q1. Can you work with my existing furniture or layout?
                    </button>
                  </h2>
                  <div id="collapse1" className="accordion-collapse collapse show" role="region" aria-labelledby="heading1" data-bs-parent="#faqaccordion">
                    <div className="accordion-body">
                      <p>Absolutely. We can incorporate your existing furniture, d&eacute;cor, and layout preferences into the new design to maintain continuity and budget efficiency.</p>
                    </div>
                  </div>
                </div>

                <div className="accordion-item wow fadeInUp" data-wow-delay="0.2s">
                  <h2 className="accordion-header" id="heading2">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2" aria-expanded="false" aria-controls="collapse2">
                      Q2. What is the estimated cost for a design project?
                    </button>
                  </h2>
                  <div id="collapse2" className="accordion-collapse collapse" role="region" aria-labelledby="heading2" data-bs-parent="#faqaccordion">
                    <div className="accordion-body">
                      <p>Absolutely. We can incorporate your existing furniture, d&eacute;cor, and layout preferences into the new design to maintain continuity and budget efficiency.</p>
                    </div>
                  </div>
                </div>

                <div className="accordion-item wow fadeInUp" data-wow-delay="0.4s">
                  <h2 className="accordion-header" id="heading3">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" aria-expanded="false" aria-controls="collapse3">
                      Q3. Do you offer both residential and commercial design services?
                    </button>
                  </h2>
                  <div id="collapse3" className="accordion-collapse collapse" role="region" aria-labelledby="heading3" data-bs-parent="#faqaccordion">
                    <div className="accordion-body">
                      <p>Absolutely. We can incorporate your existing furniture, d&eacute;cor, and layout preferences into the new design to maintain continuity and budget efficiency.</p>
                    </div>
                  </div>
                </div>

                <div className="accordion-item wow fadeInUp" data-wow-delay="0.6s">
                  <h2 className="accordion-header" id="heading4">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" aria-expanded="false" aria-controls="collapse4">
                      Q4. Will I be involved in selecting materials and finishes?
                    </button>
                  </h2>
                  <div id="collapse4" className="accordion-collapse collapse" role="region" aria-labelledby="heading4" data-bs-parent="#faqaccordion">
                    <div className="accordion-body">
                      <p>Absolutely. We can incorporate your existing furniture, d&eacute;cor, and layout preferences into the new design to maintain continuity and budget efficiency.</p>
                    </div>
                  </div>
                </div>

                <div className="accordion-item wow fadeInUp" data-wow-delay="0.8s">
                  <h2 className="accordion-header" id="heading5">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse5" aria-expanded="false" aria-controls="collapse5">
                      Q5. Can you handle end-to-end execution along with design?
                    </button>
                  </h2>
                  <div id="collapse5" className="accordion-collapse collapse" role="region" aria-labelledby="heading5" data-bs-parent="#faqaccordion">
                    <div className="accordion-body">
                      <p>Absolutely. We can incorporate your existing furniture, d&eacute;cor, and layout preferences into the new design to maintain continuity and budget efficiency.</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="col-lg-12">
              <div className="faqs-counter-list wow fadeInUp" data-wow-delay="0.2s">
                <div className="faqs-counter-item">
                  <h2><span className="counter">55</span>+</h2>
                  <p>Expert Team Members</p>
                </div>
                <div className="faqs-counter-item">
                  <h2><span className="counter">250</span>+</h2>
                  <p>Completed Projects</p>
                </div>
                <div className="faqs-counter-item">
                  <h2><span className="counter">300</span>+</h2>
                  <p>3D Renderings Delivered</p>
                </div>
                <div className="faqs-counter-item">
                  <h2><span className="counter">98</span>%</h2>
                  <p>Client Satisfaction Rate</p>
                </div>
                <div className="faqs-counter-item">
                  <h2><span className="counter">250</span>+</h2>
                  <p>Vendor &amp; Material Partners</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Testimonials Section */}
      <div className="our-testimonials">
        <div className="container">
          <div className="row section-row">
            <div className="col-lg-12">
              <div className="section-title section-title-center">
                <h3 className="wow fadeInUp">Our Testimonials</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">Voices of Appreciation from Our Happy Clients</h2>
              </div>
            </div>
          </div>

          <div className="row">
            {/* Testimonial Image Box */}
            <div className="col-xl-4 col-md-6">
              <div className="testimonial-image-box wow fadeInUp">
                <div className="testimonial-image">
                  <figure className="image-anime">
                    <img src="/assets/images/our-testimonial-image.jpg" alt="" />
                  </figure>
                </div>
                <div className="testimonial-client-box">
                  <div className="satisfy-client-images">
                    <div className="satisfy-client-image">
                      <figure className="image-anime">
                        <img src="/assets/images/author-1.jpg" alt="" />
                      </figure>
                    </div>
                    <div className="satisfy-client-image">
                      <figure className="image-anime">
                        <img src="/assets/images/author-2.jpg" alt="" />
                      </figure>
                    </div>
                    <div className="satisfy-client-image">
                      <figure className="image-anime">
                        <img src="/assets/images/author-3.jpg" alt="" />
                      </figure>
                    </div>
                    <div className="satisfy-client-image">
                      <figure className="image-anime">
                        <img src="/assets/images/author-4.jpg" alt="" />
                      </figure>
                    </div>
                    <div className="satisfy-client-image add-more">
                      <h3><span className="counter">15</span>+</h3>
                    </div>
                  </div>
                  <div className="testimonial-client-box-content">
                    <h3>Satisfied Customers Across Regions</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Swiper Slider */}
            <div className="col-xl-8 col-md-6">
              <div className="testimonial-slider wow fadeInUp" data-wow-delay="0.2s">
                <div className="swiper">
                  <div className="swiper-wrapper" data-cursor-text="Drag">

                    <div className="swiper-slide">
                      <div className="testimonial-item">
                        <div className="testimonial-item-header">
                          <div className="testimonial-item-quote">
                            <img src="/assets/images/testimonial-item-quote.svg" alt="" />
                          </div>
                        </div>
                        <div className="testimonial-item-body">
                          <div className="testimonial-item-content">
                            <p>&quot; Working with this team was one of the best decisions we made during home renovation. They took time to truly understand our lifestyle &amp; the challenges we faced with space &quot;</p>
                          </div>
                          <div className="testimonial-author-content">
                            <h3>Brooklyn Simmons</h3>
                            <p>Homeowner</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="swiper-slide">
                      <div className="testimonial-item">
                        <div className="testimonial-item-header">
                          <div className="testimonial-item-quote">
                            <img src="/assets/images/testimonial-item-quote.svg" alt="" />
                          </div>
                        </div>
                        <div className="testimonial-item-body">
                          <div className="testimonial-item-content">
                            <p>&quot; Their team redesigned our office space with creativity and precision. The result is a functional, modern environment that has improved both productivity and aesthetics. &quot;</p>
                          </div>
                          <div className="testimonial-author-content">
                            <h3>Leslie Alexander</h3>
                            <p>Business Owner</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="swiper-slide">
                      <div className="testimonial-item">
                        <div className="testimonial-item-header">
                          <div className="testimonial-item-quote">
                            <img src="/assets/images/testimonial-item-quote.svg" alt="" />
                          </div>
                        </div>
                        <div className="testimonial-item-body">
                          <div className="testimonial-item-content">
                            <p>&quot; Our stay was magical! Waking up to the sounds of nature while enjoying comfort of bed was the best of worlds. The team made everything seamless, from check-in to organizing. &quot;</p>
                          </div>
                          <div className="testimonial-author-content">
                            <h3>Kristin Watson</h3>
                            <p>Homeowner</p>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>

            {/* Section Footer */}
            <div className="col-lg-12">
              <div className="section-footer-text section-satisfy-img wow fadeInUp" data-wow-delay="0.4s">
                <div className="satisfy-client-images">
                  <div className="satisfy-client-image">
                    <figure className="image-anime">
                      <img src="/assets/images/author-1.jpg" alt="" />
                    </figure>
                  </div>
                  <div className="satisfy-client-image add-more">
                    <i><img src="/assets/images/icon-phone-white.svg" alt="" /></i>
                  </div>
                </div>
                <p>Experience design where vision and precision come together beautifully - <Link href="/contact">Contact Us Today</Link></p>
                <ul>
                  <li><span className="counter">4.9</span>/5</li>
                  <li>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </li>
                  <li>Over 4200 Reviews</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
