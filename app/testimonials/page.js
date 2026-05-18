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
                    <p> We honestly didn’t know where to start with the redesign, but they made the whole process feel simple. The house finally feels like our home now.</p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3>Emily Carter</h3>
                    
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
                    <p>I liked that they focused on what would actually work for our daily life, not just what looked good in pictures. The space feels comfortable and practical.</p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3> Michael Harris </h3>
                   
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
                    <p>The team was super easy to work with. They listened to our ideas, gave honest suggestions, and never made the process feel stressful.</p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3>Jessica Moore</h3>
                   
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
                    <p>We’ve had so many compliments from friends since the renovation. Everything feels clean, warm, and really well put together.</p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3>Daniel Reed</h3>
                  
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
                    <p>I was worried the design would feel too modern or cold, but they balanced everything perfectly. It feels cozy while still looking elegant.</p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3>Olivia Scott</h3>
                   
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
                    <p>They paid attention to little details we probably would’ve never thought about ourselves, and those details honestly made the biggest difference.</p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3>Ryan Mitchell</h3>
                    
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
                    <p> They didn’t just decorate the space they really helped improve how we use it. Everything feels more open and organized now. </p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3> Chloe Adams </h3>
                    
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
                    <p> The final result looked beautiful, but more importantly, it feels good to actually live in the space every day. That’s what stood out to me. </p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3>Ethan Cooper</h3>
                    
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
                    <p>What I appreciated most was the communication. We always knew what was happening, and they were patient with every change we requested.</p>
                  </div>
                  <div className="testimonial-author-content">
                    <h3>Sophia Walker</h3>
                    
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
