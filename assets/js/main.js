/* ============================================
   TRIMIVI — main.js (Core JavaScript)
   Premium Smooth Edition
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ——— Page Loader ———
  const loader = document.getElementById('page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('loaded'), 400);
    });
    // Fallback
    setTimeout(() => loader.classList.add('loaded'), 3000);
  }

  // ——— Sticky Navbar ———
  const navbar = document.querySelector('.navbar');
  let lastScrollY = 0;
  let ticking = false;

  function handleNavbarScroll() {
    if (!navbar) return;
    const scrollY = window.scrollY;
    
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    lastScrollY = scrollY;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleNavbarScroll();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  handleNavbarScroll();

  // ——— Active Nav Link ———
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ——— Hamburger Menu ———
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ——— Dark Mode Toggle ———
  const themeToggle = document.querySelector('.navbar .theme-toggle');
  const savedTheme = localStorage.getItem('trimivi_theme');

  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    updateThemeIcon('dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const newTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('trimivi_theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  // Also handle mobile menu theme toggle
  document.querySelectorAll('.mobile-menu .theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const newTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('trimivi_theme', newTheme);
      updateThemeIcon(newTheme);
      // Update mobile icon too
      const icon = btn.querySelector('i');
      if (icon) icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    });
  });

  function updateThemeIcon(theme) {
    document.querySelectorAll('.theme-toggle i').forEach(icon => {
      icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    });
  }

  // ——— Language Switcher ———
  const langSwitcher = document.querySelector('.navbar .lang-switcher');
  const langBtn = document.querySelector('.navbar .lang-switcher-btn');

  // Handle all language switchers (navbar + mobile menu)
  document.querySelectorAll('.lang-switcher-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const switcher = btn.closest('.lang-switcher');
      switcher.classList.toggle('open');
    });
  });

  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', async () => {
      if (typeof i18n !== 'undefined') {
        await i18n.changeLanguage(opt.dataset.lang);
      }
      document.querySelectorAll('.lang-switcher').forEach(s => s.classList.remove('open'));
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.lang-switcher').forEach(s => s.classList.remove('open'));
  });

  // ——— Back to Top ———
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ——— Smooth Scroll for anchor links ———
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ——— AOS Init ———
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: false,
      startEvent: 'DOMContentLoaded',
      initClassName: 'aos-init',
      animatedClassName: 'aos-animate'
    });
  }

  // ——— CountUp.js ———
  if (typeof CountUp !== 'undefined') {
    initCounters();
  }

  // ——— FAQ Accordion ———
  initAccordion();

  // ——— Filter Tabs ———
  initFilterTabs();

  // ——— Flatpickr ———
  if (typeof flatpickr !== 'undefined') {
    flatpickr('.datepicker', {
      dateFormat: 'M d, Y',
      minDate: 'today',
      disableMobile: true
    });
  }

  // ——— Swiper Testimonials ———
  initTestimonialSwiper();
});

// ——— Counter Animation ———
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const endVal = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;

        const counter = new CountUp(el, endVal, {
          duration: 2.5,
          suffix: suffix,
          prefix: prefix,
          decimals: decimals,
          separator: ','
        });

        if (!counter.error) counter.start();
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

// ——— FAQ Accordion ———
function initAccordion() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isActive = item.classList.contains('active');

      // Close all siblings
      const parent = item.parentElement;
      parent.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('active');
        const answer = i.querySelector('.faq-answer');
        if (answer) answer.style.maxHeight = null;
      });

      // Toggle current
      if (!isActive) {
        item.classList.add('active');
        const answer = item.querySelector('.faq-answer');
        if (answer) {
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      }
    });
  });
}

// ——— Filter Tabs ———
function initFilterTabs() {
  document.querySelectorAll('.filter-tabs').forEach(tabGroup => {
    const buttons = tabGroup.querySelectorAll('button');
    const targetSelector = tabGroup.dataset.target;
    if (!targetSelector) return;

    const targetContainer = document.querySelector(targetSelector);
    if (!targetContainer) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        const items = targetContainer.querySelectorAll('[data-category]');
        let delay = 0;

        items.forEach(item => {
          if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = '';
            item.style.opacity = '0';
            item.style.transform = 'translateY(12px) scale(0.97)';
            setTimeout(() => {
              item.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
              item.style.opacity = '1';
              item.style.transform = 'translateY(0) scale(1)';
            }, 50 + delay);
            delay += 40;
          } else {
            item.style.transition = 'all 0.25s ease';
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => { item.style.display = 'none'; }, 250);
          }
        });
      });
    });
  });
}

// ——— Testimonial Swiper ———
function initTestimonialSwiper() {
  const swiperEl = document.querySelector('.testimonial-swiper');
  if (!swiperEl || typeof Swiper === 'undefined') return;

  new Swiper(swiperEl, {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    speed: 700,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    pagination: {
      el: swiperEl.querySelector('.swiper-pagination'),
      clickable: true,
      dynamicBullets: true
    },
    navigation: {
      nextEl: swiperEl.querySelector('.swiper-button-next'),
      prevEl: swiperEl.querySelector('.swiper-button-prev')
    },
    breakpoints: {
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }
  });
}

// ——— Heart Button Toggle ———
document.addEventListener('click', (e) => {
  if (e.target.closest('.heart-btn')) {
    e.target.closest('.heart-btn').classList.toggle('liked');
  }
});

// ——— Parallax Effect (requestAnimationFrame) ———
let parallaxTicking = false;
window.addEventListener('scroll', () => {
  if (!parallaxTicking) {
    requestAnimationFrame(() => {
      const parallaxElements = document.querySelectorAll('[data-parallax]');
      parallaxElements.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.3;
        const yPos = -(window.scrollY * speed);
        el.style.transform = `translate3d(0, ${yPos}px, 0)`;
      });
      parallaxTicking = false;
    });
    parallaxTicking = true;
  }
}, { passive: true });
