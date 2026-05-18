'use client';

/**
 * PluginInit — re-initialises jQuery/GSAP plugins on every App Router
 * navigation so they work correctly after client-side route changes.
 *
 * Skips the very first render so function.js can handle the initial load.
 * globals from function.js (__luxine*) are used where the original script
 * owns complex behaviour (heading SplitText, contact validator).
 */

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const REINIT_DELAY_MS = 350;

export default function PluginInit() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    let cancelled = false;
    const timer = setTimeout(() => {
      if (cancelled) return;
      try {
        reinitPlugins();
      } catch (e) {
        if (process.env.NODE_ENV === 'development') {
          console.warn('[PluginInit] reinitPlugins failed:', e);
        }
      }
    }, REINIT_DELAY_MS);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}

function safe(name, fn) {
  try {
    fn();
  } catch (e) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`[PluginInit] ${name}:`, e);
    }
  }
}

function reinitPlugins() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const $ = window.jQuery;
  if (!$) return;

  const $win = $(window);

  safe('WOW', () => {
    if (window.WOW) {
      new window.WOW({ live: false }).init();
    }
  });

  const swiperConfigs = [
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
    {
      sel: '.testimonial-slider-metal .swiper',
      cfg: {
        slidesPerView: 1,
        speed: 1000,
        spaceBetween: 30,
        loop: true,
        autoplay: { delay: 5000 },
        pagination: { el: '.testimonial-pagination-metal', clickable: true },
        navigation: {
          nextEl: '.testimonial-button-next-metal',
          prevEl: '.testimonial-button-prev-metal',
        },
        breakpoints: {
          767: { slidesPerView: 2 },
          1440: { slidesPerView: 3 },
        },
      },
    },
    {
      sel: '.testimonial-slider-elite .swiper',
      cfg: {
        slidesPerView: 1,
        speed: 1000,
        spaceBetween: 30,
        loop: true,
        autoplay: { delay: 5000 },
        pagination: { el: '.testimonial-pagination-elite', clickable: true },
        navigation: {
          nextEl: '.testimonial-button-next-elite',
          prevEl: '.testimonial-button-prev-elite',
        },
        breakpoints: {
          768: { slidesPerView: 2 },
          1025: { slidesPerView: 3 },
          1500: { slidesPerView: 4 },
        },
      },
    },
    {
      sel: '.project-company-slider .swiper',
      cfg: {
        slidesPerView: 2,
        speed: 2000,
        spaceBetween: 30,
        loop: true,
        autoplay: { delay: 5000 },
        breakpoints: {
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1440: { slidesPerView: 5 },
        },
      },
    },
  ];

  if (window.Swiper) {
    swiperConfigs.forEach(({ sel, cfg }, idx) => {
      safe(`Swiper[${idx}]`, () => {
        const el = document.querySelector(sel);
        if (!el) return;
        if (el.swiper) {
          el.swiper.destroy(true, true);
        }
        new window.Swiper(el, cfg);
      });
    });
  }

  function bindSkillWaypoints(containerSel, skillbarSel, countBarSel) {
    if (!$.fn.waypoint) return;
    const $containers = $(containerSel);
    if (!$containers.length) return;

    try {
      $containers.each(function () {
        const el = this;
        if (el._waypoints && Object.keys(el._waypoints).length) {
          $(el).waypoint('destroy');
        }
      });
    } catch (e) {
      /* ignore */
    }

    $(`${skillbarSel} ${countBarSel}`).css('width', '0');

    try {
      $containers.waypoint(
        function () {
          $(skillbarSel).each(function () {
            $(this)
              .find(countBarSel)
              .animate({ width: $(this).attr('data-percent') }, 2000);
          });
        },
        { offset: '70%' }
      );
    } catch (e) {
      /* ignore */
    }
  }

  safe('waypoints skills', () => {
    bindSkillWaypoints('.skills-progress-bar', '.skillbar', '.count-bar');
    bindSkillWaypoints(
      '.skills-progress-bar-metal',
      '.skillbar-metal',
      '.count-bar-metal'
    );
  });

  safe('counterUp', () => {
    if (!$.fn.counterUp || !$('.counter').length) return;
    $('.counter').counterUp({ delay: 6, time: 3000 });
  });

  safe('reveal & text animations', () => {
    const fn = window.__luxineReinitAnimations;
    if (typeof fn !== 'function') return;
    try { fn(); } catch (e) { /* ignore */ }
  });

  safe('magnific popup-video', () => {
    if (!$.fn.magnificPopup || !$('.popup-video').length) return;
    try {
      $('.popup-video').each(function () {
        try {
          $(this).magnificPopup('destroy');
        } catch (e) {
          /* not initialised or already torn down */
        }
      });
    } catch (e) {
      /* ignore */
    }
    $('.popup-video').magnificPopup({
      type: 'iframe',
      mainClass: 'mfp-fade',
      removalDelay: 160,
      preloader: false,
      fixedContentPos: true,
    });
  });

  safe('magnific gallery', () => {
    if (!$.fn.magnificPopup || !$('.gallery-items').length) return;
    try {
      $('.gallery-items').magnificPopup('destroy');
    } catch (e) {
      /* not initialised */
    }
    try {
      $('.gallery-items').magnificPopup({
        delegate: 'a',
        type: 'image',
        closeOnContentClick: false,
        closeBtnInside: false,
        mainClass: 'mfp-with-zoom',
        image: { verticalFit: true },
        gallery: { enabled: true },
        zoom: {
          enabled: true,
          duration: 300,
          opener: function (element) {
            return element.find('img');
          },
        },
      });
    } catch (e) {
      /* ignore */
    }
  });

  safe('slicknav', () => {
    if (!$.fn.slicknav) return;
    const $menu = $('#menu');
    const $rm = $('.responsive-menu');
    if (!$menu.length || !$rm.length) return;
    try {
      $rm.empty();
      $menu.slicknav({
        label: '',
        prependTo: '.responsive-menu',
      });
    } catch (e) {
      /* ignore */
    }
  });

  safe('parallaxie', () => {
    if (!$.fn.parallaxie) return;
    const $parallaxie = $('.parallaxie');
    if (!$parallaxie.length) return;
    try {
      if ($win.width() > 1024 && $win.width() > 768) {
        $parallaxie.parallaxie({ speed: 0.55, offset: 0 });
      }
    } catch (e) {
      /* ignore */
    }
  });

  safe('service-item hover', () => {
    const $service_item_list = $('.service-item-list');
    if (!$service_item_list.length) return;
    const $service_item = $service_item_list.find('.service-item');
    if (!$service_item.length) return;
    $service_item.off('mouseenter.luxine mouseleave.luxine');
    $service_item.on({
      'mouseenter.luxine': function () {
        if (!$(this).hasClass('active')) {
          $service_item.removeClass('active');
          $(this).addClass('active');
        }
      },
      'mouseleave.luxine': function () {},
    });
  });

  safe('contact form (function.js)', () => {
    const fn = window.__luxineBindContactForm;
    if (typeof fn !== 'function') return;
    try {
      fn();
    } catch (e) {
      /* ignore */
    }
  });
}
