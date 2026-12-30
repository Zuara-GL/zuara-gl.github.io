/**
 * Portafolio Personal — Gerardo López Arauz
 * JavaScript puro (sin frameworks ni dependencias externas)
 *
 * Módulos:
 *  1. Datos reales de galería (verificados en assets/img/*)
 *  2. Espiral / onda paramétrica animada (exclusiva del Hero)
 *  3. Navegación sticky, menú móvil y scrollspy de sección activa
 *  4. Animaciones progresivas al hacer scroll (IntersectionObserver)
 *  5. Slider interactivo Antes / Después (ComfyUI) con Pointer + Teclado
 *  6. Galería dinámica con filtros interactivos y conteo en vivo
 *  7. Lightbox modal universal con zoom interactivo y navegación
 *  8. Botón copiar correo al portapapeles con confirmación visual
 */

(() => {
  'use strict';

  /* ========================================================================
     1. INVENTARIO REAL DE GALERÍA (verificado en carpetas locales)
     ======================================================================== */
  const GALLERY_ITEMS = [
    // Multipropósito (carpeta assets/img/otros/)
    {
      src: 'assets/img/otros/banner_universidad.jpg',
      category: 'multiproposito',
      categoryLabel: 'Multipropósito',
      title: 'Banner Institucional Universitario',
      width: 7128,
      height: 3564,
    },
    {
      src: 'assets/img/otros/diseño_de_tipografia.jpg',
      category: 'multiproposito',
      categoryLabel: 'Multipropósito',
      title: 'Diseño de Tipografía',
      width: 2550,
      height: 3300,
    },
    {
      src: 'assets/img/otros/flyer_teatro.png',
      category: 'multiproposito',
      categoryLabel: 'Multipropósito',
      title: 'Flyer Promocional de Teatro',
      width: 4725,
      height: 7087,
    },
    {
      src: 'assets/img/otros/flyer_videojuego_zelda.jpg',
      category: 'multiproposito',
      categoryLabel: 'Multipropósito',
      title: 'Flyer Temático — The Legend of Zelda',
      width: 1980,
      height: 3060,
    },

    // Fotografía (assets/img/fotos/)
    {
      src: 'assets/img/fotos/cactus_1.jpeg',
      category: 'fotos',
      categoryLabel: 'Fotografía',
      title: 'Estudio Botánico — Cactus I',
      width: 2496,
      height: 1662,
    },
    {
      src: 'assets/img/fotos/cactus_2.jpeg',
      category: 'fotos',
      categoryLabel: 'Fotografía',
      title: 'Estudio Botánico — Cactus II',
      width: 2496,
      height: 1662,
    },
    {
      src: 'assets/img/fotos/estudio_1.jpeg',
      category: 'fotos',
      categoryLabel: 'Fotografía',
      title: 'Fotografía de Estudio I',
      width: 1664,
      height: 2432,
    },
    {
      src: 'assets/img/fotos/estudio_2.jpeg',
      category: 'fotos',
      categoryLabel: 'Fotografía',
      title: 'Fotografía de Estudio II',
      width: 1664,
      height: 2432,
    },
    {
      src: 'assets/img/fotos/silla_1.jpeg',
      category: 'fotos',
      categoryLabel: 'Fotografía',
      title: 'Composición de Producto — Silla I',
      width: 1728,
      height: 2304,
    },
    {
      src: 'assets/img/fotos/silla_2.jpeg',
      category: 'fotos',
      categoryLabel: 'Fotografía',
      title: 'Composición de Producto — Silla II',
      width: 1728,
      height: 2304,
    },

    // Vectorial (assets/img/vectorial/)
    {
      src: 'assets/img/vectorial/vectorial_1.png',
      category: 'vectorial',
      categoryLabel: 'Vectorial',
      title: 'Diseño Vectorial I',
      width: 5400,
      height: 7200,
    },
    {
      src: 'assets/img/vectorial/vectorial_2.png',
      category: 'vectorial',
      categoryLabel: 'Vectorial',
      title: 'Diseño Vectorial II',
      width: 1920,
      height: 1080,
    },
    {
      src: 'assets/img/vectorial/vectorial_3.png',
      category: 'vectorial',
      categoryLabel: 'Vectorial',
      title: 'Diseño Vectorial III',
      width: 1920,
      height: 1080,
    },
    {
      src: 'assets/img/vectorial/vectorial_4.png',
      category: 'vectorial',
      categoryLabel: 'Vectorial',
      title: 'Diseño Vectorial IV',
      width: 5400,
      height: 7200,
    },
    {
      src: 'assets/img/vectorial/vectorial_5.png',
      category: 'vectorial',
      categoryLabel: 'Vectorial',
      title: 'Diseño Vectorial V',
      width: 8000,
      height: 4500,
    },

    // Ilustración (assets/img/ilustracion/)
    {
      src: 'assets/img/ilustracion/ilustracion1.jpg',
      category: 'ilustracion',
      categoryLabel: 'Ilustración',
      title: 'Ilustración Digital I',
      width: 1536,
      height: 2312,
    },
    {
      src: 'assets/img/ilustracion/ilustracion2.jpg',
      category: 'ilustracion',
      categoryLabel: 'Ilustración',
      title: 'Ilustración Digital II',
      width: 1536,
      height: 2040,
    },
    {
      src: 'assets/img/ilustracion/ilustracion3.jpg',
      category: 'ilustracion',
      categoryLabel: 'Ilustración',
      title: 'Ilustración Digital III',
      width: 1976,
      height: 1536,
    },
    {
      src: 'assets/img/ilustracion/ilustracion4.jpg',
      category: 'ilustracion',
      categoryLabel: 'Ilustración',
      title: 'Ilustración Digital IV',
      width: 1632,
      height: 2176,
    },
    {
      src: 'assets/img/ilustracion/ilustracion5.jpg',
      category: 'ilustracion',
      categoryLabel: 'Ilustración',
      title: 'Ilustración Digital V',
      width: 1680,
      height: 3104,
    },
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     2. ESPIRAL / ONDA PARAMÉTRICA ANIMADA (EXCLUSIVA DEL HERO)
     Inspirada en curvas energéticas Zonnan (#2CEAA3 -> #00B8D9)
     Con seguimiento fluido al cursor (lerp) y retorno suave al salir del Hero
     ======================================================================== */
  function initHeroParametricCanvas() {
    const canvas = document.getElementById('hero-parametric-canvas');
    const heroSection = document.getElementById('inicio');
    if (!canvas || !heroSection) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId = null;
    let isHeroVisible = true;
    let time = 0;

    // Estado interpolado del puntero (coordenadas normalizadas [-1, 1] + posición en px)
    const pointer = {
      targetNormX: 0,
      targetNormY: 0,
      normX: 0,
      normY: 0,
      targetPxX: 0,
      targetPxY: 0,
      pxX: 0,
      pxY: 0,
      targetActive: 0,
      active: 0,
    };

    const LERP_FACTOR = 0.055;

    function resize() {
      const rect = heroSection.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Centrar referencia inicial del puntero
      if (pointer.active < 0.01) {
        pointer.targetPxX = width * 0.65;
        pointer.targetPxY = height * 0.5;
        pointer.pxX = pointer.targetPxX;
        pointer.pxY = pointer.targetPxY;
      }

      if (prefersReducedMotion) {
        renderFrame(0.6);
      }
    }

    // Seguimiento de mouse solo en dispositivos con puntero fino y sin reducción de movimiento
    if (hasFinePointer && !prefersReducedMotion) {
      heroSection.addEventListener(
        'mousemove',
        (event) => {
          const rect = heroSection.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const relX = event.clientX - rect.left;
          const relY = event.clientY - rect.top;

          pointer.targetPxX = relX;
          pointer.targetPxY = relY;
          pointer.targetNormX = (relX / rect.width) * 2 - 1;
          pointer.targetNormY = (relY / rect.height) * 2 - 1;
          pointer.targetActive = 1;
        },
        { passive: true }
      );

      heroSection.addEventListener(
        'mouseleave',
        () => {
          pointer.targetNormX = 0;
          pointer.targetNormY = 0;
          pointer.targetActive = 0;
        },
        { passive: true }
      );
    }

    function updatePointerLerp() {
      pointer.normX += (pointer.targetNormX - pointer.normX) * LERP_FACTOR;
      pointer.normY += (pointer.targetNormY - pointer.normY) * LERP_FACTOR;
      pointer.pxX += (pointer.targetPxX - pointer.pxX) * LERP_FACTOR;
      pointer.pxY += (pointer.targetPxY - pointer.pxY) * LERP_FACTOR;
      pointer.active += (pointer.targetActive - pointer.active) * LERP_FACTOR;
    }

    function renderFrame(t) {
      ctx.clearRect(0, 0, width, height);

      // Halo energético muy sutil que acompaña suavemente al puntero
      if (pointer.active > 0.01) {
        const glowRadius = Math.min(width, height) * 0.42;
        const glow = ctx.createRadialGradient(
          pointer.pxX,
          pointer.pxY,
          0,
          pointer.pxX,
          pointer.pxY,
          glowRadius
        );
        glow.addColorStop(0, `rgba(44, 234, 163, ${(0.065 * pointer.active).toFixed(4)})`);
        glow.addColorStop(0.55, `rgba(0, 184, 217, ${(0.028 * pointer.active).toFixed(4)})`);
        glow.addColorStop(1, 'rgba(8, 14, 26, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      // Degradado principal Aqua Zonnan -> Turquesa etéreo
      const lineGradient = ctx.createLinearGradient(0, 0, width, height);
      lineGradient.addColorStop(0, 'rgba(44, 234, 163, 0.42)');
      lineGradient.addColorStop(0.55, 'rgba(0, 184, 217, 0.32)');
      lineGradient.addColorStop(1, 'rgba(44, 234, 163, 0.08)');

      // A) Espiral paramétrica sutil con desplazamiento e inclinación orgánica hacia el puntero
      const baseCx = width > 900 ? width * 0.78 : width * 0.5;
      const baseCy = height * 0.48;
      const cx = baseCx + pointer.normX * 44;
      const cy = baseCy + pointer.normY * 28;
      const baseRadius = Math.min(width, height) * 0.44;
      const tiltAngle = pointer.normX * 0.14;
      const cosTilt = Math.cos(tiltAngle);
      const sinTilt = Math.sin(tiltAngle);
      const yCompression = 0.72 + pointer.normY * 0.06;
      const spiralRings = 7;

      ctx.save();
      ctx.lineWidth = 1;
      for (let r = 0; r < spiralRings; r++) {
        const ringRatio = r / (spiralRings - 1);
        const ringScale = 0.28 + ringRatio * 0.85;
        const alpha = 0.08 + (1 - r / spiralRings) * 0.2;
        // Paralaje sutil por profundidad de anillo
        const depthOffsetX = pointer.normX * (14 * ringRatio);
        const depthOffsetY = pointer.normY * (10 * ringRatio);

        ctx.beginPath();
        const steps = 160;
        for (let i = 0; i <= steps; i++) {
          const theta = (i / steps) * Math.PI * 2;
          const phaseAngle = theta + t * 0.08 + r * 0.14 + pointer.normX * 0.18;
          const spiralTwist = Math.sin(theta * 3 + t * 0.45 + r * 0.55 + pointer.normY * 0.6) * 14;
          const harmonic = Math.cos(theta * 5 - t * 0.3 + r * 0.4) * 7;
          const radius = baseRadius * ringScale + spiralTwist + harmonic;

          const lx = Math.cos(phaseAngle) * radius;
          const ly = Math.sin(phaseAngle) * radius * yCompression;

          // Rotación suave de la elipse según la inclinación del cursor
          const x = cx + depthOffsetX + (lx * cosTilt - ly * sinTilt);
          const y = cy + depthOffsetY + (lx * sinTilt + ly * cosTilt);

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle =
          r % 2 === 0
            ? `rgba(44, 234, 163, ${alpha.toFixed(3)})`
            : `rgba(0, 184, 217, ${alpha.toFixed(3)})`;
        ctx.stroke();
      }
      ctx.restore();

      // B) Ondas paramétricas fluidas con deflexión sutil hacia el cursor
      const waveCount = 6;
      const segments = 90;
      const influenceWidth = Math.max(width * 0.28, 220);

      ctx.save();
      for (let w = 0; w < waveCount; w++) {
        const progress = w / (waveCount - 1);
        const yBase = height * (0.28 + progress * 0.48) + pointer.normY * (14 * (0.4 + progress));
        const amp = 18 + progress * 24;
        const freq = 0.0042 + w * 0.00055;
        const phase = t * (0.48 + w * 0.07) + w * 0.9 + pointer.normX * 0.45;

        ctx.beginPath();
        for (let s = 0; s <= segments; s++) {
          const x = (s / segments) * width;
          const env = Math.sin((s / segments) * Math.PI);

          // Afinidad local suave (campana gaussiana) hacia la altura del puntero
          let pointerPull = 0;
          if (pointer.active > 0.005) {
            const dx = (x - pointer.pxX) / influenceWidth;
            const falloff = Math.exp(-(dx * dx));
            const dy = Math.max(-180, Math.min(180, pointer.pxY - yBase));
            pointerPull = dy * 0.16 * falloff * pointer.active * env;
          }

          const y =
            yBase +
            Math.sin(x * freq + phase) * amp * env +
            Math.cos(x * freq * 1.8 - phase * 0.7) * (amp * 0.35) * env +
            pointerPull;

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = lineGradient;
        ctx.globalAlpha = 0.16 + (1 - progress) * 0.24;
        ctx.lineWidth = w === 2 ? 1.35 : 0.9;
        ctx.stroke();
      }
      ctx.restore();
    }

    function tick() {
      if (!isHeroVisible) {
        animationId = null;
        return;
      }
      time += 0.012;
      updatePointerLerp();
      renderFrame(time);
      animationId = window.requestAnimationFrame(tick);
    }

    // Pausar animación cuando el Hero sale del viewport para máximo rendimiento
    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0].isIntersecting;
          if (isHeroVisible && !prefersReducedMotion && !animationId) {
            animationId = window.requestAnimationFrame(tick);
          }
        },
        { threshold: 0.02 }
      );
      heroObserver.observe(heroSection);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (!prefersReducedMotion) {
      animationId = window.requestAnimationFrame(tick);
    }
  }

  /* ========================================================================
     3. HEADER STICKY, MENÚ MÓVIL Y SCROLLSPY
     ======================================================================== */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    // Estado scrolled del header
    function updateHeaderScroll() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    updateHeaderScroll();
    window.addEventListener('scroll', updateHeaderScroll, { passive: true });

    // Menú hamburguesa accesible
    function setMobileMenu(open) {
      if (!navToggle || !mainNav) return;
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
      mainNav.classList.toggle('is-open', open);
      document.body.classList.toggle('is-nav-open', open);
    }

    if (navToggle && mainNav) {
      navToggle.addEventListener('click', () => {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        setMobileMenu(!isOpen);
      });

      // Cerrar menú al pulsar un enlace o el botón CV
      mainNav.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
          setMobileMenu(false);
        }
      });

      // Cerrar con Escape o al pasar a escritorio
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
          setMobileMenu(false);
          navToggle.focus();
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 980 && mainNav.classList.contains('is-open')) {
          setMobileMenu(false);
        }
      });
    }

    // Resaltar sección activa en el menú con IntersectionObserver
    if ('IntersectionObserver' in window && sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          });
        },
        { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }
  }

  /* ========================================================================
     4. SCROLL REVEAL PROGRESIVO (IntersectionObserver)
     ======================================================================== */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     5. SLIDER INTERACTIVO ANTES / DESPUÉS (COMFYUI)
     Soporta mouse, touch (Pointer Events), teclado y botones rápidos
     ======================================================================== */
  function initBeforeAfterSlider() {
    const slider = document.getElementById('comfy-ba-slider');
    const handle = document.getElementById('comfy-ba-handle');
    const labelBefore = document.getElementById('ba-label-before');
    const labelAfter = document.getElementById('ba-label-after');
    const presetBtns = Array.from(document.querySelectorAll('[data-ba-pos]'));

    if (!slider || !handle) return;

    let currentPercent = 50;
    let isDragging = false;

    function setPosition(percent) {
      const clamped = Math.max(0, Math.min(100, percent));
      currentPercent = clamped;
      const rounded = Math.round(clamped);

      slider.style.setProperty('--pos', `${clamped.toFixed(2)}%`);
      handle.setAttribute('aria-valuenow', String(rounded));
      handle.setAttribute('aria-valuetext', `${rounded}% Antes, ${100 - rounded}% Después`);

      // Evitar que las etiquetas choquen visualmente cuando la línea llega a los bordes
      if (labelBefore) labelBefore.classList.toggle('is-faded', clamped < 14);
      if (labelAfter) labelAfter.classList.toggle('is-faded', clamped > 86);

      // Sincronizar botones rápidos
      presetBtns.forEach((btn) => {
        const target = Number(btn.dataset.baPos);
        btn.classList.toggle('is-active', Math.abs(target - clamped) < 3);
      });
    }

    function updateFromClientX(clientX) {
      const rect = slider.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = ((clientX - rect.left) / rect.width) * 100;
      setPosition(ratio);
    }

    slider.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      isDragging = true;
      slider.classList.add('is-dragging');
      slider.setPointerCapture(event.pointerId);
      updateFromClientX(event.clientX);
    });

    slider.addEventListener('pointermove', (event) => {
      if (!isDragging) return;
      updateFromClientX(event.clientX);
    });

    function endDrag(event) {
      if (!isDragging) return;
      isDragging = false;
      slider.classList.remove('is-dragging');
      if (slider.hasPointerCapture(event.pointerId)) {
        slider.releasePointerCapture(event.pointerId);
      }
    }

    slider.addEventListener('pointerup', endDrag);
    slider.addEventListener('pointercancel', endDrag);

    // Control por teclado accesible
    handle.addEventListener('keydown', (event) => {
      const step = event.shiftKey ? 10 : 3;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setPosition(currentPercent - step);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setPosition(currentPercent + step);
      } else if (event.key === 'Home') {
        event.preventDefault();
        setPosition(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        setPosition(100);
      }
    });

    // Presets rápidos (Ver Antes / 50-50 / Ver Después)
    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setPosition(Number(btn.dataset.baPos));
      });
    });

    setPosition(50);
  }

  /* ========================================================================
     6. LIGHTBOX MODAL UNIVERSAL (CON ZOOM, PANNING MÓVIL Y NAVEGACIÓN)
     ======================================================================== */
  function createLightboxController() {
    const modal = document.getElementById('lightbox');
    const imgEl = document.getElementById('lightbox-img');
    const captionEl = document.getElementById('lightbox-caption');
    const counterEl = document.getElementById('lightbox-counter');
    const zoomBtn = document.getElementById('lightbox-zoom');
    const zoomLabel = document.getElementById('lightbox-zoom-label');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const closeBtn = document.getElementById('lightbox-close');
    const viewport = document.getElementById('lightbox-viewport');

    let items = [];
    let activeIndex = 0;
    let isZoomed = false;
    let lastFocusedEl = null;

    if (!modal || !imgEl) {
      return { open: () => {}, bindStaticTriggers: () => {} };
    }

    function updateOrientationClass() {
      if (!imgEl.naturalWidth || !imgEl.naturalHeight) return;
      const isLandscape = imgEl.naturalWidth / imgEl.naturalHeight >= 1.3;
      imgEl.classList.toggle('is-landscape', isLandscape);
    }

    imgEl.addEventListener('load', updateOrientationClass);

    function setZoom(zoomed) {
      isZoomed = zoomed;
      modal.classList.toggle('is-zoomed', isZoomed);
      if (zoomBtn) {
        zoomBtn.setAttribute('aria-pressed', String(isZoomed));
        zoomBtn.setAttribute(
          'aria-label',
          isZoomed ? 'Ajustar imagen a la pantalla' : 'Ampliar imagen'
        );
      }
      if (zoomLabel) {
        zoomLabel.textContent = isZoomed ? 'Ajustar' : 'Ampliar';
      }
      if (viewport) {
        viewport.scrollTop = 0;
        viewport.scrollLeft = 0;
      }
    }

    function renderSlide() {
      const current = items[activeIndex];
      if (!current) return;

      setZoom(false);
      imgEl.classList.remove('is-landscape');
      imgEl.src = encodeURI(current.src);
      imgEl.alt = current.alt || current.title || '';
      if (imgEl.complete && imgEl.naturalWidth) {
        updateOrientationClass();
      }
      if (captionEl) captionEl.textContent = current.caption || current.title || '';

      const hasGalleryNav = items.length > 1;
      if (prevBtn) prevBtn.hidden = !hasGalleryNav;
      if (nextBtn) nextBtn.hidden = !hasGalleryNav;
      if (counterEl) {
        counterEl.textContent = hasGalleryNav ? `${activeIndex + 1} / ${items.length}` : '';
      }
    }

    function open(slideList, startIndex = 0) {
      items = Array.isArray(slideList) ? slideList : [slideList];
      activeIndex = Math.max(0, Math.min(startIndex, items.length - 1));
      lastFocusedEl = document.activeElement;

      renderSlide();
      modal.hidden = false;
      document.body.classList.add('is-lightbox-open');

      requestAnimationFrame(() => {
        modal.classList.add('is-open');
        if (closeBtn) closeBtn.focus();
      });
    }

    function close() {
      if (modal.hidden) return;
      modal.classList.remove('is-open');
      setZoom(false);
      document.body.classList.remove('is-lightbox-open');

      window.setTimeout(() => {
        modal.hidden = true;
        imgEl.src = '';
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
          lastFocusedEl.focus();
        }
      }, prefersReducedMotion ? 0 : 200);
    }

    function step(delta) {
      if (items.length <= 1) return;
      activeIndex = (activeIndex + delta + items.length) % items.length;
      renderSlide();
    }

    // Eventos de cierre (botón X o clic en el fondo oscuro)
    modal.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', close);
    });
    if (viewport) {
      viewport.addEventListener('click', (event) => {
        if (event.target === viewport) {
          close();
        }
      });
    }

    // Zoom en botón o clic sobre la imagen
    if (zoomBtn) {
      zoomBtn.addEventListener('click', () => setZoom(!isZoomed));
    }
    imgEl.addEventListener('click', () => setZoom(!isZoomed));

    // Navegación Prev / Next
    if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => step(1));

    // Atajos de teclado
    document.addEventListener('keydown', (event) => {
      if (modal.hidden) return;
      if (event.key === 'Escape') {
        close();
      } else if (event.key === 'ArrowLeft') {
        step(-1);
      } else if (event.key === 'ArrowRight') {
        step(1);
      } else if (event.key === 'z' || event.key === 'Z') {
        setZoom(!isZoomed);
      }
    });

    // Conectar triggers estáticos (Branding y ComfyUI Workflow)
    function bindStaticTriggers() {
      const triggers = document.querySelectorAll('[data-lightbox-src]');
      triggers.forEach((btn) => {
        btn.addEventListener('click', () => {
          open([
            {
              src: btn.dataset.lightboxSrc,
              alt: btn.dataset.lightboxAlt || '',
              caption: btn.dataset.lightboxCaption || '',
            },
          ]);
        });
      });
    }

    return { open, close, bindStaticTriggers };
  }

  /* ========================================================================
     7. GALERÍA DINÁMICA CON FILTROS INTERACTIVOS
     ======================================================================== */
  function initGallery(lightbox) {
    const grid = document.getElementById('gallery-grid');
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    if (!grid || !filterButtons.length) return;

    // Actualizar contadores en cada botón de filtro
    const counts = {
      todos: GALLERY_ITEMS.length,
      multiproposito: 0,
      fotos: 0,
      vectorial: 0,
      ilustracion: 0,
    };
    GALLERY_ITEMS.forEach((item) => {
      if (Object.prototype.hasOwnProperty.call(counts, item.category)) {
        counts[item.category] += 1;
      }
    });
    Object.entries(counts).forEach(([key, total]) => {
      const badge = document.querySelector(`[data-count-for="${key}"]`);
      if (badge) badge.textContent = String(total);
    });

    let activeFilter = 'todos';

    function renderGallery(filterKey) {
      activeFilter = filterKey;
      const filtered =
        filterKey === 'todos'
          ? GALLERY_ITEMS
          : GALLERY_ITEMS.filter((item) => item.category === filterKey);

      const fragment = document.createDocumentFragment();

      filtered.forEach((item, index) => {
        const card = document.createElement('article');
        card.className = 'gallery-card';
        card.style.animationDelay = `${Math.min(index * 35, 280)}ms`;

        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'gallery-card__trigger';
        trigger.setAttribute('aria-label', `Ver ${item.title} (${item.categoryLabel}) en pantalla completa`);

        const img = document.createElement('img');
        img.src = encodeURI(item.src);
        img.alt = `${item.title} — ${item.categoryLabel}`;
        img.width = item.width;
        img.height = item.height;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.className = 'gallery-card__img';

        const overlay = document.createElement('div');
        overlay.className = 'gallery-card__overlay';
        overlay.innerHTML = `
          <div class="gallery-card__info">
            <span class="gallery-card__cat">${item.categoryLabel}</span>
            <span class="gallery-card__title">${item.title}</span>
          </div>
          <span class="gallery-card__expand" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 3 21 3 21 9"/>
              <polyline points="9 21 3 21 3 15"/>
              <line x1="21" y1="3" x2="14" y2="10"/>
              <line x1="3" y1="21" x2="10" y2="14"/>
            </svg>
          </span>
        `;

        trigger.appendChild(img);
        trigger.appendChild(overlay);
        trigger.addEventListener('click', () => {
          const slides = filtered.map((entry) => ({
            src: entry.src,
            alt: `${entry.title} — ${entry.categoryLabel}`,
            caption: `${entry.categoryLabel} — ${entry.title}`,
          }));
          lightbox.open(slides, index);
        });

        card.appendChild(trigger);
        fragment.appendChild(card);
      });

      grid.replaceChildren(fragment);
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextFilter = btn.dataset.filter || 'todos';
        if (nextFilter === activeFilter) return;

        filterButtons.forEach((other) => {
          const isCurrent = other === btn;
          other.classList.toggle('is-active', isCurrent);
          other.setAttribute('aria-selected', String(isCurrent));
        });

        renderGallery(nextFilter);
      });
    });

    renderGallery('todos');
  }

  /* ========================================================================
     8. COPIAR CORREO AL PORTAPAPELES + AÑO DINÁMICO
     ======================================================================== */
  function initContactUtilities() {
    const copyBtn = document.getElementById('copy-email-btn');
    const yearEl = document.getElementById('footer-year');

    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    if (!copyBtn) return;

    const email = copyBtn.dataset.email || 'gerardo4920arauz@gmail.com';
    const labelSpan = copyBtn.querySelector('.copy-label');
    let resetTimer = null;

    async function copyToClipboard(text) {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }
      // Fallback para contextos no HTTPS (ej. file:// o pruebas locales)
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      document.body.removeChild(helper);
    }

    copyBtn.addEventListener('click', async () => {
      try {
        await copyToClipboard(email);
        copyBtn.classList.add('is-copied');
        if (labelSpan) labelSpan.textContent = '¡Copiado!';

        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (labelSpan) labelSpan.textContent = 'Copiar correo';
        }, 2200);
      } catch {
        if (labelSpan) labelSpan.textContent = email;
      }
    });
  }

  /* ========================================================================
     9. FONDO ANIMADO INTERACTIVO GLOBAL (RED GEOMÉTRICA POLIGONAL EN CANVAS)
     Visible en todas las secciones debajo del Hero; reacciona con lerp al mouse
     ======================================================================== */
  function initGlobalNetworkBackground() {
    const canvas = document.getElementById('global-network-canvas');
    const heroSection = document.getElementById('inicio');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    let rafId = null;

    // Estado del puntero con interpolación lerp
    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: 0,
      y: 0,
      targetActive: 0,
      active: 0,
      lastClientX: -1,
      lastClientY: -1,
    };

    const LERP = 0.085;
    const LINK_DIST = 175;
    const CURSOR_RADIUS = 230;
    const CURSOR_LINK_RADIUS = 210;

    function createNodes() {
      const isCompact = width < 768;
      const targetCount = isCompact
        ? 26
        : Math.max(46, Math.min(72, Math.floor((width * height) / 21000)));

      const list = [];
      for (let i = 0; i < targetCount; i++) {
        const speed = isCompact ? 0.16 : 0.24;
        const angle = (i * 2.399963 + Math.random() * 0.8) % (Math.PI * 2);
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * (speed * (0.55 + Math.random() * 0.75)),
          vy: Math.sin(angle) * (speed * (0.55 + Math.random() * 0.75)),
          ox: 0,
          oy: 0,
          radius: 1.5 + (i % 3) * 0.55,
          isAqua: i % 3 === 0,
          isGold: i % 9 === 0,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
      return list;
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (pointer.x === 0 && pointer.y === 0) {
        pointer.x = width * 0.5;
        pointer.y = height * 0.5;
        pointer.targetX = pointer.x;
        pointer.targetY = pointer.y;
      }

      nodes = createNodes();

      if (prefersReducedMotion) {
        render(0);
      }
    }

    function isInsideHero(clientY) {
      if (!heroSection || clientY < 0) return false;
      const rect = heroSection.getBoundingClientRect();
      return clientY >= rect.top && clientY <= rect.bottom;
    }

    if (hasFinePointer && !prefersReducedMotion) {
      window.addEventListener(
        'mousemove',
        (event) => {
          pointer.lastClientX = event.clientX;
          pointer.lastClientY = event.clientY;
          pointer.targetX = event.clientX;
          pointer.targetY = event.clientY;
          pointer.targetActive = isInsideHero(event.clientY) ? 0 : 1;
        },
        { passive: true }
      );

      window.addEventListener(
        'scroll',
        () => {
          if (pointer.lastClientY < 0) return;
          pointer.targetActive = isInsideHero(pointer.lastClientY) ? 0 : 1;
        },
        { passive: true }
      );

      document.addEventListener(
        'mouseleave',
        () => {
          pointer.targetActive = 0;
        },
        { passive: true }
      );
    }

    function render(now) {
      ctx.clearRect(0, 0, width, height);

      // Calcular límite inferior del Hero para mantener su espiral intacta y mostrar la red debajo
      const heroBottom = heroSection ? heroSection.getBoundingClientRect().bottom : 0;
      const clipTop = Math.max(0, Math.floor(heroBottom));

      // Si el Hero cubre completamente el viewport, no hace falta dibujar detrás de él
      if (clipTop >= height) return;

      // Actualizar interpolación suave (lerp) del puntero
      pointer.x += (pointer.targetX - pointer.x) * LERP;
      pointer.y += (pointer.targetY - pointer.y) * LERP;
      pointer.active += (pointer.targetActive - pointer.active) * LERP;

      ctx.save();
      if (clipTop > 0) {
        ctx.beginPath();
        ctx.rect(0, clipTop, width, height - clipTop);
        ctx.clip();
      }

      // 1) Resplandor radial suave siguiendo al mouse (aqua -> turquesa de baja intrusión)
      if (pointer.active > 0.01) {
        const glowRadius = 330;
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          glowRadius
        );
        glow.addColorStop(0, `rgba(44, 234, 163, ${(0.12 * pointer.active).toFixed(4)})`);
        glow.addColorStop(0.42, `rgba(0, 184, 217, ${(0.06 * pointer.active).toFixed(4)})`);
        glow.addColorStop(1, 'rgba(8, 14, 26, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, clipTop, width, height - clipTop);
      }

      // 2) Actualizar posiciones flotantes + desplazamiento reactivo suave al puntero
      const tSec = now * 0.001;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -30) n.x = width + 30;
          else if (n.x > width + 30) n.x = -30;
          if (n.y < -30) n.y = height + 30;
          else if (n.y > height + 30) n.y = -30;
        }

        // Desplazamiento magnético sutil hacia el cursor (con retorno suave)
        let targetOx = 0;
        let targetOy = 0;
        if (pointer.active > 0.01) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < CURSOR_RADIUS) {
            const pull = (1 - dist / CURSOR_RADIUS) * 14 * pointer.active;
            targetOx = (dx / dist) * pull;
            targetOy = (dy / dist) * pull;
          }
        }
        n.ox += (targetOx - n.ox) * 0.1;
        n.oy += (targetOy - n.oy) * 0.1;
        n.rx = n.x + n.ox;
        n.ry = n.y + n.oy;
      }

      // 3) Triángulos poligonales translúcidos sutiles y aristas de red
      const len = nodes.length;
      for (let i = 0; i < len; i++) {
        const a = nodes[i];
        const aCursorDist = pointer.active > 0.01 ? Math.hypot(a.rx - pointer.x, a.ry - pointer.y) : 9999;
        const aNear = aCursorDist < CURSOR_RADIUS ? (1 - aCursorDist / CURSOR_RADIUS) * pointer.active : 0;

        for (let j = i + 1; j < len; j++) {
          const b = nodes[j];
          const dx = a.rx - b.rx;
          const dy = a.ry - b.ry;
          const dist = Math.hypot(dx, dy);
          if (dist > LINK_DIST) continue;

          const edgeStrength = 1 - dist / LINK_DIST;
          const bCursorDist =
            pointer.active > 0.01 ? Math.hypot(b.rx - pointer.x, b.ry - pointer.y) : 9999;
          const bNear =
            bCursorDist < CURSOR_RADIUS ? (1 - bCursorDist / CURSOR_RADIUS) * pointer.active : 0;
          const highlight = Math.max(aNear, bNear);

          ctx.beginPath();
          ctx.moveTo(a.rx, a.ry);
          ctx.lineTo(b.rx, b.ry);

          if (highlight > 0.04) {
            const alpha = edgeStrength * (0.28 + highlight * 0.44);
            ctx.strokeStyle =
              (i + j) % 2 === 0
                ? `rgba(44, 234, 163, ${alpha.toFixed(3)})`
                : `rgba(0, 184, 217, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9 + highlight * 0.65;
          } else {
            // Líneas arquitectónicas visibles en #1A2B47 realzado
            ctx.strokeStyle = `rgba(38, 66, 108, ${(edgeStrength * 0.46).toFixed(3)})`;
            ctx.lineWidth = 0.85;
          }
          ctx.stroke();

          // Relleno poligonal triangular muy sutil para nodos muy cercanos cerca del cursor
          if (highlight > 0.15 && dist < LINK_DIST * 0.72) {
            for (let k = j + 1; k < len; k++) {
              const c = nodes[k];
              const dAC = Math.hypot(a.rx - c.rx, a.ry - c.ry);
              const dBC = Math.hypot(b.rx - c.rx, b.ry - c.ry);
              if (dAC < LINK_DIST * 0.78 && dBC < LINK_DIST * 0.78) {
                ctx.beginPath();
                ctx.moveTo(a.rx, a.ry);
                ctx.lineTo(b.rx, b.ry);
                ctx.lineTo(c.rx, c.ry);
                ctx.closePath();
                ctx.fillStyle = `rgba(44, 234, 163, ${(highlight * 0.032).toFixed(4)})`;
                ctx.fill();
                break;
              }
            }
          }
        }

        // 4) Conexiones dinámicas directas entre el puntero y los nodos más cercanos
        if (pointer.active > 0.02 && aCursorDist < CURSOR_LINK_RADIUS) {
          const proximity = (1 - aCursorDist / CURSOR_LINK_RADIUS) * pointer.active;
          ctx.beginPath();
          ctx.moveTo(a.rx, a.ry);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = a.isAqua
            ? `rgba(44, 234, 163, ${(proximity * 0.42).toFixed(3)})`
            : `rgba(0, 184, 217, ${(proximity * 0.36).toFixed(3)})`;
          ctx.lineWidth = 0.85 + proximity * 0.55;
          ctx.stroke();
        }
      }

      // 5) Nodos geométricos flotantes (destellos suaves en aqua, turquesa y oro)
      for (let i = 0; i < len; i++) {
        const n = nodes[i];
        const dist = pointer.active > 0.01 ? Math.hypot(n.rx - pointer.x, n.ry - pointer.y) : 9999;
        const near = dist < CURSOR_RADIUS ? (1 - dist / CURSOR_RADIUS) * pointer.active : 0;
        const pulse = 0.72 + Math.sin(tSec * 1.4 + n.pulseOffset) * 0.28;
        const r = n.radius + near * 1.5;

        ctx.beginPath();
        ctx.arc(n.rx, n.ry, r, 0, Math.PI * 2);

        if (near > 0.05) {
          ctx.fillStyle = n.isAqua
            ? `rgba(44, 234, 163, ${(0.55 + near * 0.42).toFixed(3)})`
            : `rgba(0, 184, 217, ${(0.5 + near * 0.42).toFixed(3)})`;
        } else if (n.isGold) {
          ctx.fillStyle = `rgba(212, 180, 106, ${(0.34 * pulse).toFixed(3)})`;
        } else if (n.isAqua) {
          ctx.fillStyle = `rgba(44, 234, 163, ${(0.34 * pulse).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(0, 184, 217, ${(0.3 * pulse).toFixed(3)})`;
        }
        ctx.fill();
      }

      // Transición suave en el borde superior justo al salir del Hero
      if (clipTop > 0 && clipTop < height) {
        const fadeH = 70;
        const topFade = ctx.createLinearGradient(0, clipTop, 0, clipTop + fadeH);
        topFade.addColorStop(0, 'rgba(8, 14, 26, 0.85)');
        topFade.addColorStop(1, 'rgba(8, 14, 26, 0)');
        ctx.fillStyle = topFade;
        ctx.fillRect(0, clipTop, width, fadeH);
      }

      ctx.restore();
    }

    function loop(now) {
      render(now);
      rafId = window.requestAnimationFrame(loop);
    }

    // Pausar cuando la pestaña no está visible para ahorrar CPU/batería
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !prefersReducedMotion && rafId === null) {
        rafId = window.requestAnimationFrame(loop);
      }
    });

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  /* ========================================================================
     10. BOTÓN FLOTANTE "VOLVER ARRIBA" (BACK TO TOP)
     ======================================================================== */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    function updateVisibility() {
      btn.classList.toggle('is-visible', window.scrollY > 400);
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* ========================================================================
     INICIALIZACIÓN GLOBAL
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initHeroParametricCanvas();
    initGlobalNetworkBackground();
    initNavigation();
    initBackToTop();
    initScrollReveal();
    initBeforeAfterSlider();

    const lightbox = createLightboxController();
    lightbox.bindStaticTriggers();
    initGallery(lightbox);
    initContactUtilities();
  });
})();
