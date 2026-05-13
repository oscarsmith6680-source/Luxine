import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Our Projects - Luxine Architecture & Interior Design',
  description: 'Explore our portfolio of residential, commercial, and hospitality design projects.',
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      {/* Page Header Section */}
      <div className="page-header dark-section parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="page-header-box">
                <h1 className="text-anime-style-3" data-cursor="-opaque">OUR PROJECTS</h1>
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

      {/* Page Projects Grid */}
      <div className="page-projects">
        <div className="container">
          <div className="row">

            {/* Project 1 */}
            <div className="col-xl-4 col-md-6">
              <div className="project-item wow fadeInUp">
                <div className="project-item-image">
                  <figure className="image-anime">
                    <img src="/assets/images/our-project-image-1.jpg" alt="Luxe Penthouse Makeover" />
                  </figure>
                </div>
                <div className="project-item-content">
                  <h2>Luxe Penthouse Makeover</h2>
                  <ul>
                    <li>Luxury Interiors</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="col-xl-4 col-md-6">
              <div className="project-item wow fadeInUp" data-wow-delay="0.2s">
                <div className="project-item-image">
                  <figure className="image-anime">
                    <img src="/assets/images/our-project-image-2.jpg" alt="Modern Luxury Villa" />
                  </figure>
                </div>
                <div className="project-item-content">
                  <h2>Modern Luxury Villa</h2>
                  <ul>
                    <li>Residential Interior</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="col-xl-4 col-md-6">
              <div className="project-item wow fadeInUp" data-wow-delay="0.4s">
                <div className="project-item-image">
                  <figure className="image-anime">
                    <img src="/assets/images/our-project-image-3.jpg" alt="Boutique Hotel Interiors" />
                  </figure>
                </div>
                <div className="project-item-content">
                  <h2>Boutique Hotel Interiors</h2>
                  <ul>
                    <li>Hospitality Design</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Project 4 */}
            <div className="col-xl-4 col-md-6">
              <div className="project-item wow fadeInUp" data-wow-delay="0.6s">
                <div className="project-item-image">
                  <figure className="image-anime">
                    <img src="/assets/images/our-project-image-4.jpg" alt="Corporate Office Space" />
                  </figure>
                </div>
                <div className="project-item-content">
                  <h2>Corporate Office Space</h2>
                  <ul>
                    <li>Commercial Interior</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Project 5 */}
            <div className="col-xl-4 col-md-6">
              <div className="project-item wow fadeInUp" data-wow-delay="0.8s">
                <div className="project-item-image">
                  <figure className="image-anime">
                    <img src="/assets/images/our-project-image-5.jpg" alt="Contemporary Family Home" />
                  </figure>
                </div>
                <div className="project-item-content">
                  <h2>Contemporary Family Home</h2>
                  <ul>
                    <li>Luxury Interiors</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Project 6 */}
            <div className="col-xl-4 col-md-6">
              <div className="project-item wow fadeInUp" data-wow-delay="1s">
                <div className="project-item-image">
                  <figure className="image-anime">
                    <img src="/assets/images/our-project-image-6.jpg" alt="Scenic Rooftop Garden" />
                  </figure>
                </div>
                <div className="project-item-content">
                  <h2>Scenic Rooftop Garden</h2>
                  <ul>
                    <li>Residential Interior</li>
                  </ul>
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
