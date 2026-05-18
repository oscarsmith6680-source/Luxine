import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Residential Architecture - Luxine Architecture & Interior Design',
  description:
    'We design homes that tell your story. Our Residential Architecture approach is rooted in understanding how you live, what inspires you, and what makes a space feel like home.',
};

export default function ResidentialArchitecturePage() {
  return (
    <>
      <Navbar />

      {/* Page Header Section */}
      <div className="page-header dark-section parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="page-header-box">
                <h1 className="text-anime-style-3" data-cursor="-opaque">Residential architecture</h1>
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

      {/* Page Service Single */}
      <div className="page-service-single">
        <div className="container">
          <div className="row">

            {/* Sidebar */}
            <div className="col-lg-4">
              <div className="page-single-sidebar">

                <div className="page-category-list wow fadeInUp">
                  <h3>Explore Our Services</h3>
                  <ul>
                    <li><Link href="/services/residential-architecture">Residential Architecture</Link></li>
                    <li><Link href="/services/commercial-architecture">Commercial Architecture</Link></li>
                    <li><Link href="/services/interior-design-styling">Interior Design &amp; Styling</Link></li>
                    <li><Link href="/services/3d-visualization">3D Visualization</Link></li>
                    <li><Link href="/services/renovation-remodeling">Renovation &amp; Remodeling</Link></li>
                    <li><Link href="/services/landscape-design">Landscape Design</Link></li>
                  </ul>
                </div>

                <div className="sidebar-cta-box wow fadeInUp" data-wow-delay="0.25s">
                  <div className="icon-box">
                    <img src="/assets/images/icon-phone-white.svg" alt="" />
                  </div>
                  <div className="sidebar-cta-content">
                    <h3>Contact Us Now!</h3>
                    <p>Have a project in mind or need expert advice on architecture and interior design?</p>
                    <h4>Call At: <a href="tel:123456789">+(123) 456 - 789</a></h4>
                  </div>
                </div>

              </div>
            </div>

            {/* Main Content */}
            <div className="col-lg-8">
              <div className="service-single-content">

                <div className="page-single-image">
                  <figure className="image-anime reveal">
                    <img src="/assets/images/service-1.jpg" alt="" />
                  </figure>
                </div>

                <div className="service-entry">
                  <p className="wow fadeInUp">Residential architecture is more than designing walls and layouts it’s about creating a space that supports the way you live every single day. We focus on designing homes that feel open, comfortable, practical, and naturally connected to your lifestyle, routines, and future needs.</p>
                  <p className="wow fadeInUp" data-wow-delay="0.2s">Every home is planned with careful attention to space flow, natural lighting, functionality, and timeless architectural character. From modern family homes to personalized living spaces, we create environments that feel balanced, welcoming, and built for long-term living.</p>

                  {/* Why Choose Box */}
                  <div className="service-why-choose-box">
                    <h2 className="text-anime-style-3"> Why Homeowners Trust Us? </h2>
                    <p className="wow fadeInUp">Our approach combines modern aesthetics with practical living creating homes that not only look refined but also feel warm, functional, and truly personal.</p>

                    <div className="service-why-choose-item-box">
                      <div className="service-why-choose-item-list wow fadeInUp" data-wow-delay="0.2s">
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-1.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Personalized Living Spaces </h3>
                            <p> Every home is designed around your lifestyle, routines, and the way you naturally use your space every day. </p>
                          </div>
                        </div>
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-2.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Quality in Every Detail </h3>
                            <p>From layout balance to finishing materials, we focus on details that make the space feel refined and complete.</p>
                          </div>
                        </div>
                      </div>

                      <div className="service-why-choose-item-list wow fadeInUp" data-wow-delay="0.4s">
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-3.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Smart Space Planning </h3>
                            <p>Carefully planned layouts designed to improve comfort, movement, storage, and overall functionality.</p>
                          </div>
                        </div>
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-4.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Long-Term Design Approach </h3>
                            <p> We create timeless spaces using practical planning, durable materials, and modern architectural thinking. </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Process Box */}
                  <div className="service-process-box">
                    <h2 className="text-anime-style-3"> OUR WORKFLOW </h2>
                    <p className="wow fadeInUp">Every project begins with understanding how the space should feel, function, and support everyday living. Our process is designed to keep everything structured, collaborative, and easy to move through from start to finish. </p>

                    <div className="service-process-item-list">

                     <div className="service-process-item wow fadeInUp" data-wow-delay="0.2s">
                        <div className="service-process-item-header">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-process-1.svg" alt="" />
                          </div>
                          <div className="service-process-item-no">
                            <h3>01.</h3>
                          </div>
                        </div>
                        <div className="service-process-item-content">
                          <h3> Consultation Stage </h3>
                          <p>We understand your lifestyle and what kind of home feel you want to achieve. </p>
                          <ul>
                            <li>Discussing the purpose, needs, and expectations of the project.</li>
                            <li>Clear communication before planning begins</li>
                          </ul>
                        </div>
                      </div>

                      <div className="service-process-item wow fadeInUp" data-wow-delay="0.4s">
                        <div className="service-process-item-header">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-process-2.svg" alt="" />
                          </div>
                          <div className="service-process-item-no">
                            <h3>02.</h3>
                          </div>
                        </div>
                        <div className="service-process-item-content">
                          <h3> Development Stage </h3>
                          <p>We refine plans and details step by step based on your feedback until final approval.</p>
                          <ul>
                            <li>Transforming ideas into structured concepts and layouts.</li>
                            <li> Balanced planning with functional thinking </li>
                          </ul>
                        </div>
                      </div>

                      <div className="service-process-item wow fadeInUp" data-wow-delay="0.6s">
                        <div className="service-process-item-header">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-process-3.svg" alt="" />
                          </div>
                          <div className="service-process-item-no">
                            <h3>03.</h3>
                          </div>
                        </div>
                        <div className="service-process-item-content">
                          <h3>Completion Stage</h3>
                          <p>We prepare final build-ready drawings and remain available for any site support.</p>
                          <ul>
                            <li> Handling execution and finishing with care and consistency. </li>
                            <li> Final outcomes focused on quality and usability </li>
                          </ul>
                        </div>
                      </div>

                    </div>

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

                  {/* FAQs */}
                  <div className="page-single-faqs mt-5 pt-4">
                    <div className="section-title">
                      <h2 className="text-anime-style-3" data-cursor="-opaque">Frequently Asked Questions</h2>
                      <p className="wow fadeInUp"> Find answers to common questions about our residential architecture approach, planning process, and how we create homes designed for comfortable everyday living. </p>
                    </div>

                    <div className="faq-accordion" id="faqaccordion">

                      <div className="accordion-item wow fadeInUp">
                        <h2 className="accordion-header" id="heading1">
                          <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1" aria-expanded="true" aria-controls="collapse1">
                          Do you create custom residential house designs?
                          </button>
                        </h2>
                        <div id="collapse1" className="accordion-collapse collapse show" role="region" aria-labelledby="heading1" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Yes, every home is designed from scratch based on your lifestyle, space requirements, and architectural preferences. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.2s">
                        <h2 className="accordion-header" id="heading2">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2" aria-expanded="false" aria-controls="collapse2">
                          Can you help with both modern and traditional home styles?
                          </button>
                        </h2>
                        <div id="collapse2" className="accordion-collapse collapse" role="region" aria-labelledby="heading2" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Absolutely. We design homes in a variety of styles while ensuring functionality, comfort, and timeless architectural balance. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.4s">
                        <h2 className="accordion-header" id="heading3">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" aria-expanded="false" aria-controls="collapse3">
                          Do you provide house planning and layout design?
                          </button>
                        </h2>
                        <div id="collapse3" className="accordion-collapse collapse" role="region" aria-labelledby="heading3" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Yes, we carefully plan layouts, room flow, natural lighting, and space functionality for better everyday living. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.6s">
                        <h2 className="accordion-header" id="heading4">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" aria-expanded="false" aria-controls="collapse4">
                          Will I be able to see the design before construction begins?
                          </button>
                        </h2>
                        <div id="collapse4" className="accordion-collapse collapse" role="region" aria-labelledby="heading4" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Yes, we provide drawings, layouts, and 3D visualizations to help you understand the final design clearly. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.8s">
                        <h2 className="accordion-header" id="heading5">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse5" aria-expanded="false" aria-controls="collapse5">
                          Do you assist during the construction phase?
                          </button>
                        </h2>
                        <div id="collapse5" className="accordion-collapse collapse" role="region" aria-labelledby="heading5" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Yes, we provide architectural guidance, coordination, and support throughout the execution process when required. </p>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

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
