import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Interior Design & Styling - Luxine Architecture & Interior Design',
  description:
    'We transform interiors with curated elegance, balancing color, light, furniture, and materials to craft spaces that are as beautiful as they are livable.',
};

export default function InteriorDesignStylingPage() {
  return (
    <>
      <Navbar />

      {/* Page Header Section */}
      <div className="page-header dark-section parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="page-header-box">
                <h1 className="text-anime-style-3" data-cursor="-opaque">Interior Design &amp; Styling</h1>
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
                  <p className="wow fadeInUp"> Interior design is about more than selecting colors or furniture it’s about shaping an atmosphere that feels comfortable, balanced, and naturally connected to the people living or working in the space. We focus on creating interiors that feel effortless, functional, and visually calming without losing personality or warmth. </p>
                  <p className="wow fadeInUp" data-wow-delay="0.2s">Our Interior Design & Styling approach combines layout planning, lighting balance, textures, materials, and carefully selected details to create spaces that feel complete and lived in. </p>

                  {/* Why Choose Box */}
                  <div className="service-why-choose-box">
                    <h2 className="text-anime-style-3"> WHY CLIENTS CHOOSE US? </h2>
                    <p className="wow fadeInUp"> We believe interiors should reflect real lifestyles instead of temporary trends. From space planning to final detailing, we create interiors that feel personal, welcoming, and naturally refined making every corner feel intentional and connected. </p>

                    <div className="service-why-choose-item-box">
                      <div className="service-why-choose-item-list wow fadeInUp" data-wow-delay="0.2s">
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-1.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Personalized Interior Styling </h3>
                            <p> Designing interiors that feel naturally connected to your lifestyle and personal taste. </p>
                          </div>
                        </div>
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-2.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Detail-Focused Finishing </h3>
                            <p> Carefully selected materials, textures, lighting, and décor that complete the overall atmosphere of the space. </p>
                          </div>
                        </div>
                      </div>

                      <div className="service-why-choose-item-list wow fadeInUp" data-wow-delay="0.4s">
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-3.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Functional Space Planning </h3>
                            <p> Creating layouts that improve comfort, movement, storage, and everyday usability. </p>
                          </div>
                        </div>
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-4.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Timeless Design Direction </h3>
                            <p> Interiors designed with balanced aesthetics that continue to feel elegant and relevant over time. </p>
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
                      <h2 className="text-anime-style-3" data-cursor="-opaque"> Frequently Asked Questions</h2>
                      <p className="wow fadeInUp"> Find answers to common questions about our Interior Design & Styling process, customization options, and how we create spaces that feel comfortable, functional, and visually refined. </p>
                    </div>

                    <div className="faq-accordion" id="faqaccordion">

                      <div className="accordion-item wow fadeInUp">
                        <h2 className="accordion-header" id="heading1">
                          <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1" aria-expanded="true" aria-controls="collapse1">
                          What is included in your Interior Design & Styling service?
                          </button>
                        </h2>
                        <div id="collapse1" className="accordion-collapse collapse show" role="region" aria-labelledby="heading1" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Our service includes space planning, interior concepts, furniture selection, color coordination, lighting planning, material selection, and overall styling. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.2s">
                        <h2 className="accordion-header" id="heading2">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2" aria-expanded="false" aria-controls="collapse2">
                          Can you design interiors based on our personal style?
                          </button>
                        </h2>
                        <div id="collapse2" className="accordion-collapse collapse" role="region" aria-labelledby="heading2" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Yes, every interior is customized around your preferences, lifestyle, functionality, and the atmosphere you want the space to have. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.4s">
                        <h2 className="accordion-header" id="heading3">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" aria-expanded="false" aria-controls="collapse3">
                          Do you help with furniture and décor selection?
                          </button>
                        </h2>
                        <div id="collapse3" className="accordion-collapse collapse" role="region" aria-labelledby="heading3" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Absolutely. We help select furniture, textures, lighting, décor elements, and finishes that fit the overall design direction. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.6s">
                        <h2 className="accordion-header" id="heading4">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" aria-expanded="false" aria-controls="collapse4">
                          Can you redesign an existing interior space?
                          </button>
                        </h2>
                        <div id="collapse4" className="accordion-collapse collapse" role="region" aria-labelledby="heading4" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Yes, we work on both new spaces and renovation projects while improving layout balance, comfort, and visual appeal. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.8s">
                        <h2 className="accordion-header" id="heading5">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse5" aria-expanded="false" aria-controls="collapse5">
                          How do you make interiors feel more functional?
                          </button>
                        </h2>
                        <div id="collapse5" className="accordion-collapse collapse" role="region" aria-labelledby="heading5" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> We focus on smart layouts, movement flow, storage planning, lighting balance, and practical everyday usability throughout the design process. </p>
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
