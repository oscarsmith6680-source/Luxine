(function ($) {
    "use strict";
	
	var $window = $(window); 
	var $body = $('body'); 

	/* Sticky Header */	
	if($('.active-sticky-header').length){
		$window.on('resize', function(){
			setHeaderHeight();
		});

		function setHeaderHeight(){
	 		$("header.active-sticky-header").css("height", $('header.active-sticky-header .header-sticky').outerHeight());
		}	
	
		$window.on("scroll", function() {
			var fromTop = $(window).scrollTop();
			setHeaderHeight();
			var headerHeight = $('header.active-sticky-header .header-sticky').outerHeight()
			$("header.active-sticky-header .header-sticky").toggleClass("hide", (fromTop > headerHeight + 100));
			$("header.active-sticky-header .header-sticky").toggleClass("active", (fromTop > 600));
		});
	}	
	
	/* Slick Menu JS */
	$('#menu').slicknav({
		label : '',
		prependTo : '.responsive-menu'
	});

	if($("a[href='#top']").length){
		$(document).on("click", "a[href='#top']", function() {
			$("html, body").animate({ scrollTop: 0 }, "slow");
			return false;
		});
	}

	/* Project Slider JS */
	if ($('.project-slider').length) {
		const project_slider = new Swiper('.project-slider .swiper', {
			slidesPerView : 1,
			speed: 2000,
			spaceBetween: 30,
			loop: true,
			autoplay: {
				delay: 5000,
			},
			breakpoints: {
				767:{
					slidesPerView: 2,
				},
				1024:{
					slidesPerView: 3,
				},
				1440:{
				  	slidesPerView: 4,
				},
			}
		});
	}

	/* Project Slider JS */
	if ($('.project-company-slider').length) {
		const project_company_slider = new Swiper('.project-company-slider .swiper', {
			slidesPerView : 2,
			speed: 2000,
			spaceBetween: 30,
			loop: true,
			autoplay: {
				delay: 5000,
			},
			breakpoints: {
				768:{
				  	slidesPerView: 3,
				},
				1024:{
					slidesPerView: 4,
				},
				1440:{
				  	slidesPerView: 5,
				},
			}
		});
	}

	/* testimonial Slider JS */
	if ($('.testimonial-slider').length) {
		const testimonial_slider = new Swiper('.testimonial-slider .swiper', {
			slidesPerView : 1,
			speed: 1000,
			spaceBetween: 30,
			loop: true,
			autoplay: {
				delay: 5000,
			},
			pagination: {
				el: '.testimonial-pagination',
				clickable: true,
			},
			navigation: {
				nextEl: '.testimonial-button-next',
				prevEl: '.testimonial-button-prev',
			},
			breakpoints: {
				1025:{
					slidesPerView: 2,
				}
			}
		});
	}

	/* testimonial Slider JS */
	if ($('.testimonial-slider-metal').length) {
		const testimonial_slider_metal = new Swiper('.testimonial-slider-metal .swiper', {
			slidesPerView : 1,
			speed: 1000,
			spaceBetween: 30,
			loop: true,
			autoplay: {
				delay: 5000,
			},
			pagination: {
				el: '.testimonial-pagination-metal',
				clickable: true,
			},
			navigation: {
				nextEl: '.testimonial-button-next-metal',
				prevEl: '.testimonial-button-prev-metal',
			},
			breakpoints: {
				767:{
					slidesPerView: 2,
				},
				1440:{
					slidesPerView: 3,
				}
			}
		});
	}

	/* testimonial Slider Elite JS */
	if ($('.testimonial-slider-elite').length) {
		const testimonial_slider_elite = new Swiper('.testimonial-slider-elite .swiper', {
			slidesPerView : 1,
			speed: 1000,
			spaceBetween: 30,
			loop: true,
			autoplay: {
				delay: 5000,
			},
			pagination: {
				el: '.testimonial-pagination-elite',
				clickable: true,
			},
			navigation: {
				nextEl: '.testimonial-button-next-elite',
				prevEl: '.testimonial-button-prev-elite',
			},
			
			breakpoints: {
				768:{
					slidesPerView: 2,
				},
				1025:{
					slidesPerView: 3,
				},
				1500:{
					slidesPerView: 4,
				},
			}
		});
	}
	
	/* Skill Bar */
	if ($('.skills-progress-bar').length) {
		$('.skills-progress-bar').waypoint(function() {
			$('.skillbar').each(function() {
				$(this).find('.count-bar').animate({
				width:$(this).attr('data-percent')
				},2000);
			});
		},{
			offset: '70%'
		});
	}

	/* Skill Bar Metal */
	if ($('.skills-progress-bar-metal').length) {
		$('.skills-progress-bar-metal').waypoint(function() {
			$('.skillbar-metal').each(function() {
				$(this).find('.count-bar-metal').animate({
				width:$(this).attr('data-percent')
				},2000);
			});
		},{
			offset: '70%'
		});
	}

	/* Youtube Background Video JS */
	if ($('#herovideo').length) {
		var myPlayer = $("#herovideo").YTPlayer();
	}

	/* Init Counter */
	if ($('.counter').length) {
		$('.counter').counterUp({ delay: 6, time: 3000 });
	}

	/* Image Reveal Animation (IntersectionObserver — replaces GSAP) */
	function initRevealAnimations() {
		var els = document.querySelectorAll('.reveal:not(.is-revealed)');
		if (!els.length) return;
		var observer = new IntersectionObserver(function(entries) {
			entries.forEach(function(entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-revealed');
					observer.unobserve(entry.target);
				}
			});
		}, { threshold: 0.15 });
		els.forEach(function(el) { observer.observe(el); });
	}

	/* Text Heading Animations (IntersectionObserver — replaces GSAP SplitText) */
	function initTextAnimations() {
		var sel = '.text-anime-style-1:not(.is-visible),' +
		          '.text-anime-style-2:not(.is-visible),' +
		          '.text-anime-style-3:not(.is-visible),' +
		          '.text-effect:not(.is-visible)';
		var els = document.querySelectorAll(sel);
		if (!els.length) return;
		var vh = window.innerHeight;
		var observer = new IntersectionObserver(function(entries) {
			entries.forEach(function(entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target);
				}
			});
		}, { threshold: 0.1 });
		els.forEach(function(el) {
			if (!el.classList.contains('is-visible')) {
				var rect = el.getBoundingClientRect();
				if (rect.top < vh) {
					/* Already in viewport on load — show immediately */
					el.classList.add('is-visible');
				} else {
					/* Below fold — prep for scroll-in animation */
					el.classList.add('luxine-anim-init');
					observer.observe(el);
				}
			}
		});
	}

	if (document.fonts && document.fonts.ready) {
		document.fonts.ready.then(function() {
			initRevealAnimations();
			initTextAnimations();
		});
	} else {
		window.addEventListener('load', function() {
			initRevealAnimations();
			initTextAnimations();
		});
	}

	/* Exposed for Next.js client navigations — see components/PluginInit.jsx */
	window.__luxineReinitAnimations = function() {
		initRevealAnimations();
		initTextAnimations();
	};

	/* Parallaxie js */
	var $parallaxie = $('.parallaxie');
	if($parallaxie.length && ($window.width() > 1024))
	{
		if ($window.width() > 768) {
			$parallaxie.parallaxie({
				speed: 0.55,
				offset: 0,
			});
		}
	}

	/* Zoom Gallery screenshot */
	$('.gallery-items').magnificPopup({
		delegate: 'a',
		type: 'image',
		closeOnContentClick: false,
		closeBtnInside: false,
		mainClass: 'mfp-with-zoom',
		image: {
			verticalFit: true,
		},
		gallery: {
			enabled: true
		},
		zoom: {
			enabled: true,
			duration: 300, // don't foget to change the duration also in CSS
			opener: function(element) {
			  return element.find('img');
			}
		}
	});

	/* Contact form validation */
	function bindContactForm() {
		var $contactform = $("#contactForm");
		if (!$contactform.length || !$.fn.validator) return;
		$contactform.off("submit.luxineContact");
		$contactform.validator({focus: false}).on("submit.luxineContact", function (event) {
			if (!event.isDefaultPrevented()) {
				event.preventDefault();
				submitForm();
			}
		});
	}

	bindContactForm();
	window.__luxineBindContactForm = bindContactForm;

	function submitForm(){
		var $cf = $("#contactForm");
		if (!$cf.length) return;
		/* Ajax call to submit form */
		$.ajax({
			type: "POST",
			url: "form-process.php",
			data: $cf.serialize(),
			success : function(text){
				if (text === "success"){
					formSuccess();
				} else {
					submitMSG(false,text);
				}
			}
		});
	}

	function formSuccess(){
		var $cf = $("#contactForm");
		if ($cf[0]) {
			$cf[0].reset();
		}
		submitMSG(true, "Message Sent Successfully!")
	}

	function submitMSG(valid, msg){
		if(valid){
			var msgClasses = "h4 text-success";
		} else {
			var msgClasses = "h4 text-danger";
		}
		$("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
	}
	/* Contact form validation end */

	/* Animated Wow Js */	
	new WOW().init();

	/* Popup Video */
	if ($('.popup-video').length) {
		$('.popup-video').magnificPopup({
			type: 'iframe',
			mainClass: 'mfp-fade',
			removalDelay: 160,
			preloader: false,
			fixedContentPos: true
		});
	}

	/* Service Item List Start */
	var $service_item_list = $('.service-item-list');
	if ($service_item_list.length) {
		var $service_item = $service_item_list.find('.service-item');

		if ($service_item.length) {
			$service_item.on({
				mouseenter: function () {
					if (!$(this).hasClass('active')) {
						$service_item.removeClass('active'); 
						$(this).addClass('active'); 
					}
				},
				mouseleave: function () {
					// Optional: Add logic for mouse leave if needed
				}
			});
		}
	}
	/* Service Item List End */
	
})(jQuery);