/* ================================================================
   ANIMATIONS.JS — Particles, Parallax, Carousel
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initParallax();
  initTestimonialsCarousel();
  initProjectsPreview();
});

// ── Particles ──
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId;

  const resize = () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  };

  window.addEventListener('resize', resize);
  resize();

  // Create particles
  const count = Math.floor(canvas.width / 15);
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.1,
      pulse: Math.random() * Math.PI * 2
    });
  }

  const drawLine = (p1, p2, dist, maxDist) => {
    const opacity = (1 - dist / maxDist) * 0.15;
    ctx.strokeStyle = `rgba(192,192,192,${opacity})`;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  };

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.pulse += 0.02;

      if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
      if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

      const pulsed = p.opacity + Math.sin(p.pulse) * 0.1;

      ctx.fillStyle = `rgba(192,192,192,${pulsed})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const dx = p.x - particles[j].x;
        const dy = p.y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) drawLine(p, particles[j], dist, 120);
      }
    });

    animId = requestAnimationFrame(animate);
  };

  animate();
}

// ── Parallax ──
function initParallax() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const heroGridBg = hero.querySelector('.hero-grid-bg');
        if (heroGridBg) {
          heroGridBg.style.transform = `translateY(${scrollY * 0.3}px)`;
        }
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent) {
          heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
          heroContent.style.opacity = Math.max(0, 1 - scrollY / 600);
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ── Testimonials Carousel ──
function initTestimonialsCarousel() {
  const track = document.getElementById('testimonials-track');
  if (!track) return;

  const dots = document.querySelectorAll('.carousel-dots .dot');
  let current = 0;
  let timer;

  const itemsVisible = () => {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  };

  const total = track.children.length;

  const goTo = (index) => {
    const visCount = itemsVisible();
    const maxSlide = Math.max(0, total - visCount);
    current = Math.min(Math.max(0, index), maxSlide);

    const cardWidth = track.children[0]?.offsetWidth + 24; // gap
    track.style.transform = `translateX(${current * cardWidth}px)`;

    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  };

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(timer);
      goTo(i);
      startTimer();
    });
  });

  const startTimer = () => {
    timer = setInterval(() => {
      const visCount = itemsVisible();
      const maxSlide = Math.max(0, total - visCount);
      goTo(current >= maxSlide ? 0 : current + 1);
    }, 4000);
  };

  startTimer();

  // Touch/swipe support
  let touchStart = 0;
  track.addEventListener('touchstart', (e) => {
    touchStart = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      clearInterval(timer);
      goTo(diff > 0 ? current + 1 : current - 1);
      startTimer();
    }
  });

  window.addEventListener('resize', () => goTo(0));
}

// ── Home Projects Preview ──
function initProjectsPreview() {
  const previewGrid = document.getElementById('projects-preview');
  if (!previewGrid) return;

  const previews = [
    {
      title: 'برج الأعمال المركزي', location: 'جدة', year: '2022', category: 'تجاري',
      img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80'
    },
    {
      title: 'فيلا الأمير الملكية', location: 'الرياض', year: '2023', category: 'سكني',
      img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'
    },
    {
      title: 'مجمع التسوق', location: 'مكة المكرمة', year: '2023', category: 'تجاري',
      img: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80'
    },
    {
      title: 'مشروع البنية التحتية', location: 'الرياض', year: '2021', category: 'بنية تحتية',
      img: 'https://images.unsplash.com/photo-1545665225-b23b99e4d45e?w=800&q=80'
    }
  ];

  previewGrid.innerHTML = previews.map((p, i) => `
    <div class="project-card tilt-card reveal" style="transition-delay:${i * 0.1}s">
      <div class="tilt-shine"></div>
      <img src="${p.img}" alt="${p.title}" loading="lazy">
      <div class="project-overlay">
        <h3>${p.title}</h3>
        <div class="project-meta">
          <span>📍 ${p.location}</span>
          <span>📅 ${p.year}</span>
          <span>🏷 ${p.category}</span>
        </div>
        <a href="projects.html" class="project-view-btn">عرض التفاصيل ←</a>
      </div>
    </div>
  `).join('');

  // Re-init reveal
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
        });
      }, { threshold: 0.1 });
      observer.observe(el);
    });
  }, 100);
}
