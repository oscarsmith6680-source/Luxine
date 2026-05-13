import Script from 'next/script';
import PluginInit from '@/components/PluginInit';

export const metadata = {
  title: 'Luxine - Architecture & Interior Design',
  description: 'Luxine Architecture & Interior Design',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />

        {/* Bootstrap CSS */}
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />

        {/* Plugin CSS */}
        <link rel="stylesheet" href="/assets/css/slicknav.min.css" />
        <link rel="stylesheet" href="/assets/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/assets/css/all.min.css" />
        <link rel="stylesheet" href="/assets/css/animate.css" />
        <link rel="stylesheet" href="/assets/css/magnific-popup.css" />
        <link rel="stylesheet" href="/assets/css/mousecursor.css" />

        {/* Main Custom CSS */}
        <link rel="stylesheet" href="/assets/css/custom.css" />
      </head>

      <body>
        <PluginInit />
        {children}

        {/* jQuery — must load before all plugins */}
        <Script src="/assets/js/jquery-3.7.1.min.js" strategy="beforeInteractive" />

        {/* Bootstrap JS */}
        <Script src="/assets/js/bootstrap.min.js" strategy="afterInteractive" />

        {/* Validator */}
        <Script src="/assets/js/validator.min.js" strategy="afterInteractive" />

        {/* SlickNav */}
        <Script src="/assets/js/jquery.slicknav.js" strategy="afterInteractive" />

        {/* Swiper */}
        <Script src="/assets/js/swiper-bundle.min.js" strategy="afterInteractive" />

        {/* Counter */}
        <Script src="/assets/js/jquery.waypoints.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/jquery.counterup.min.js" strategy="afterInteractive" />

        {/* Magnific Popup */}
        <Script src="/assets/js/jquery.magnific-popup.min.js" strategy="afterInteractive" />

        {/* SmoothScroll */}
        <Script src="/assets/js/SmoothScroll.js" strategy="afterInteractive" />

        {/* Parallax */}
        <Script src="/assets/js/parallaxie.js" strategy="afterInteractive" />

        {/* MagicCursor */}
        <Script src="/assets/js/gsap.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/magiccursor.js" strategy="afterInteractive" />

        {/* Text Effects */}
        <Script src="/assets/js/SplitText.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/ScrollTrigger.min.js" strategy="afterInteractive" />

        {/* YouTube Player */}
        <Script src="/assets/js/jquery.mb.YTPlayer.min.js" strategy="afterInteractive" />

        {/* WOW Animations */}
        <Script src="/assets/js/wow.min.js" strategy="afterInteractive" />

        {/* Main Custom JS */}
        <Script src="/assets/js/function.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
