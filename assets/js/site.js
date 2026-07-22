/**
 * Interatividade da página estática.
 * Substitui o frontend do Elementor (jQuery + handlers) pelo mínimo que a página usa:
 * carrosséis de imagem (Swiper) e o botão flutuante de WhatsApp (Lottie).
 * O acordeão usa <details>/<summary> nativo e não precisa de JS.
 */
(function () {
  'use strict';

  /* ---------- Carrosséis de imagem ---------- */

  function initCarousels() {
    if (typeof Swiper === 'undefined') return;

    document.querySelectorAll('.elementor-widget-image-carousel').forEach(function (widget) {
      var container = widget.querySelector('.swiper');
      if (!container) return;

      var settings = {};
      try {
        settings = JSON.parse(widget.getAttribute('data-settings') || '{}');
      } catch (e) {
        /* mantém os padrões abaixo */
      }

      var slidesDesktop = parseInt(settings.slides_to_show, 10) || 3;
      var slidesMobile = parseInt(settings.slides_to_show_mobile, 10) || 1;
      var slidesTablet = parseInt(settings.slides_to_show_tablet, 10) || slidesMobile;
      var spacing = (settings.image_spacing_custom && settings.image_spacing_custom.size) || 0;

      // autoplay_speed 0 + speed alto = marquee de rolagem contínua
      var speed = parseInt(settings.speed, 10) || 500;
      var delay = parseInt(settings.autoplay_speed, 10);
      if (isNaN(delay)) delay = 5000;

      var config = {
        loop: settings.infinite === 'yes',
        speed: speed,
        slidesPerView: slidesMobile,
        spaceBetween: spacing,
        breakpoints: {
          768: { slidesPerView: slidesTablet, spaceBetween: spacing },
          1025: { slidesPerView: slidesDesktop, spaceBetween: spacing }
        }
      };

      if (settings.autoplay === 'yes') {
        config.autoplay = {
          delay: delay,
          disableOnInteraction: settings.pause_on_interaction === 'yes'
        };
        config.pauseOnMouseEnter = settings.pause_on_hover === 'yes';
        // delay 0 exige movimento linear, senão o Swiper aplica easing a cada slide
        if (delay === 0) config.freeMode = true;
      }

      if (settings.navigation === 'arrows' || settings.navigation === 'both') {
        var next = widget.querySelector('.elementor-swiper-button-next');
        var prev = widget.querySelector('.elementor-swiper-button-prev');
        if (next && prev) config.navigation = { nextEl: next, prevEl: prev };
      }

      if (settings.navigation === 'dots' || settings.navigation === 'both') {
        var pag = widget.querySelector('.swiper-pagination');
        if (pag) config.pagination = { el: pag, clickable: true };
      }

      new Swiper(container, config);
    });
  }

  /* ---------- Botão flutuante de WhatsApp (Lottie) ---------- */

  function initLottie() {
    if (typeof lottie === 'undefined') return;

    document.querySelectorAll('.elementor-widget-lottie').forEach(function (widget) {
      var container = widget.querySelector('.e-lottie__container');
      if (!container) return;

      var settings = {};
      try {
        settings = JSON.parse(widget.getAttribute('data-settings') || '{}');
      } catch (e) {
        return;
      }

      var url = settings.source_json && settings.source_json.url;
      if (!url) return;

      var anim = lottie.loadAnimation({
        container: container,
        renderer: 'svg',
        loop: settings.loop !== 'no',
        autoplay: true,
        path: url
      });

      var speed = settings.play_speed && settings.play_speed.size;
      if (speed) anim.setSpeed(speed);
    });
  }

  function init() {
    initCarousels();
    initLottie();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
