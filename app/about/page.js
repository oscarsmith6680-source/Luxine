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
                    <a href="/contact" className="btn-default">Contact now</a>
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
                  Crafting Architecture and Interiors With Purpose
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
                      <h3>Innovative Architectural Design</h3>
                      <p>We design buildings that are not just functional but also visually striking &amp; timeless.</p>
                      <ul><li>Custom building solutions combining aesthetics</li></ul>
                    </div>
                  </div>

                  <div className="what-we-item wow fadeInUp" data-wow-delay="0.2s">
                    <div className="icon-box">
                      <img src="/assets/images/icon-what-we-do-2.svg" alt="" />
                    </div>
                    <div className="what-we-item-content">
                      <h3>3D Visualization &amp; Planning</h3>
                      <p>We provide realistic 3D models and visual plans that let you experience your space before.</p>
                      <ul><li>Realistic 3D models for precise design clarity</li></ul>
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
                      <h3>Bespoke Interior Design</h3>
                      <p>From furniture layouts to lighting schemes craft spaces that are personalized, and inspiring.</p>
                      <ul><li>Personalized interiors blending elegance &amp; style</li></ul>
                    </div>
                  </div>

                  <div className="what-we-item wow fadeInUp" data-wow-delay="0.2s">
                    <div className="icon-box">
                      <img src="/assets/images/icon-what-we-do-4.svg" alt="" />
                    </div>
                    <div className="what-we-item-content">
                      <h3>Comprehensive Project Manage</h3>
                      <p>We oversee every aspect of your project, ensuring seamless coordination.</p>
                      <ul><li>Seamless coordination from concept completion</li></ul>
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
          Our Features
      ───────────────────────────────────────── */}
      <div className="our-features">
        <div className="container">
          <div className="row section-row align-items-center">
            <div className="col-xl-7">
              <div className="section-title">
                <h3 className="wow fadeInUp">Our Features</h3>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                  Creating Functional, Stylish, &amp; Timeless Spaces
                </h2>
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
                      <h3>Cutting Edge Technology</h3>
                      <p>Utilizing the latest software for 3D model, virtual walkthroughs.</p>
                    </div>
                  </div>
                  <div className="feature-item-body">
                    <ul><li>3D model for precise planning</li></ul>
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
                    <ul><li>Premium 3D visuals and mood</li></ul>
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
            {[
              { n: 1, title: 'Consultation',        body: 'We begin by understanding your life style, preferences, &amp; goals.', items: ['Capturing Your Unique Vision', 'Assessing Space'],        step: '01', delay: '' },
              { n: 2, title: 'Concept Development', body: 'Our team creates mood boards, layout sketches, etc.',                   items: ['Visualizing the Final Space in 3D', 'Integrating Functionality'], step: '02', delay: '0.2s' },
              { n: 3, title: 'Design Execution',    body: 'From material selection to furniture, lighting, and décor.',            items: ['Ensuring Functional Excellence', 'Managing Timelines'],    step: '03', delay: '0.4s' },
              { n: 4, title: 'Final Reveal',         body: 'We conduct a final walkthrough to ensure everything meets.',           items: ['Client Walkthrough &amp; Feedback', 'Presenting the Space'], step: '04', delay: '0.6s' },
            ].map((item) => (
              <div className="col-xl-3 col-md-6" key={item.n}>
                <div
                  className="how-works-item wow fadeInUp"
                  {...(item.delay ? { 'data-wow-delay': item.delay } : {})}
                >
                  <div className="icon-box">
                    <img src={`/assets/images/icon-how-works-item-${item.n}.svg`} alt="" />
                  </div>
                  <div className="how-works-item-body">
                    <div className="how-works-item-content">
                      <h3>{item.title}</h3>
                      <p dangerouslySetInnerHTML={{ __html: item.body }} />
                      <ul>
                        {item.items.map((li) => (
                          <li key={li} dangerouslySetInnerHTML={{ __html: li }} />
                        ))}
                      </ul>
                    </div>
                    <div className="how-works-item-no"><h2>{item.step}</h2></div>
                  </div>
                </div>
              </div>
            ))}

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
