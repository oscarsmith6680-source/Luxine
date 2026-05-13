import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Testimonials - Luxine Architecture & Interior Design',
  description: 'Read what our clients say about our architecture and interior design services.',
};

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />

      {/* Page Header Section */}
      <div className="page-header dark-section parallaxie">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="page-header-box">
                <h1 className="text-anime-style-3" data-cursor="-opaque">OUR TESTIMONIALS</h1>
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

      {/* Page Testimonials Section */}
      <div className="page-testimonials">
        <div className="container">
          <div className="row">

            {/* Testimonial 1 */}
            <div className="col-xl-4 col-md-6">
              <div className="testimonial-item wow fadeInUp">
                <div className="testimonial-item-header">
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

            {/* Testimonial 2 */}
            <div className="col-xl-4 col-md-6">
              <div className="testimonial-item wow fadeInUp" data-wow-delay="0.2s">
                <div className="testimonial-item-header">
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
                    <p>Interior Design Assistant</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="col-xl-4 col-md-6">
              <div className="testimonial-item wow fadeInUp" data-wow-delay="0.4s">
                <div className="testimonial-item-header">
                  <div className="testimonial-item-quote">
                    <img src="/assets/images/testimonial-item-quote.svg" alt="" />
                  </div>
                </div>
                <div className="testimonial-item-body">
                  <div className="testimonial-item-content">
                    <p>&quot; The architects and designers really understood our vision for the office space. The result is a modern, efficient workspace that impresses clients and inspires our team every day. &quot;</p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3>Kristin Watson</h3>
                    <p>Lead Architect</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 4 */}
            <div className="col-xl-4 col-md-6">
              <div className="testimonial-item wow fadeInUp" data-wow-delay="0.6s">
                <div className="testimonial-item-header">
                  <div className="testimonial-item-quote">
                    <img src="/assets/images/testimonial-item-quote.svg" alt="" />
                  </div>
                </div>
                <div className="testimonial-item-body">
                  <div className="testimonial-item-content">
                    <p>&quot; From initial consultation to project completion, the team guided me every step of the way. They turned my cramped apartment into a spacious, elegant, and functional home. &quot;</p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3>Kathryn Murphy</h3>
                    <p>Senior Interior Designer</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 5 */}
            <div className="col-xl-4 col-md-6">
              <div className="testimonial-item wow fadeInUp" data-wow-delay="0.8s">
                <div className="testimonial-item-header">
                  <div className="testimonial-item-quote">
                    <img src="/assets/images/testimonial-item-quote.svg" alt="" />
                  </div>
                </div>
                <div className="testimonial-item-body">
                  <div className="testimonial-item-content">
                    <p>&quot; Their expertise in commercial design is unmatched. The store layout is not only visually appealing but also highly functional, helping us enhance customer experience and increase sales. &quot;</p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3>Jerome Bell</h3>
                    <p>Head of Design</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 6 */}
            <div className="col-xl-4 col-md-6">
              <div className="testimonial-item wow fadeInUp" data-wow-delay="1s">
                <div className="testimonial-item-header">
                  <div className="testimonial-item-quote">
                    <img src="/assets/images/testimonial-item-quote.svg" alt="" />
                  </div>
                </div>
                <div className="testimonial-item-body">
                  <div className="testimonial-item-content">
                    <p>&quot; The team&apos;s approach to design is both creative and practical. They helped me reimagine my living space, and the result is a home that feels bigger, brighter, and more welcoming than I ever imagined. &quot;</p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3>Darlene Robertson</h3>
                    <p>Urban Planner</p>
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
