import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Luxine - Architecture & Interior Design',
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
                  Designing Modern Interiors <br /> with Purpose & Style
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
                  High-Expertise in Delivering Quality Interior Projects
                  </h2>
                  <p className="wow fadeInUp" data-wow-delay="0.2s">
                  We’ve refined our expertise in interior design and construction, creating spaces that feel welcoming, functional, and thoughtfully built for everyday living.
                  </p>
                </div>

                <div className="about-us-body">
                  <div className="about-us-list wow fadeInUp" data-wow-delay="0.4s">
                    <ul>
                      <li> Thoughtfully designed residential and commercial interiors </li>
                      <li> Functional spaces crafted with comfort, detail, and lasting quality</li>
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
                        <p>Our mission is to transform ordinary spaces into practical, welcoming environments connected to the people who use them every day.</p>
                        <ul><li>To Create Interiors That Balance Comfort, Function & Character</li></ul>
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
                        <p>Our vision is to design spaces that leave a lasting impression through thoughtful planning, refined aesthetics, and meaningful living experiences.</p>
                        <ul><li>To Shape Modern Interiors That Feel Timeless & Human-Centered</li></ul>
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
                Creating Interiors for Homes & Workspaces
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
            <div className="col-12 col-md-6 col-lg-4">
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
                      <p>Designing comfortable, modern homes with timeless architectural detail.</p>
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

            <div className="col-12 col-md-6 col-lg-4">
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
                      <p> Creating practical and visually refined commercial spaces that support business growth  </p>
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

            <div className="col-12 col-md-6 col-lg-4">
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
                      <p>Crafting warm, elegant interiors through thoughtful layouts, materials, and personalized styling.</p>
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

            <div className="col-12 col-md-6 col-lg-4">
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
                      <p>Creating realistic 3D visuals and walkthroughs to preview your space before execution.</p>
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

            <div className="col-12 col-md-6 col-lg-4">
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
                      <h2><a href="/services/renovation-remodeling">Renovation &amp; Remodeling</a></h2>
                      <p>Modernizing spaces through smart upgrades and refined interior improvements.</p>
                    </div>
                    <div className="service-item-btn">
                      <a href="/services/renovation-remodeling">
                        <img src="/assets/images/arrow-primary.svg" alt="" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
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
                      <h2><a href="/services/landscape-design">Landscape Design</a></h2>
                      <p>Designing outdoor spaces with greenery, pathways, and balanced layouts.</p>
                    </div>
                    <div className="service-item-btn">
                      <a href="/services/landscape-design">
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
                  We Design Spaces that Feel Like Home
                  </h2>
                  <p className="wow fadeInUp" data-wow-delay="0.2s">
                  We create interiors that feel warm, functional, and comfortable spaces designed around the way you truly live and experience them every day.
                  </p>
                </div>

                <div className="why-choose-items-list wow fadeInUp" data-wow-delay="0.4s">
                  <div className="why-choose-item">
                    <div className="icon-box">
                      <img src="/assets/images/icon-why-choose-us-item.svg" alt="" />
                    </div>
                    <div className="why-choose-item-content">
                      <h3> Expertise You Can Trust </h3>
                      <p>
                      With a strong focus on quality craftsmanship and practical design, we create interiors that balance comfort, aesthetics, and everyday functionality.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="why-choose-progress-list">
                  <div className="skills-progress-bar">
                    <div className="skillbar" data-percent="85%">
                      <div className="skill-data">
                        <div className="skill-title">Custom Interior Solutions </div>
                        <div className="skill-no">90%</div>
                      </div>
                      <div className="skill-progress">
                        <div className="count-bar"></div>
                      </div>
                    </div>
                  </div>
                  <div className="skills-progress-bar">
                    <div className="skillbar" data-percent="95%">
                      <div className="skill-data">
                        <div className="skill-title">Space Planning & Functionality </div>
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
                    <h2><span className="counter">300</span>+</h2>
                    <h3>Interior Projects Completed</h3>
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
                Let’s Create a Space You’ll Love .{' '}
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
          Our Pricing
      ───────────────────────────────────────── */}
      <div className="our-pricing">
        <div className="container">
          <div className="row section-row">
            <div className="col-lg-12">
              <div className="section-title section-title-center">
                <h3 className="wow fadeInUp"> Pricing Plans</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                Designed Around Your Project Vision
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                Simple and transparent pricing options made for residential and commercial interior projects.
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
                <h3 className="wow fadeInUp"> Client Testimonials </h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                Experiences That Reflect Our Work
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
                            <p> We had a rough idea of what we wanted, but they helped us bring everything together in a way that actually felt like us. The house feels calmer, warmer, and much more comfortable now. </p>
                          </div>
                          <div className="testimonial-author-content">
                            <h3>Emily Carter</h3>
                            {/* <p>Homeowner</p> */}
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
                            <p> I was honestly worried the process would be stressful, but the team made everything feel organized and easy. They kept us updated, listened carefully, and delivered exactly what they promised. </p>
                          </div>
                          <div className="testimonial-author-content">
                            <h3>Michael Anderson</h3>
                           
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
                            <p>What I loved most was that the design never felt too flashy or forced. It feels modern, but still cozy and practical for everyday life.</p>
                          </div>
                          <div className="testimonial-author-content">
                            <h3>Jessica Miller</h3>
                          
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
                Creating Interiors with Care, Detail & Purpose -{' '}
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

     

      {/* ─────────────────────────────────────────
          Footer
      ───────────────────────────────────────── */}
      <Footer />
    </>
  );
}
