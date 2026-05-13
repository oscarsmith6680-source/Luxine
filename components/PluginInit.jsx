'use client';

/**
 * PluginInit — re-initialises jQuery/GSAP plugins on every App Router
 * navigation so they work correctly after client-side route changes.
 *
 * Skips the very first render so function.js can handle the initial load
 * as normal. Every subsequent pathname change triggers a clean re-boot of:
 *   • WOW.js      — fade-in animations on the new page
 *   • Swiper      — testimonial & project sliders
 *   • Waypoints   — skill-bar progress animations
 *   • GSAP        — .reveal image animations on service detail pages
 *   • Magnific    — popup-video lightbox
 */

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function PluginInit() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Let function.js handle the very first hard load
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // Give React time to paint the incoming page DOM before touching plugins
    const timer = setTimeout(reinitPlugins, 350);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

function reinitPlugins() {
  if (typeof window === 'undefined') return;

  const $ = window.jQuery;
  if (!$) return;

  // ── 1. WOW.js ─────────────────────────────────────────────────────────────
  // A fresh instance discovers every .wow element on the new page.
  if (window.WOW) {
    new window.WOW({ live: false }).init();
  }

  // ── 2. Swiper sliders ──────────────────────────────────────────────────────
  // Destroy any stale instance left on the element, then build a fresh one.
  if (window.Swiper) {
    const swipers = [
      {
        sel: '.testimonial-slider .swiper',
        cfg: {
          slidesPerView: 1,
          speed: 1000,
          spaceBetween: 30,
          loop: true,
          autoplay: { delay: 5000 },
          pagination: { el: '.testimonial-pagination', clickable: true },
          navigation: {
            nextEl: '.testimonial-button-next',
            prevEl: '.testimonial-button-prev',
          },
          breakpoints: { 1025: { slidesPerView: 2 } },
        },
      },
      {
        sel: '.project-slider .swiper',
        cfg: {
          slidesPerView: 1,
          speed: 2000,
          spaceBetween: 30,
          loop: true,
          autoplay: { delay: 5000 },
          breakpoints: {
            767: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1440: { slidesPerView: 4 },
          },
        },
      },
    ];

    swipers.forEach(({ sel, cfg }) => {
      const el = document.querySelector(sel);
      if (!el) return;
      // Destroy the previous Swiper instance so we start clean
      if (el.swiper) el.swiper.destroy(true, true);
      new window.Swiper(sel, cfg);
    });
  }

  // ── 3. Skill-bar progress animations (Waypoints) ──────────────────────────
  // Destroy element-level waypoints so the progress bars replay from 0.
  if ($.fn.waypoint && $('.skills-progress-bar').length) {
    $('.skills-progress-bar').waypoint('destroy');

    // Reset bar widths so the CSS animation is visible on re-entry
    $('.skillbar .count-bar').css('width', '0');

    $('.skills-progress-bar').waypoint(
      function () {
        $('.skillbar').each(function () {
          $(this)
            .find('.count-bar')
            .animate({ width: $(this).attr('data-percent') }, 2000);
        });
      },
      { offset: '70%' }
    );
  }

  // ── 4. GSAP .reveal image animation (service detail pages) ────────────────
  // Kill every stale ScrollTrigger from the previous page, then create fresh
  // ones for any .reveal elements that exist on the current page.
  if (window.gsap && window.ScrollTrigger) {
    window.ScrollTrigger.getAll().forEach((st) => st.kill());

    document.querySelectorAll('.reveal').forEach((container) => {
      const image = container.querySelector('img');
      if (!image) return;

      const tl = window.gsap.timeline({
        scrollTrigger: {
          trigger: container,
          toggleActions: 'play none none none',
        },
      });

      // Mirror the animation defined in function.js exactly
      tl.set(container, { autoAlpha: 1 });
      tl.from(container, 1, { xPercent: -100, ease: 'power2.out' });
      tl.from(image, 1, {
        xPercent: 100,
        scale: 1,
        delay: -1,
        ease: 'power2.out',
      });
    });

    // Immediately evaluate which triggers are already in the viewport
    window.ScrollTrigger.refresh();
  }

  // ── 5. Popup video lightbox ────────────────────────────────────────────────
  if ($.fn.magnificPopup && $('.popup-video').length) {
    $('.popup-video').magnificPopup({
      type: 'iframe',
      mainClass: 'mfp-fade',
      removalDelay: 160,
      preloader: false,
      fixedContentPos: true,
    });
  }
}
