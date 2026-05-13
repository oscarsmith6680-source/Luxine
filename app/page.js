import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Luxine - Architecture & Interior Design HTML Template',
  description:
    'Driven by innovation and guided by craftsmanship, we design architecture and interiors.',
};

export default function HomePage() {
  return (
    <>
      {/* ─────────────────────────────────────────
          Navbar (Topbar + Header)
      ───────────────────────────────────────── */}
      <Navbar />

      {/* ─────────────────────────────────────────
          Hero Section
      ───────────────────────────────────────── */}
      <div className="hero dark-section parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="hero-content">
                <div className="section-title">
                  <h1 className="text-anime-style-3" data-cursor="-opaque">
                    Architecture &amp; Interiors Crafted With Precision
                  </h1>
                
                </div>

                <div className="hero-body wow fadeInUp" data-wow-delay="0.4s">
                  <div className="hero-btn">
                    <a href="/contact" className="btn-default">Get Free Quote</a>
                  </div>
                  <div className="video-play-button">
                    <a
                      href="https://www.youtube.com/watch?v=Y-x0efG1seA"
                      className="popup-video"
                      data-cursor-text="Play"
                    >
                      <i className="fa-solid fa-play"></i>
                    </a>
                    <p>Watch Our Video</p>
                  </div>
                </div>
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
          About Us
      ───────────────────────────────────────── */}
      <div className="about-us">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-xl-5">
              <div className="about-us-images wow fadeInUp">
                <div className="about-us-image-box-1">
                  <div className="about-us-image">
                    <figure className="image-anime">
                      <img src="/assets/images/about-us-image-1.jpg" alt="" />
                    </figure>
                  </div>
                </div>
                <div className="about-us-image-box-2">
                  <div className="about-us-image-title">
                    <h2>Luxine</h2>
                  </div>
                  <div className="about-us-image">
                    <figure className="image-anime">
                      <img src="/assets/images/about-us-image-2.jpg" alt="" />
                    </figure>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-7">
              <div className="about-us-content">
                <div className="section-title">
                  <h3 className="wow fadeInUp">About Us</h3>
                  <h2 className="text-anime-style-3" data-cursor="-opaque">
                    Designing Spaces That Feel Like LUXURY Home
                  </h2>
                  <p className="wow fadeInUp" data-wow-delay="0.2s">
                    We create elegant, high end interiors that reflect comfort, sophistication,
                    and timeless beauty turning everyday living into a luxurious experience.
                  </p>
                </div>

                <div className="about-us-body">
                  <div className="about-us-list wow fadeInUp" data-wow-delay="0.4s">
                    <ul>
                      <li>We ensuring every project reflects both beauty.</li>
                      <li>We create spaces that are stylish, and efficient.</li>
                    </ul>
                  </div>

                  <div className="about-us-item-list wow fadeInUp" data-wow-delay="0.6s">
                    <div className="about-us-item">
                      <div className="about-us-item-header">
                        <div className="about-us-item-title"><h3>Our Mission</h3></div>
                        <div className="icon-box">
                          <img src="/assets/images/icon-about-item-1.svg" alt="" />
                        </div>
                      </div>
                      <div className="about-us-item-content">
                        <p>Our mission is to craft refined, elegant &amp; functional living space that redefine.</p>
                        <ul><li>To Deliver Thoughtfully Crafted and Spaces</li></ul>
                      </div>
                    </div>

                    <div className="about-us-item">
                      <div className="about-us-item-header">
                        <div className="about-us-item-title"><h3>Our Vision</h3></div>
                        <div className="icon-box">
                          <img src="/assets/images/icon-about-item-2.svg" alt="" />
                        </div>
                      </div>
                      <div className="about-us-item-content">
                        <p>Our vision is to become a trusted leader in architecture &amp; interior design.</p>
                        <ul><li>To Redefine Modern Living Through Design</li></ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="about-us-footer wow fadeInUp" data-wow-delay="0.8s">
                  <div className="about-us-btn">
                    <a href="/about" className="btn-default">More About Us</a>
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
                    <p>
                      Let&apos;s make something great work together.{' '}
                      <a href="/contact">Get Free Quote</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────
          Our Services
      ───────────────────────────────────────── */}
      <div className="our-services">
        <div className="container">
          <div className="row section-row align-items-center">
            <div className="col-xl-6">
              <div className="section-title">
                <h3 className="wow fadeInUp">Our Services</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                  Expert Design Service That Shape Beautiful Spaces
                </h2>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="section-content-btn">
                <div className="section-title-content wow fadeInUp" data-wow-delay="0.2s">
                  <p>
                    We provide end-to-end architectural and interior design solutions focused
                    on enhancing aesthetics, improving functionality, and bringing your ideas
                    to life.
                  </p>
                </div>
                <div className="section-btn wow fadeInUp" data-wow-delay="0.4s">
                  <a href="/services" className="btn-default">View All Services</a>
                </div>
              </div>
            </div>
          </div>

          <div className="row service-item-list">
            <div className="col-xl-3 col-md-6">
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
                      <h2><a href="/services/residential-architecture">Residential Architecture</a></h2>
                      <p>Designing modern, functional &amp; personalized high-quality homes</p>
                    </div>
                    <div className="service-item-btn">
                      <a href="/services/residential-architecture">
                        <img src="/assets/images/arrow-primary.svg" alt="" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6">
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
                      <h2><a href="/services/commercial-architecture">Commercial Architecture</a></h2>
                      <p>Creating innovative office space &amp; unique commercial buildings</p>
                    </div>
                    <div className="service-item-btn">
                      <a href="/services/commercial-architecture">
                        <img src="/assets/images/arrow-primary.svg" alt="" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6">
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
                      <h2><a href="/services/interior-design-styling">Interior Design &amp; Styling</a></h2>
                      <p>Curating elegant interiors with color, light, furniture &amp; material</p>
                    </div>
                    <div className="service-item-btn">
                      <a href="/services/interior-design-styling">
                        <img src="/assets/images/arrow-primary.svg" alt="" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6">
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
                      <h2><a href="/services/3d-visualization">3D Visualization</a></h2>
                      <p>Offering realistic 3D models and virtual walkthroughs</p>
                    </div>
                    <div className="service-item-btn">
                      <a href="/services/3d-visualization">
                        <img src="/assets/images/arrow-primary.svg" alt="" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="section-footer-text wow fadeInUp" data-wow-delay="0.4s">
                <p>
                  <span>Free</span>Discover Our Tailored Architecture &amp; Interior Services -{' '}
                  <a href="/contact">Where Style Meets Structure</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────
          Why Choose Us
      ───────────────────────────────────────── */}
      <div className="why-choose-us">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-xl-6">
              <div className="why-choose-content">
                <div className="section-title">
                  <h3 className="wow fadeInUp">Why Choose Us</h3>
                  <h2 className="text-anime-style-3" data-cursor="-opaque">
                    Your Trusted Partner From Start to Finish
                  </h2>
                  <p className="wow fadeInUp" data-wow-delay="0.2s">
                    We guide you through the design journey with transparency, professionalism,
                    and personalized service, ensuring a smooth, enjoyable, and stress-free
                    process.
                  </p>
                </div>

                <div className="why-choose-items-list wow fadeInUp" data-wow-delay="0.4s">
                  <div className="why-choose-item">
                    <div className="icon-box">
                      <img src="/assets/images/icon-why-choose-us-item.svg" alt="" />
                    </div>
                    <div className="why-choose-item-content">
                      <h3>Expertise You Can Trust</h3>
                      <p>
                        With years of experience and a team of skilled professionals, we deliver
                        innovative, functional, and beautifully crafted spaces that exceed
                        expectations.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="why-choose-progress-list">
                  <div className="skills-progress-bar">
                    <div className="skillbar" data-percent="85%">
                      <div className="skill-data">
                        <div className="skill-title">Residential Design</div>
                        <div className="skill-no">85%</div>
                      </div>
                      <div className="skill-progress">
                        <div className="count-bar"></div>
                      </div>
                    </div>
                  </div>
                  <div className="skills-progress-bar">
                    <div className="skillbar" data-percent="95%">
                      <div className="skill-data">
                        <div className="skill-title">Space Planning &amp; Layout</div>
                        <div className="skill-no">95%</div>
                      </div>
                      <div className="skill-progress">
                        <div className="count-bar"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="why-choose-btn wow fadeInUp" data-wow-delay="0.6s">
                  <a href="/contact" className="btn-default">Get in Touch</a>
                </div>
              </div>
            </div>

            <div className="col-xl-6">
              <div className="why-choose-images wow fadeInUp" data-wow-delay="0.2s">
                <div className="why-choose-image-box-1">
                  <div className="contact-us-circle">
                    <a href="/contact">
                      <img src="/assets/images/contact-us-circle.svg" alt="" />
                    </a>
                  </div>
                  <div className="why-choose-image">
                    <figure className="image-anime">
                      <img src="/assets/images/why-choose-image-1.jpg" alt="" />
                    </figure>
                  </div>
                </div>
                <div className="why-choose-image-box-2">
                  <div className="why-choose-image">
                    <figure className="image-anime">
                      <img src="/assets/images/why-choose-image-2.jpg" alt="" />
                    </figure>
                  </div>
                  <div className="why-choose-counter-box">
                    <h2><span className="counter">5000</span>+</h2>
                    <h3>Hours of Design Work</h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="section-footer-text section-satisfy-img wow fadeInUp" data-wow-delay="0.8s">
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
          Intro Video
      ───────────────────────────────────────── */}
      <div className="intro-video-box">
        <div className="container-fluid">
          <div className="row no-gutters">
            <div className="col-lg-12">
              <div className="intro-video wow fadeInUp" data-wow-delay="0.2s">
                <div className="intro-video-image">
                  <figure>
                    <img src="/assets/images/intro-video-image.jpg" alt="" />
                  </figure>
                </div>
                <div className="video-play-button">
                  <a
                    href="https://www.youtube.com/watch?v=Y-x0efG1seA"
                    className="popup-video"
                    data-cursor-text="Play"
                  >
                    Play
                  </a>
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
                <h3 className="wow fadeInUp">How It Works</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                  Transforming Your Ideas Into Stunning Spaces
                </h2>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="section-content-btn">
                <div className="section-title-content wow fadeInUp" data-wow-delay="0.2s">
                  <p>
                    From initial consultation to final execution, our structured design process
                    ensures every project is handled with creativity, precision, and attention
                    to detail.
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
                    <h3>Consultation</h3>
                    <p>We begin by understanding your life style, preferences, &amp; goals.</p>
                    <ul>
                      <li>Capturing Your Unique Vision</li>
                      <li>Assessing Space</li>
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
                    <p>Our team creates mood boards, layout sketches, etc.</p>
                    <ul>
                      <li>Visualizing the Final Space in 3D</li>
                      <li>Integrating Functionality</li>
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
                    <h3>Design Execution</h3>
                    <p>From material selection to furniture, lighting, and décor.</p>
                    <ul>
                      <li>Ensuring Functional Excellence</li>
                      <li>Managing Timelines</li>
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
                    <h3>Final Reveal</h3>
                    <p>We conduct a final walkthrough to ensure everything meets.</p>
                    <ul>
                      <li>Client Walkthrough &amp; Feedback</li>
                      <li>Presenting the Space</li>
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
          Our Pricing
      ───────────────────────────────────────── */}
      <div className="our-pricing">
        <div className="container">
          <div className="row section-row">
            <div className="col-lg-12">
              <div className="section-title section-title-center">
                <h3 className="wow fadeInUp">Our Pricing Plans</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                  Simple &amp; Transparent Pricing
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                  We believe in honest pricing with no hidden costs. Our clear packages are
                  designed to offer complete transparency and value at every stage of your
                  project.
                </p>
              </div>
            </div>
          </div>

          <div className="row">
            {[
              { name: 'Basic Package',    price: '$1999.00',  icon: 1, delay: '' },
              { name: 'Standard Package', price: '$2999.00',  icon: 2, delay: '0.2s' },
              { name: 'Premium Package',  price: '$10999.00', icon: 3, delay: '0.4s' },
            ].map((plan) => (
              <div className="col-xl-4 col-md-6" key={plan.name}>
                <div
                  className="pricing-item wow fadeInUp"
                  {...(plan.delay ? { 'data-wow-delay': plan.delay } : {})}
                >
                  <div className="pricing-item-header">
                    <div className="icon-box">
                      <img src={`/assets/images/icon-pricing-${plan.icon}.svg`} alt="" />
                    </div>
                    <div className="pricing-item-title">
                      <h3>{plan.name}</h3>
                      <p>Per Month</p>
                    </div>
                    <div className="pricing-item-content">
                      <p>
                        This package provides foundational design support to elevate your
                        space effortlessly.
                      </p>
                    </div>
                  </div>
                  <div className="pricing-item-body">
                    <div className="pricing-item-list">
                      <h3>What&apos;s Included:</h3>
                      <ul>
                        <li>Premium 3D visuals &amp; moodboards</li>
                        <li>Material sourcing &amp; vendor manages</li>
                      </ul>
                    </div>
                    <div className="pricing-item-price">
                      <h2>{plan.price} <sub>/Monthly</sub></h2>
                    </div>
                    <div className="pricing-item-btn">
                      <a href="/contact" className="btn-default">Get Started With Plan</a>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="col-lg-12">
              <div className="pricing-benefit-list wow fadeInUp" data-wow-delay="0.6s">
                <ul>
                  <li>
                    <img src="/assets/images/icon-pricing-benefit-1.svg" alt="" />
                    Get 30 day free trial
                  </li>
                  <li>
                    <img src="/assets/images/icon-pricing-benefit-2.svg" alt="" />
                    No any hidden fee pay
                  </li>
                  <li>
                    <img src="/assets/images/icon-pricing-benefit-3.svg" alt="" />
                    You can cancel anytime
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────
          Our Testimonials
      ───────────────────────────────────────── */}
      <div className="our-testimonials">
        <div className="container">
          <div className="row section-row">
            <div className="col-lg-12">
              <div className="section-title section-title-center">
                <h3 className="wow fadeInUp">Our Testimonials</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                  Voices of Appreciation from Our Happy Clients
                </h2>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-xl-4 col-md-6">
              <div className="testimonial-image-box wow fadeInUp">
                <div className="testimonial-image">
                  <figure className="image-anime">
                    <img src="/assets/images/our-testimonial-image.jpg" alt="" />
                  </figure>
                </div>
                <div className="testimonial-client-box">
                  <div className="satisfy-client-images">
                    {[1, 2, 3, 4].map((n) => (
                      <div className="satisfy-client-image" key={n}>
                        <figure className="image-anime">
                          <img src={`/assets/images/author-${n}.jpg`} alt="" />
                        </figure>
                      </div>
                    ))}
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

            {/* Testimonials Swiper — initialised by function.js */}
            <div className="col-xl-8 col-md-6">
              <div className="testimonial-slider wow fadeInUp" data-wow-delay="0.2s">
                <div className="swiper">
                  <div className="swiper-wrapper" data-cursor-text="Drag">

                    <div className="swiper-slide">
                      <div className="testimonial-item">
                        <div className="testimonial-item-header">
                          {/* <div className="testimonial-item-logo">
                            <img src="/assets/images/testimonial-company-logo-1.svg" alt="" />
                          </div> */}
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
                          {/* <div className="testimonial-item-logo">
                            <img src="/assets/images/testimonial-company-logo-2.svg" alt="" />
                          </div> */}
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
                          {/* <div className="testimonial-item-logo">
                            <img src="/assets/images/testimonial-company-logo-3.svg" alt="" />
                          </div> */}
                          <div className="testimonial-item-quote">
                            <img src="/assets/images/testimonial-item-quote.svg" alt="" />
                          </div>
                        </div>
                        <div className="testimonial-item-body">
                          <div className="testimonial-item-content">
                            <p>&quot; Our stay was magical! Waking up to the sounds nature while enjoying comfort of bed was the best of worlds. The team made everything seamless, from check-in to organizing.&quot;</p>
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
                <p>
                  Experience design where vision and precision come together beautifully -{' '}
                  <a href="/contact">Contact Us Today</a>
                </p>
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

      {/* ─────────────────────────────────────────
          Our FAQs
      ───────────────────────────────────────── */}
      <div className="our-faqs">
        <div className="container">
          <div className="row">
            <div className="col-xl-5">
              <div className="faqs-content">
                <div className="section-title">
                  <h3 className="wow fadeInUp">Frequently Asked Questions</h3>
                  <h2 className="text-anime-style-3" data-cursor="-opaque">
                    Your Design Questions Clearly Explained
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
                  { id: 1, q: 'Q1. Can you work with my existing furniture or layout?',                      open: true,  delay: '' },
                  { id: 2, q: 'Q2. What is the estimated cost for a design project?',                       open: false, delay: '0.2s' },
                  { id: 3, q: 'Q3. Do you offer both residential and commercial design services?',          open: false, delay: '0.4s' },
                  { id: 4, q: 'Q4. Will I be involved in selecting materials and finishes?',                open: false, delay: '0.6s' },
                  { id: 5, q: 'Q5. Can you handle end-to-end execution along with design?',                 open: false, delay: '0.8s' },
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
                        <p>
                          Absolutely. We can incorporate your existing furniture, décor, and
                          layout preferences into the new design to maintain continuity and
                          budget efficiency.
                        </p>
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

     

      {/* ─────────────────────────────────────────
          Footer
      ───────────────────────────────────────── */}
      <Footer />
    </>
  );
}
