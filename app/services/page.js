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
                      <p> Modernizing spaces through smart upgrades and refined interior improvements. </p>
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
                      <p> Designing outdoor spaces with greenery, pathways, and balanced layouts. </p>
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

     
         {/* ─────────────────────────────────────────
          How It Works
      ───────────────────────────────────────── */}
      <div className="how-it-works">
        <div className="container">
          <div className="row section-row align-items-center">
            <div className="col-xl-6">
              <div className="section-title">
                <h3 className="wow fadeInUp">How Our System Works?</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                A Simple Process from Concept to Completion
                </h2>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="section-content-btn">
                <div className="section-title-content wow fadeInUp" data-wow-delay="0.2s">
                  <p>
                  From understanding your vision to planning, designing, and final execution, we manage every step with attention to detail, clear communication, and a focus on creating spaces that feel functional, comfortable, and visually refined.
                  </p>
                </div>
                <div className="section-btn wow fadeInUp" data-wow-delay="0.4s">
                  <a href="/contact" className="btn-default">Contact Us</a>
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
                    <h3>Initial Discussion</h3>
                    <p> We understand your space, ideas, and design expectations. </p>
                    <ul>
                      <li> Site visit & requirement discussion </li>
                      <li> Layout planning & space evaluation </li>
                    </ul>
                  </div>
                  <div className="how-works-item-no"><h2>01</h2></div>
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
                    <p>Layouts, materials, and interior concepts are carefully planned.</p>
                    <ul>
                      <li> 2D layouts, realistic 3D visualization & planning</li>
                      <li> Material, color & lighting selection </li>
                    </ul>
                  </div>
                  <div className="how-works-item-no"><h2>02</h2></div>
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
                    <h3>Project Execution</h3>
                    <p>The interior work is managed with precision and coordination.</p>
                    <ul>
                      <li>Interior construction & custom fit-outs solutions</li>
                      <li>Furniture, ceiling & flooring installation</li>
                    </ul>
                  </div>
                  <div className="how-works-item-no"><h2>03</h2></div>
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
                    <h3>Space Completion</h3>
                    <p>Final detailing and finishing bring the entire space together.</p>
                    <ul>
                      <li>Precise detailing & quality checks</li>
                      <li>Turnkey interior delivery solutions</li>
                    </ul>
                  </div>
                  <div className="how-works-item-no"><h2>04</h2></div>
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
                <p>
                  Let&apos;s make something great work together.{' '}
                  <a href="/contact">Get Free Quote</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

     


      {/* ─────────────────────────────────────────
          Our FAQs
      ───────────────────────────────────────── */}
      <div className="our-faqs">
        <div className="container">
          <div className="row">
            <div className="col-xl-5">
              <div className="faqs-content">
                <div className="section-title">
                  <h3 className="wow fadeInUp"> Frequently Asked Questions  </h3>
                  <h2 className="text-anime-style-3" data-cursor="-opaque">
                  Helping You Understand Our Interior Services
                  </h2>
                </div>
                <div className="contact-us-circle wow fadeInUp" data-wow-delay="0.2s">
                  <a href="/contact">
                    <img src="/assets/images/contact-us-circle.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>

            <div className="col-xl-7">
              <div className="faq-accordion" id="faqaccordion">

                {[
                  { id: 1, q: '01. What types of interior projects do you handle?',            open: true,  delay: '',     a: 'We work on residential, commercial, office, and customized interior projects designed around different space and lifestyle requirements.' },
                  { id: 2, q: '02. Do you provide complete interior execution services?',      open: false, delay: '0.2s', a: 'Yes, we manage everything from design planning and 3D visualization to execution, detailing, and final finishing.' },
                  { id: 3, q: '03. Can you customize the design according to our preferences?', open: false, delay: '0.4s', a: 'Absolutely. Every project is tailored around your style, space requirements, functionality, and overall vision.' },
                  { id: 4, q: '04. Do you offer 3D designs before starting the project?',     open: false, delay: '0.6s', a: 'Yes, we provide realistic 3D renders and walkthroughs to help you visualize the space before execution begins.' },
                  { id: 5, q: '05. How long does an interior project usually take?',           open: false, delay: '0.8s', a: 'Project timelines depend on the size and scope of the work, but we always focus on organized planning and timely delivery.' },
                ].map((faq) => (
                  <div
                    className="accordion-item wow fadeInUp"
                    key={faq.id}
                    {...(faq.delay ? { 'data-wow-delay': faq.delay } : {})}
                  >
                    <h2 className="accordion-header" id={`heading${faq.id}`}>
                      <button
                        className={`accordion-button${faq.open ? '' : ' collapsed'}`}
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#collapse${faq.id}`}
                        aria-expanded={faq.open ? 'true' : 'false'}
                        aria-controls={`collapse${faq.id}`}
                      >
                        {faq.q}
                      </button>
                    </h2>
                    <div
                      id={`collapse${faq.id}`}
                      className={`accordion-collapse collapse${faq.open ? ' show' : ''}`}
                      role="region"
                      aria-labelledby={`heading${faq.id}`}
                      data-bs-parent="#faqaccordion"
                    >
                      <div className="accordion-body">
                        <p>{faq.a}</p>
                      </div>
                    </div>
                  </div>
                ))}

              </div>
            </div>

            <div className="col-lg-12">
              <div className="faqs-counter-list wow fadeInUp" data-wow-delay="0.2s">
                {[
                  { count: '55',  suffix: '+', label: 'Expert Team Members' },
                  { count: '250', suffix: '+', label: 'Completed Projects' },
                  { count: '300', suffix: '+', label: '3D Renderings Delivered' },
                  { count: '98',  suffix: '%', label: 'Client Satisfaction Rate' },
                  { count: '250', suffix: '+', label: 'Vendor & Material Partners' },
                ].map((stat) => (
                  <div className="faqs-counter-item" key={stat.label}>
                    <h2><span className="counter">{stat.count}</span>{stat.suffix}</h2>
                    <p>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
        

  

      <Footer />
    </>
  );
}
