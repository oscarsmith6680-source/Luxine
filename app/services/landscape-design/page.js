import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Landscape Design - Luxine Architecture & Interior Design',
  description:
    'We transform outdoor spaces into serene sanctuaries that complement your architecture. From garden layouts to complete outdoor living environments, we create landscapes that are both beautiful and purposeful.',
};

export default function LandscapeDesignPage() {
  return (
    <>
      <Navbar />

      {/* Page Header Section */}
      <div className="page-header dark-section parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="page-header-box">
                <h1 className="text-anime-style-3" data-cursor="-opaque">Landscape Design</h1>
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
                  <p className="wow fadeInUp"> We design landscapes that balance greenery, movement, textures, lighting, and open space to create outdoor areas that are both visually refreshing and comfortable to experience every day. </p>
                  <p className="wow fadeInUp" data-wow-delay="0.2s"> From gardens and patios to outdoor living spaces and landscape layouts, our approach focuses on creating environments that feel organized, breathable, and naturally inviting while complementing the architecture of the space. </p>

                  {/* Why Choose Box */}
                  <div className="service-why-choose-box">
                    <h2 className="text-anime-style-3"> WHY CHOOSE US FOR LANDSCAPE DESIGN </h2>
                    <p className="wow fadeInUp">We believe outdoor spaces should feel like a natural extension of the environment around them not just decorative additions. Our landscape concepts combine aesthetics, comfort, and usability to create outdoor spaces that feel peaceful, timeless, and easy to enjoy throughout every season.</p>

                    <div className="service-why-choose-item-box">
                      <div className="service-why-choose-item-list wow fadeInUp" data-wow-delay="0.2s">
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-1.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3>Natural Outdoor Concepts</h3>
                            <p>Designing landscape spaces that feel calm, balanced, and naturally connected to the surroundings.</p>
                          </div>
                        </div>
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-2.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Outdoor Detailing & Finishing </h3>
                            <p>Combining greenery, textures, pathways, lighting, and materials with thoughtful visual balance.</p>
                          </div>
                        </div>
                      </div>

                      <div className="service-why-choose-item-list wow fadeInUp" data-wow-delay="0.4s">
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-3.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3>Functional Landscape Planning</h3>
                            <p> Creating outdoor layouts that improve movement, usability, and everyday outdoor comfort. </p>
                          </div>
                        </div>
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-4.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3>Sustainable Outdoor Environments</h3>
                            <p> Landscape solutions designed with long-term durability, greenery balance, and natural harmony in mind. </p>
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
                      <p className="wow fadeInUp"> Find answers to common questions about our Landscape Design services, outdoor planning approach, and how we create functional and visually balanced outdoor environments. </p>
                    </div>

                    <div className="faq-accordion" id="faqaccordion">

                      <div className="accordion-item wow fadeInUp">
                        <h2 className="accordion-header" id="heading1">
                          <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1" aria-expanded="true" aria-controls="collapse1">
                          What types of landscape projects do you design?
                          </button>
                        </h2>
                        <div id="collapse1" className="accordion-collapse collapse show" role="region" aria-labelledby="heading1" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> We design gardens, outdoor living spaces, patios, pathways, greenery layouts, and customized landscape environments. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.2s">
                        <h2 className="accordion-header" id="heading2">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2" aria-expanded="false" aria-controls="collapse2">
                          Can the landscape design match the architecture of the property?
                          </button>
                        </h2>
                        <div id="collapse2" className="accordion-collapse collapse" role="region" aria-labelledby="heading2" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Yes, every landscape concept is planned to complement the architecture, style, and overall feel of the space. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.4s">
                        <h2 className="accordion-header" id="heading3">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" aria-expanded="false" aria-controls="collapse3">
                          Do you help with outdoor space planning and layouts?
                          </button>
                        </h2>
                        <div id="collapse3" className="accordion-collapse collapse" role="region" aria-labelledby="heading3" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p>Absolutely. We carefully plan movement flow, greenery placement, pathways, seating areas, and outdoor functionality.</p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.6s">
                        <h2 className="accordion-header" id="heading4">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" aria-expanded="false" aria-controls="collapse4">
                          Can we visualize the landscape design before execution?
                          </button>
                        </h2>
                        <div id="collapse4" className="accordion-collapse collapse" role="region" aria-labelledby="heading4" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p>Yes, we provide layouts, concepts, and 3D visualizations to help you understand the outdoor design clearly.</p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.8s">
                        <h2 className="accordion-header" id="heading5">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse5" aria-expanded="false" aria-controls="collapse5">
                          Do you include lighting and material planning in landscape design?
                          </button>
                        </h2>
                        <div id="collapse5" className="accordion-collapse collapse" role="region" aria-labelledby="heading5" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p>Yes, we consider outdoor lighting, textures, materials, greenery, and finishing elements as part of the complete landscape concept.</p>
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
