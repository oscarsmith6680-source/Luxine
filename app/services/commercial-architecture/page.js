import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Commercial Architecture - Luxine Architecture & Interior Design',
  description:
    'We create bold, functional commercial spaces that reflect your brand and inspire those who use them. From office buildings to retail environments, we deliver architecture that performs.',
};

export default function CommercialArchitecturePage() {
  return (
    <>
      <Navbar />

      {/* Page Header Section */}
      <div className="page-header dark-section parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="page-header-box">
                <h1 className="text-anime-style-3" data-cursor="-opaque">Commercial Architecture</h1>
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
                  <p className="wow fadeInUp"> Commercial architecture is not just about constructing business spaces it’s about creating environments that support productivity, movement, customer experience, and long-term functionality. We design commercial spaces that feel efficient, visually refined, and aligned with the way modern businesses operate every day. </p>
                  <p className="wow fadeInUp" data-wow-delay="0.2s">From offices and retail outlets to corporate environments and commercial developments, our approach focuses on smart planning, practical layouts, natural flow, and architectural balance. </p>

                  {/* Why Choose Box */}
                  <div className="service-why-choose-box">
                    <h2 className="text-anime-style-3"> WHY BUSINESSES CHOOSE US FOR COMMERCIAL ARCHITECTURE </h2>
                    <p className="wow fadeInUp"> We understand that commercial spaces need to do more than look impressive they need to perform efficiently for employees, customers, and daily operations. Our team combines modern architectural thinking with practical commercial planning to create environments that feel organized, welcoming, and purpose-driven while maintaining a strong visual identity. </p>

                    <div className="service-why-choose-item-box">
                      <div className="service-why-choose-item-list wow fadeInUp" data-wow-delay="0.2s">
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-1.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Business-Focused Design </h3>
                            <p> Commercial spaces planned around workflow, customer experience, and everyday operational needs. </p>
                          </div>
                        </div>
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-2.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Precision-Led Execution  </h3>
                            <p> Careful attention to layouts, structural detailing, and overall finishing quality throughout the project. </p>
                          </div>
                        </div>
                      </div>

                      <div className="service-why-choose-item-list wow fadeInUp" data-wow-delay="0.4s">
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-3.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Efficient Space Planning </h3>
                            <p> Designing organized environments that improve movement, usability, and space efficiency. </p>
                          </div>
                        </div>
                        <div className="service-why-choose-item">
                          <div className="icon-box">
                            <img src="/assets/images/icon-service-why-choose-4.svg" alt="" />
                          </div>
                          <div className="service-why-choose-item-content">
                            <h3> Future-Ready Commercial Spaces </h3>
                            <p> Modern commercial designs built for flexibility, functionality, and long-term business growth. </p>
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
                      <p className="wow fadeInUp"> Find answers to common questions about our Commercial Architecture services, planning approach, and how we create spaces designed for modern business operations. </p>
                    </div>

                    <div className="faq-accordion" id="faqaccordion">

                      <div className="accordion-item wow fadeInUp">
                        <h2 className="accordion-header" id="heading1">
                          <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1" aria-expanded="true" aria-controls="collapse1">
                          What types of commercial projects do you work on?
                          </button>
                        </h2>
                        <div id="collapse1" className="accordion-collapse collapse show" role="region" aria-labelledby="heading1" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> We design offices, retail spaces, commercial buildings, corporate environments, and customized business spaces. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.2s">
                        <h2 className="accordion-header" id="heading2">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2" aria-expanded="false" aria-controls="collapse2">
                          How do you make commercial spaces more functional?
                          </button>
                        </h2>
                        <div id="collapse2" className="accordion-collapse collapse" role="region" aria-labelledby="heading2" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> We focus on workflow planning, movement flow, space utilization, customer experience, and operational efficiency. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.4s">
                        <h2 className="accordion-header" id="heading3">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" aria-expanded="false" aria-controls="collapse3">
                          Can you design commercial spaces based on our brand identity?
                          </button>
                        </h2>
                        <div id="collapse3" className="accordion-collapse collapse" role="region" aria-labelledby="heading3" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Yes, we create commercial environments that align with your brand image, business goals, and overall customer experience. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.6s">
                        <h2 className="accordion-header" id="heading4">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" aria-expanded="false" aria-controls="collapse4">
                          Do you provide commercial space planning and layouts?
                          </button>
                        </h2>
                        <div id="collapse4" className="accordion-collapse collapse" role="region" aria-labelledby="heading4" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Absolutely. We develop practical layouts and architectural planning to improve functionality and space organization. </p>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item wow fadeInUp" data-wow-delay="0.8s">
                        <h2 className="accordion-header" id="heading5">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse5" aria-expanded="false" aria-controls="collapse5">
                          Can we review the design before execution begins?
                          </button>
                        </h2>
                        <div id="collapse5" className="accordion-collapse collapse" role="region" aria-labelledby="heading5" data-bs-parent="#faqaccordion">
                          <div className="accordion-body">
                            <p> Yes, we provide layouts, architectural drawings, and 3D visualizations for better project understanding and planning. </p>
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
