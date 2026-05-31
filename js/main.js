/* ================================================================
   MAIN.JS — Shared functionality across all pages
   ================================================================ */

// ── Page Transition ──
const pageTransition = document.createElement('div');
pageTransition.className = 'page-transition';
document.body.appendChild(pageTransition);

function navigateTo(url) {
  pageTransition.classList.add('entering');
  setTimeout(() => {
    window.location.href = url;
  }, 400);
}

document.addEventListener('DOMContentLoaded', () => {
  // Page enter animation
  pageTransition.classList.add('leaving');
  setTimeout(() => {
    pageTransition.classList.remove('leaving');
    pageTransition.classList.remove('entering');
  }, 400);

  // Init all modules
  initNavbar();
  initMobileMenu();
  initFloatingElements();
  initRevealAnimations();
  initCounters();
  initRippleEffect();
  initCustomCursor();
  initPageLinks();
  setActiveNavLink();

  // Social sidebar
  buildSocialSidebar();
  buildFooter();
  buildWhatsAppFloat();
});

// ── Navigation ──
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScroll = 0;
  let ticking = false;

  const handleScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        if (scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }

        lastScroll = scrollY;
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
}

// ── Mobile Menu ──
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Animate hamburger spans
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  });

  const closeMenu = () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  };

  if (mobileClose) mobileClose.addEventListener('click', closeMenu);

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

// ── Set Active Navigation Link ──
function setActiveNavLink() {
  const path = window.location.pathname;
  const filename = path.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === filename || (filename === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ── Floating Elements ──
function buildWhatsAppFloat() {
  const container = document.querySelector('.whatsapp-float');
  if (!container) return;
  const num = (typeof COMPANY_CONFIG !== 'undefined') ? COMPANY_CONFIG.whatsapp : '966500000000';
  const btn = container.querySelector('.whatsapp-btn');
  if (btn) {
    btn.href = `https://wa.me/${num}?text=${encodeURIComponent('مرحباً، أود التواصل معكم')}`;
  }
}

function initFloatingElements() {
  // Back to top
  const backTop = document.getElementById('back-to-top');
  if (!backTop) return;

  const handleScroll = () => {
    if (window.scrollY > 300) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ── Reveal Animations ──
function initRevealAnimations() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-stagger');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

// ── Counters ──
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const duration = 2000;
  const start = performance.now();
  const suffix = el.dataset.suffix || '';

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.floor(easeOut(progress) * target);
    el.textContent = value.toLocaleString('ar-SA') + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target.toLocaleString('ar-SA') + suffix;
    }
  };

  requestAnimationFrame(update);
}

// ── Ripple Effect ──
function initRippleEffect() {
  document.querySelectorAll('.btn-chrome, .btn-outline').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// ── Custom Cursor ──
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  const dot = document.querySelector('.custom-cursor-dot');
  if (!cursor || !dot) return;

  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  const lerp = (a, b, t) => a + (b - a) * t;

  const moveCursor = () => {
    curX = lerp(curX, mouseX, 0.12);
    curY = lerp(curY, mouseY, 0.12);
    cursor.style.left = curX + 'px';
    cursor.style.top = curY + 'px';
    requestAnimationFrame(moveCursor);
  };
  moveCursor();

  const interactable = document.querySelectorAll('a, button, [role="button"], input, textarea, select, .project-card, .tilt-card');
  interactable.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    dot.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    dot.style.opacity = '1';
  });
}

// ── Page Links with Transition ──
function initPageLinks() {
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('https://wa.me')) return;
    if (link.hasAttribute('target')) return;

    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(href);
    });
  });
}

// ── Build Social Sidebar ──
function buildSocialSidebar() {
  const sidebar = document.getElementById('social-sidebar');
  if (!sidebar || !COMPANY_CONFIG) return;

  const socials = [
    { icon: '📸', url: COMPANY_CONFIG.instagram, label: 'Instagram' },
    { icon: '𝕏', url: COMPANY_CONFIG.twitter, label: 'Twitter/X' },
    { icon: '💼', url: COMPANY_CONFIG.linkedin, label: 'LinkedIn' },
    { icon: '▶', url: COMPANY_CONFIG.youtube, label: 'YouTube' },
    { icon: '👻', url: COMPANY_CONFIG.snapchat, label: 'Snapchat' },
  ];

  sidebar.innerHTML = socials.map(s =>
    `<a href="${s.url}" target="_blank" rel="noopener" class="social-icon" title="${s.label}">${s.icon}</a>`
  ).join('');
}

// ── Build Footer ──
function buildFooter() {
  const footer = document.getElementById('footer');
  if (!footer || !COMPANY_CONFIG) return;

  const cfg = COMPANY_CONFIG;
  const currentYear = new Date().getFullYear();

  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="nav-logo">
            <div class="nav-logo-icon">إ</div>
            <div class="nav-logo-text">
              <span>${cfg.companyName}</span>
              <span>${cfg.companyNameEn}</span>
            </div>
          </a>
          <p>${cfg.tagline}</p>
          <p style="font-size:0.78rem;color:var(--text-gray-dark)">رقم السجل التجاري: ${cfg.registrationNo} | تأسست ${cfg.founded}</p>
          <div class="footer-social" style="margin-top:20px">
            <a href="${cfg.instagram}" target="_blank" class="social-icon" title="Instagram">📸</a>
            <a href="${cfg.twitter}" target="_blank" class="social-icon" title="Twitter">𝕏</a>
            <a href="${cfg.linkedin}" target="_blank" class="social-icon" title="LinkedIn">💼</a>
            <a href="${cfg.youtube}" target="_blank" class="social-icon" title="YouTube">▶</a>
            <a href="${cfg.snapchat}" target="_blank" class="social-icon" title="Snapchat">👻</a>
            <a href="${cfg.tiktok}" target="_blank" class="social-icon" title="TikTok">🎵</a>
          </div>
        </div>

        <div class="footer-col">
          <h4>روابط سريعة</h4>
          <div class="footer-links">
            <a href="index.html">الرئيسية</a>
            <a href="about.html">من نحن</a>
            <a href="services.html">خدماتنا</a>
            <a href="projects.html">مشاريعنا</a>
            <a href="contact.html">تواصل معنا</a>
            <a href="quote.html">طلب عرض سعر</a>
          </div>
        </div>

        <div class="footer-col">
          <h4>خدماتنا</h4>
          <div class="footer-links">
            <a href="services.html">البناء والتشييد</a>
            <a href="services.html">التصميم الداخلي</a>
            <a href="services.html">المقاولات العامة</a>
            <a href="services.html">الصيانة والترميم</a>
            <a href="services.html">البنية التحتية</a>
            <a href="services.html">إدارة المشاريع</a>
          </div>
        </div>

        <div class="footer-col">
          <h4>تواصل معنا</h4>
          <div class="footer-contact-item">
            <div class="icon">📞</div>
            <div><a href="tel:${cfg.phone}">${cfg.phone}</a></div>
          </div>
          <div class="footer-contact-item">
            <div class="icon">💬</div>
            <div><a href="https://wa.me/${cfg.whatsapp}" target="_blank">واتساب</a></div>
          </div>
          <div class="footer-contact-item">
            <div class="icon">✉</div>
            <div><a href="mailto:${cfg.email}">${cfg.email}</a></div>
          </div>
          <div class="footer-contact-item">
            <div class="icon">📍</div>
            <div>${cfg.address}</div>
          </div>
          <div class="footer-contact-item">
            <div class="icon">⏰</div>
            <div>${cfg.workingHours}</div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copy">© ${currentYear} ${cfg.companyName}. جميع الحقوق محفوظة.</p>
        <p class="footer-made">صُنع بـ <span class="heart">❤</span> في المملكة العربية السعودية</p>
      </div>
    </div>
  `;
}

// ── Tilt Effect for Cards ──
function initTiltCards() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const tiltX = (y - 0.5) * 15;
      const tiltY = (x - 0.5) * -15;

      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(10px)`;
      card.style.transition = 'none';

      const shine = card.querySelector('.tilt-shine');
      if (shine) {
        shine.style.setProperty('--mx', `${x * 100}%`);
        shine.style.setProperty('--my', `${y * 100}%`);
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
    });
  });
}

// Call tilt after DOM ready
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(initTiltCards, 100);
});

// WhatsApp message builder
function openWhatsApp(message) {
  const num = COMPANY_CONFIG.whatsapp;
  const url = `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

// FAQ Accordion
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

      // Open clicked
      if (!isOpen) item.classList.add('open');
    });
  });
}

document.addEventListener('DOMContentLoaded', initFAQ);
