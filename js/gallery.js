/* ================================================================
   GALLERY.JS — Projects Filter & Lightbox
   ================================================================ */

const projectsData = [
  {
    id: 1, category: 'residential',
    title: 'فيلا الأمير الملكية', location: 'الرياض - حي الملقا', year: '2023', description: 'تصميم وتنفيذ فيلا فاخرة بمساحة 1200م² مع حديقة خارجية ومسبح خاص وتشطيبات عالمية المستوى.',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'
  },
  {
    id: 2, category: 'commercial',
    title: 'برج الأعمال المركزي', location: 'جدة - حي الحمدانية', year: '2022', description: 'إنشاء برج مكاتب متعدد الطوابق بإجمالي 45 طابقاً ومساحات تجارية في الأدوار الأرضية.',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80'
  },
  {
    id: 3, category: 'industrial',
    title: 'مصنع الصناعات المتقدمة', location: 'الدمام - المنطقة الصناعية', year: '2023', description: 'بناء منشأة صناعية على مساحة 15000م² مع تجهيزات التبريد والطاقة الشمسية.',
    img: 'https://images.unsplash.com/photo-1565372781813-0cc5a9eb6a58?w=800&q=80'
  },
  {
    id: 4, category: 'residential',
    title: 'مجمع العوائل السكني', location: 'الرياض - حي الياسمين', year: '2022', description: 'تطوير مجمع سكني يضم 80 وحدة سكنية متنوعة مع خدمات ومرافق متكاملة.',
    img: 'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=800&q=80'
  },
  {
    id: 5, category: 'infrastructure',
    title: 'مشروع الطريق الدائري', location: 'الرياض', year: '2021', description: 'تنفيذ امتداد طريق بطول 12 كيلومتراً مع جسرين علويين وأنفاق مشاة.',
    img: 'https://images.unsplash.com/photo-1545665225-b23b99e4d45e?w=800&q=80'
  },
  {
    id: 6, category: 'commercial',
    title: 'مركز التسوق الجديد', location: 'مكة المكرمة', year: '2023', description: 'إنشاء مركز تجاري ضخم بمساحة 40000م² يضم محلات تجارية ومطاعم وترفيه.',
    img: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80'
  },
  {
    id: 7, category: 'residential',
    title: 'قصر الريف الحديث', location: 'المدينة المنورة', year: '2022', description: 'قصر فاخر بتصميم معاصر يمزج بين الطراز العربي والحداثة على مساحة 2500م².',
    img: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80'
  },
  {
    id: 8, category: 'industrial',
    title: 'مستودع الخدمات اللوجستية', location: 'الرياض - القدية', year: '2021', description: 'إنشاء مستودع متكامل بمساحة 8000م² مع أنظمة رفع آلية ومنظومة ذكية.',
    img: 'https://images.unsplash.com/photo-1553864250-05b20249ee0c?w=800&q=80'
  },
  {
    id: 9, category: 'commercial',
    title: 'مقر شركة التقنية', location: 'جدة - حي الشاطئ', year: '2023', description: 'مبنى مكاتب حديث بتصميم مستدام ومساحات عمل مرنة ومتكاملة.',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80'
  },
  {
    id: 10, category: 'infrastructure',
    title: 'شبكة الصرف الصحي', location: 'الطائف', year: '2020', description: 'تنفيذ مشروع شبكة صرف صحي متكاملة تخدم أكثر من 50,000 مواطن.',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
  },
  {
    id: 11, category: 'residential',
    title: 'حي السلام السكني', location: 'الرياض - شمال', year: '2021', description: 'مشروع إسكان متكامل يضم 200 وحدة سكنية مع جميع الخدمات والمرافق.',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80'
  },
  {
    id: 12, category: 'commercial',
    title: 'فندق الأعمال الفاخر', location: 'الرياض - العليا', year: '2022', description: 'إنشاء فندق 5 نجوم بـ 350 غرفة ومرافق مؤتمرات ومطاعم عالمية.',
    img: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80'
  }
];

let currentFilter = 'all';
let currentLightboxIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('projects-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (!grid) return;

  renderProjects('all');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderProjects(currentFilter);
    });
  });
});

function getFilteredProjects(filter) {
  return filter === 'all' ? projectsData : projectsData.filter(p => p.category === filter);
}

function renderProjects(filter) {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const filtered = getFilteredProjects(filter);

  // Fade out
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(10px)';

  setTimeout(() => {
    grid.innerHTML = filtered.map((p, i) => `
      <div class="project-card-full reveal" style="transition-delay:${i * 0.05}s" onclick="openLightbox(${projectsData.indexOf(p)})">
        <div style="overflow:hidden">
          <img src="${p.img}" alt="${p.title}" loading="lazy" style="transition:transform 0.5s ease">
        </div>
        <div class="project-info">
          <span class="project-cat-badge">${getCategoryLabel(p.category)}</span>
          <h3>${p.title}</h3>
          <div class="project-meta">
            <span>📍 ${p.location}</span>
            <span>📅 ${p.year}</span>
          </div>
        </div>
      </div>
    `).join('');

    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
    grid.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

    // Re-init reveal animations
    setTimeout(() => {
      document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
        el.classList.add('visible');
      });
    }, 50);
  }, 200);
}

function getCategoryLabel(cat) {
  const labels = {
    residential: 'سكني',
    commercial: 'تجاري',
    industrial: 'صناعي',
    infrastructure: 'بنية تحتية'
  };
  return labels[cat] || cat;
}

// ── Lightbox ──
function openLightbox(index) {
  currentLightboxIndex = index;
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  updateLightboxContent(index);
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateLightboxContent(index) {
  const project = projectsData[index];
  const lightbox = document.getElementById('lightbox');

  lightbox.querySelector('.lightbox-img').src = project.img;
  lightbox.querySelector('.lightbox-img').alt = project.title;
  lightbox.querySelector('.lightbox-project-title').textContent = project.title;
  lightbox.querySelector('.lightbox-project-location').textContent = project.location;
  lightbox.querySelector('.lightbox-project-year').textContent = project.year;
  lightbox.querySelector('.lightbox-project-category').textContent = getCategoryLabel(project.category);
  lightbox.querySelector('.lightbox-project-desc').textContent = project.description;
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function nextProject() {
  currentLightboxIndex = (currentLightboxIndex + 1) % projectsData.length;
  updateLightboxContent(currentLightboxIndex);
}

function prevProject() {
  currentLightboxIndex = (currentLightboxIndex - 1 + projectsData.length) % projectsData.length;
  updateLightboxContent(currentLightboxIndex);
}

document.addEventListener('DOMContentLoaded', () => {
  // Lightbox close on overlay
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') nextProject();
    if (e.key === 'ArrowRight') prevProject();
  });
});
