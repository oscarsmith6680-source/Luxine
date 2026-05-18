import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About Us - Luxine Architecture & Interior Design',
  description:
    'Learn about Luxine — designing spaces that feel like luxury home.',
};

export default function AboutPage() {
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
                <h1 className="text-anime-style-3" data-cursor="-opaque">About us</h1>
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
          What We Do
      ───────────────────────────────────────── */}
      <div className="what-we-do">
        <div className="container">
          <div className="row section-row">
            <div className="col-lg-12">
              <div className="section-title section-title-center">
                <h3 className="wow fadeInUp">What We Do</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                Creating Spaces That Feel Better to Live In?
                </h2>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-12">
              <div className="what-we-do-boxes">

                {/* Left item list */}
                <div className="what-we-item-list order-1">
                  <div className="what-we-item wow fadeInUp">
                    <div className="icon-box">
                      <img src="/assets/images/icon-what-we-do-1.svg" alt="" />
                    </div>
                    <div className="what-we-item-content">
                      <h3> Architectural Design </h3>
                      <p> We design modern structures that feel practical, refined, and built with long-term functionality in mind. </p>
                      <ul><li>Smart architectural planning with timeless visual appeal</li></ul>
                    </div>
                  </div>

                  <div className="what-we-item wow fadeInUp" data-wow-delay="0.2s">
                    <div className="icon-box">
                      <img src="/assets/images/icon-what-we-do-2.svg" alt="" />
                    </div>
                    <div className="what-we-item-content">
                      <h3> Interior Design & Styling </h3>
                      <p>From layouts to finishes, we create interiors that feel warm, balanced, and naturally connected to your lifestyle.</p>
                      <ul><li>Personalized interiors shaped around comfort and detail</li></ul>
                    </div>
                  </div>
                </div>

                {/* Centre image box */}
                <div className="what-we-image-box order-xl-2 order-3">
                  <div className="what-we-image-box-1">
                    <div className="what-we-image">
                      <figure className="image-anime">
                        <img src="/assets/images/what-we-do-image-1.jpg" alt="" />
                      </figure>
                    </div>
                  </div>
                  <div className="what-we-image-box-2">
                    <div className="contact-us-circle">
                      <a href="/contact">
                        <img src="/assets/images/contact-us-circle.svg" alt="" />
                      </a>
                    </div>
                    <div className="what-we-image">
                      <figure className="image-anime">
                        <img src="/assets/images/what-we-do-image-2.jpg" alt="" />
                      </figure>
                    </div>
                  </div>
                </div>

                {/* Right item list */}
                <div className="what-we-item-list order-xl-3 order-2">
                  <div className="what-we-item wow fadeInUp">
                    <div className="icon-box">
                      <img src="/assets/images/icon-what-we-do-3.svg" alt="" />
                    </div>
                    <div className="what-we-item-content">
                      <h3>3D Visualization & Planning</h3>
                      <p>We help you visualize the complete space before execution through realistic renders and detailed planning.</p>
                      <ul><li>3D concepts that bring clarity to every design decision</li></ul>
                    </div>
                  </div>

                  <div className="what-we-item wow fadeInUp" data-wow-delay="0.2s">
                    <div className="icon-box">
                      <img src="/assets/images/icon-what-we-do-4.svg" alt="" />
                    </div>
                    <div className="what-we-item-content">
                      <h3>Space Planning</h3>
                      <p> Every corner is planned carefully to improve flow, usability, and the overall feel of the environment. </p>
                      <ul><li>Functional layouts designed for better everyday living</li></ul>
                    </div>
                  </div>
                </div>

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
          Our Features
      ───────────────────────────────────────── */}
      <div className="our-features">
        <div className="container">
          <div className="row section-row align-items-center">
            <div className="col-xl-7">
              <div className="section-title">
                <h3 className="wow fadeInUp">Our Features</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                Spaces Designed to Work Beautifully Every Day
                </h2>
              </div>
            </div>
            <div className="col-xl-5">
              <div className="feature-counter-list wow fadeInUp" data-wow-delay="0.2s">
                <div className="feature-counter-item">
                  <h2><span className="counter">250</span>+</h2>
                  <h3> Interior Concepts & Spaces Successfully Delivered </h3>
                </div>
                <div className="feature-counter-item">
                  <h2><span className="counter">98</span>%</h2>
                  <h3>Client Satisfaction Through Quality & Detail</h3>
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
                  <a
                    href="https://www.youtube.com/watch?v=Y-x0efG1seA"
                    className="popup-video"
                    data-cursor-text="Play"
                  >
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
                      <h3> Detail Driven Planning </h3>
                      <p> Every space is carefully planned to improve comfort, movement, lighting, and overall usability. </p>
                    </div>
                  </div>
                  <div className="feature-item-body">
                    <ul><li> Layout-focused interiors designed for real living </li></ul>
                  </div>
                </div>

                <div className="feature-item wow fadeInUp" data-wow-delay="0.4s">
                  <div className="feature-item-header">
                    <div className="icon-box">
                      <img src="/assets/images/icon-our-features-2.svg" alt="" />
                    </div>
                    <div className="feature-item-content">
                      <h3> Material & Finish Selection </h3>
                      <p>We combine textures, materials, colors, and finishes that bring balance and character into the space.</p>
                    </div>
                  </div>
                  <div className="feature-item-body">
                    <ul><li>Coordinated interior styling with refined finishing</li></ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="our-feature-footer wow fadeInUp" data-wow-delay="0.4s">
                <div className="our-feature-footer-list">
                  <ul>
                    <li>Personalized Interior Concepts</li>
                    <li>Smart Space Planning</li>
                    <li>Modern Functional Interiors</li>
                    <li>Timeless Design Approach</li>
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
          Footer
      ───────────────────────────────────────── */}
      <Footer />
    </>
  );
}
