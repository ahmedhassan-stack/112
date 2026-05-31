/* ================================================================
   FORM.JS — Multi-Step Quote Form & Contact Form
   ================================================================ */

let currentStep = 1;
const totalSteps = 3;

document.addEventListener('DOMContentLoaded', () => {
  initQuoteForm();
  initContactForm();
  initBudgetSlider();
});

// ── Quote Form ──
function initQuoteForm() {
  const form = document.getElementById('quote-form');
  if (!form) return;

  // Next buttons
  document.querySelectorAll('[data-next-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      const step = parseInt(btn.dataset.nextStep);
      if (validateStep(currentStep)) {
        goToStep(step);
      }
    });
  });

  // Back buttons
  document.querySelectorAll('[data-prev-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      const step = parseInt(btn.dataset.prevStep);
      goToStep(step);
    });
  });

  // Submit
  const submitBtn = document.getElementById('submit-quote');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      if (validateStep(3)) submitQuote();
    });
  }

  // Contact method selection
  document.querySelectorAll('.contact-method-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.contact-method-opt').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      opt.querySelector('input').checked = true;
    });
  });
}

function goToStep(step) {
  // Hide current
  document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));

  // Show new
  const newStep = document.getElementById(`step-${step}`);
  if (newStep) newStep.classList.add('active');

  // Update progress
  currentStep = step;
  updateProgress(step);

  // Scroll to form
  const formEl = document.getElementById('quote-form');
  if (formEl) {
    formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function updateProgress(step) {
  const fill = document.getElementById('progress-fill');
  if (fill) {
    fill.style.width = `${(step / totalSteps) * 100}%`;
  }

  document.querySelectorAll('.progress-step').forEach((s, i) => {
    const stepNum = i + 1;
    s.classList.remove('active', 'done');
    if (stepNum < step) s.classList.add('done');
    if (stepNum === step) s.classList.add('active');
  });
}

function validateStep(step) {
  let valid = true;
  const stepEl = document.getElementById(`step-${step}`);
  if (!stepEl) return true;

  const required = stepEl.querySelectorAll('[required]');
  required.forEach(field => {
    field.style.borderColor = '';
    if (!field.value.trim()) {
      field.style.borderColor = 'rgba(220, 38, 38, 0.7)';
      field.style.boxShadow = '0 0 15px rgba(220,38,38,0.2)';
      valid = false;

      // Reset on input
      field.addEventListener('input', () => {
        field.style.borderColor = '';
        field.style.boxShadow = '';
      }, { once: true });
    }
  });

  if (!valid) {
    const firstError = stepEl.querySelector('[required]:invalid, [required][style*="rgb(220"]');
    if (firstError) firstError.focus();
  }

  return valid;
}

function submitQuote() {
  const data = {
    name: getValue('name'),
    phone: (getValue('countryCode') + getValue('phone')).trim(),
    email: getValue('email') || 'غير محدد',
    contactMethod: document.querySelector('.contact-method-opt.selected')?.querySelector('span')?.nextSibling?.textContent?.trim() || 'واتساب',
    projectType: getValue('projectType'),
    city: getValue('city'),
    area: getValue('area') + ' م²',
    budget: document.getElementById('budget-display')?.textContent || getValue('budget') + ' ريال',
    timeline: getValue('timeline'),
    description: getValue('description') || 'لم يُحدد',
    notes: getValue('notes') || 'لا توجد'
  };

  const message = `مرحباً، أرغب في طلب عرض سعر
─────────────────────
الاسم: ${data.name}
الجوال: ${data.phone}
البريد: ${data.email}
─────────────────────
نوع المشروع: ${data.projectType}
موقع المشروع: ${data.city}
المساحة: ${data.area}
الميزانية: ${data.budget}
الموعد المطلوب: ${data.timeline}
─────────────────────
تفاصيل المشروع:
${data.description}
─────────────────────
طريقة التواصل المفضلة: ${data.contactMethod}`;

  // Show success
  document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
  const progressEl = document.querySelector('.progress-bar-wrap');
  if (progressEl) progressEl.style.display = 'none';

  const success = document.getElementById('success-screen');
  if (success) success.classList.add('visible');

  // Open WhatsApp after short delay
  setTimeout(() => {
    openWhatsApp(message);
  }, 1500);
}

function getValue(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

// ── Budget Slider ──
function initBudgetSlider() {
  const slider = document.getElementById('budget-slider');
  const display = document.getElementById('budget-display');
  if (!slider || !display) return;

  const formatBudget = (val) => {
    const num = parseInt(val);
    if (num >= 1000000) return (num / 1000000).toFixed(1) + ' مليون ريال';
    return num.toLocaleString('ar-SA') + ' ريال';
  };

  slider.addEventListener('input', () => {
    display.textContent = formatBudget(slider.value);
  });

  display.textContent = formatBudget(slider.value);
}

// ── Contact Form ──
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  if (!submitBtn) return;

  submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const name = form.querySelector('#c-name')?.value.trim();
    const phone = form.querySelector('#c-phone')?.value.trim();

    if (!name || !phone) {
      if (!name) form.querySelector('#c-name').style.borderColor = 'rgba(220,38,38,0.7)';
      if (!phone) form.querySelector('#c-phone').style.borderColor = 'rgba(220,38,38,0.7)';
      return;
    }

    const subject = form.querySelector('#c-subject')?.value || 'استفسار عام';
    const message = form.querySelector('#c-message')?.value || '';
    const email = form.querySelector('#c-email')?.value || '';

    const waMessage = `مرحباً،
─────────────────────
الاسم: ${name}
الجوال: ${phone}
البريد: ${email || 'غير محدد'}
الموضوع: ${subject}
─────────────────────
الرسالة:
${message}`;

    openWhatsApp(waMessage);
  });
}
