/**
 * ALLEPPEY MOTOR SHOW 2027 — Interactive Site Logic
 * Organizers: edit ONLY the EVENT_CONFIG object below to update dates,
 * venue hall, entry fee, prize amounts, coordinator contacts, or Google Form link.
 */

const EVENT_CONFIG = {
  // Dates (ISO 8601 in IST +05:30)
  compDateISO: '2026-12-30T09:30:00+05:30',
  showDateISO: '2027-03-13T09:00:00+05:30',

  // Display Labels
  compDateLabel: '30 December 2026',
  showDateLabel: '13 & 14 March 2027',
  reportingTime: '9:00 AM',
  sessionTime: '9:30 AM – 12:30 PM',
  compVenueShort: 'CAPE Campus, Punnapra (TBA)',
  compVenue: 'CAPE College of Engineering',
  compVenueNote: 'Punnapra, Alappuzha · Exact hall to be announced',

  // Editable Organizer Details (replace "To be announced" when finalized)
  entryFee: 'To Be Announced',
  prizeFirst: 'Cash Prize (TBA)',
  prizeSecond: 'Cash Prize (TBA)',
  prizeThird: 'Cash Prize (TBA)',
  coordOne: 'To be announced',
  coordTwo: 'To be announced',
  contactEmail: 'To be announced',

  // Optional: paste your live Google Form URL here to show an "Open Official Google Form" button
  externalRegistrationUrl: ''
};

const CATEGORIES = {
  junior: {
    badge: 'Division 01',
    title: 'Junior Category',
    selectValue: 'Junior (Classes 1–7)',
    eligibility: 'School students in Classes 1 to 7 (up to 12 years)',
    desc: 'Built to spark imagination and joy in young artists. Draw your dream car, a futuristic rescue vehicle, or a colorful vintage car cruising through Alappuzha.',
    mediums: 'Crayons, Oil Pastels, Color Pencils, Sketch Pens',
    format: 'A3 Sheet (Provided) · 3 Hours',
    btnText: 'Register in Junior Category →',
    focus: [
      'Playful originality and bold, recognizable vehicle shapes',
      'Vibrant use of color and clean filling across the sheet',
      'Imaginative surroundings (beach, road, garage, backwaters)',
      'Neat finishing with zero external adult assistance'
    ]
  },
  senior: {
    badge: 'Division 02',
    title: 'Senior Category',
    selectValue: 'Senior (Classes 8–12)',
    eligibility: 'High school & higher secondary students (Classes 8 to 12 / 13–17 years)',
    desc: 'Step into automotive storytelling with sharper perspective, dramatic reflections, and dynamic framing across classic, custom, or futuristic machines.',
    mediums: 'Watercolor, Poster Color, Acrylic, Markers, Color Pencils',
    format: 'A3 Sheet (Provided) · 3 Hours',
    btnText: 'Register in Senior Category →',
    focus: [
      'Accurate vehicle proportions, wheel ellipses, and perspective',
      'Expressive lighting — sunset reflections, headlights, chrome contrast',
      'Cohesive background story tying the machine to its setting',
      'Confident brushwork, clean blending, and visual polish'
    ]
  },
  open: {
    badge: 'Division 03',
    title: 'Open / College Category',
    selectValue: 'Open / College (18+)',
    eligibility: 'College students, illustrators & automotive enthusiasts (18+ years)',
    desc: 'A showcase division for industrial design thinkers, realism artists, and motorheads crafting exhibition-grade automotive artwork.',
    mediums: 'Graphite, Charcoal, Ink, Watercolor, Acrylic, Alcohol Markers, Mixed Media',
    format: 'A3 Sheet (Provided) · 3 Hours',
    btnText: 'Register in Open Category →',
    focus: [
      'Industrial design accuracy, mechanical detail, and surface reflections',
      'Mastery of shading, line weight, texture, and value control',
      'Strong original concept ready for public exhibition framing',
      'Overall gallery impact and disciplined execution within 3 hours'
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initHeaderAndMobileNav();
  initCountdown();
  initCategories();
  initThemeQuickSelect();
  initPosterLightbox();
  initFaqAccordion();
  initRegistrationForm();
  initScrollReveal();
  initScrollSpy();
  initBackToTop();
});

/* ----------------------------------------------------------
   1. Apply editable EVENT_CONFIG values across the DOM
   ---------------------------------------------------------- */
function applyConfig() {
  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.dataset.config;
    if (EVENT_CONFIG[key]) {
      el.textContent = EVENT_CONFIG[key];
    }
  });

  const extBtn = document.getElementById('externalRegBtn');
  if (extBtn && EVENT_CONFIG.externalRegistrationUrl) {
    extBtn.href = EVENT_CONFIG.externalRegistrationUrl;
    extBtn.classList.remove('hidden');
  }
}

/* ----------------------------------------------------------
   2. Header scroll shadow & mobile drawer
   ---------------------------------------------------------- */
function initHeaderAndMobileNav() {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setDrawer = (open) => {
    toggle.classList.toggle('open', open);
    drawer.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
  };

  toggle.addEventListener('click', () => {
    setDrawer(!drawer.classList.contains('open'));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });
}

/* ----------------------------------------------------------
   3. Dual Live Countdown Timer
   ---------------------------------------------------------- */
function initCountdown() {
  const tabs = document.querySelectorAll('.cd-tab');
  const dEl = document.getElementById('cdDays');
  const hEl = document.getElementById('cdHours');
  const mEl = document.getElementById('cdMins');
  const sEl = document.getElementById('cdSecs');
  const statusEl = document.getElementById('countdownStatus');

  let activeTarget = 'comp';

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  const render = () => {
    const targetIso = activeTarget === 'comp' ? EVENT_CONFIG.compDateISO : EVENT_CONFIG.showDateISO;
    const label = activeTarget === 'comp'
      ? `Drawing Competition · ${EVENT_CONFIG.compDateLabel}`
      : `Alleppey Motor Show · ${EVENT_CONFIG.showDateLabel}`;

    const diff = new Date(targetIso).getTime() - Date.now();

    if (diff <= 0) {
      dEl.textContent = '00';
      hEl.textContent = '00';
      mEl.textContent = '00';
      sEl.textContent = '00';
      statusEl.textContent = `${label} is underway or completed.`;
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    dEl.textContent = pad(days);
    hEl.textContent = pad(hours);
    mEl.textContent = pad(mins);
    sEl.textContent = pad(secs);
    statusEl.textContent = label;
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeTarget = tab.dataset.target;
      tabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      render();
    });
  });

  render();
  setInterval(render, 1000);
}

/* ----------------------------------------------------------
   4. Interactive Category Tabs
   ---------------------------------------------------------- */
function initCategories() {
  const tabs = document.querySelectorAll('.cat-tab');
  const titleEl = document.getElementById('catTitle');
  const badgeEl = document.querySelector('.cat-badge');
  const eligEl = document.getElementById('catEligibility');
  const descEl = document.getElementById('catDesc');
  const medEl = document.getElementById('catMediums');
  const fmtEl = document.getElementById('catFormat');
  const listEl = document.getElementById('catFocusList');
  const regBtn = document.getElementById('catRegisterBtn');
  const categorySelect = document.getElementById('categorySelect');

  let currentCat = 'junior';

  const selectCategory = (key) => {
    const data = CATEGORIES[key];
    if (!data) return;
    currentCat = key;

    badgeEl.textContent = data.badge;
    titleEl.textContent = data.title;
    eligEl.textContent = data.eligibility;
    descEl.textContent = data.desc;
    medEl.textContent = data.mediums;
    fmtEl.textContent = data.format;
    regBtn.textContent = data.btnText;

    listEl.innerHTML = '';
    data.focus.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      listEl.appendChild(li);
    });

    tabs.forEach((t) => {
      const isActive = t.dataset.cat === key;
      t.classList.toggle('active', isActive);
      t.setAttribute('aria-selected', String(isActive));
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => selectCategory(tab.dataset.cat));
  });

  regBtn.addEventListener('click', () => {
    if (categorySelect && CATEGORIES[currentCat]) {
      categorySelect.value = CATEGORIES[currentCat].selectValue;
    }
    document.getElementById('register').scrollIntoView({ behavior: 'smooth' });
  });
}

/* ----------------------------------------------------------
   5. Theme Inspiration Quick-Select
   ---------------------------------------------------------- */
function initThemeQuickSelect() {
  const themeSelect = document.getElementById('themeInterest');
  document.querySelectorAll('[data-select-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const themeName = btn.dataset.selectTheme;
      if (themeSelect) {
        themeSelect.value = themeName;
      }
      document.getElementById('register').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ----------------------------------------------------------
   6. Official Poster Lightbox Modal
   ---------------------------------------------------------- */
function initPosterLightbox() {
  const modal = document.getElementById('posterModal');
  const closeBtn = document.getElementById('closePosterModal');
  const openers = [
    'openPosterHeroBtn',
    'openPosterCardBtn',
    'openPosterShowBtn',
    'openPosterShowCardBtn'
  ];

  const openModal = () => {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  openers.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', openModal);
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

/* ----------------------------------------------------------
   7. FAQ Accordion
   ---------------------------------------------------------- */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');

    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      items.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-a').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
}

/* ----------------------------------------------------------
   8. Registration Form + Printable Digital Entry Pass
   ---------------------------------------------------------- */
function initRegistrationForm() {
  const form = document.getElementById('registrationForm');
  const ageInput = document.getElementById('age');
  const categorySelect = document.getElementById('categorySelect');
  const passModal = document.getElementById('passModal');
  const closePassBtn = document.getElementById('closePassModal');
  const printBtn = document.getElementById('printPassBtn');
  const copyBtn = document.getElementById('copyPassIdBtn');
  const savedBanner = document.getElementById('savedPassBanner');
  const savedCodeEl = document.getElementById('savedPassCode');
  const reopenBtn = document.getElementById('reopenPassBtn');

  const STORAGE_KEY = 'ams2027_drawing_latest_pass';

  // Auto-suggest category live when user enters age
  const suggestCategory = () => {
    const age = parseInt(ageInput.value, 10);
    if (!categorySelect.value && Number.isFinite(age) && age >= 5) {
      if (age <= 12) categorySelect.value = 'Junior (Classes 1–7)';
      else if (age <= 17) categorySelect.value = 'Senior (Classes 8–12)';
      else categorySelect.value = 'Open / College (18+)';
    }
  };
  ageInput.addEventListener('input', suggestCategory);
  ageInput.addEventListener('change', suggestCategory);

  const showError = (id, msg) => {
    const errEl = document.querySelector(`[data-error-for="${id}"]`);
    const inputEl = document.getElementById(id);
    if (errEl) errEl.textContent = msg;
    if (inputEl && inputEl.type !== 'checkbox') {
      inputEl.classList.toggle('invalid', Boolean(msg));
    }
  };

  const generateBarcode = (seedStr) => {
    const svg = document.getElementById('ticketBarcodeSvg');
    svg.innerHTML = '';
    let hash = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      hash ^= seedStr.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    let x = 6;
    const ns = 'http://www.w3.org/2000/svg';
    while (x < 252) {
      hash = Math.imul(hash ^ (hash >>> 15), 2246822507);
      const barW = (Math.abs(hash) % 3) + 1.4;
      const gapW = (Math.abs(hash >>> 4) % 3) + 1.6;
      const rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', x.toFixed(1));
      rect.setAttribute('y', '2');
      rect.setAttribute('width', barW.toFixed(1));
      rect.setAttribute('height', '36');
      rect.setAttribute('fill', '#120e0b');
      svg.appendChild(rect);
      x += barW + gapW;
    }
  };

  const openPassModal = (data) => {
    document.getElementById('passIdValue').textContent = data.passId;
    document.getElementById('passName').textContent = data.fullName;
    document.getElementById('passCategory').textContent = data.category;
    document.getElementById('passInstitution').textContent = data.institution;
    document.getElementById('passMedium').textContent = data.medium;
    document.getElementById('passTheme').textContent = data.theme;
    generateBarcode(data.passId + data.fullName);

    passModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closePassModal = () => {
    passModal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  // Restore saved pass banner if present
  const loadSaved = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      savedCodeEl.textContent = parsed.passId;
      savedBanner.classList.remove('hidden');
      return parsed;
    } catch {
      return null;
    }
  };

  let latestPass = loadSaved();

  reopenBtn.addEventListener('click', () => {
    if (latestPass) openPassModal(latestPass);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const fullName = document.getElementById('fullName').value.trim();
    const age = parseInt(document.getElementById('age').value, 10);
    const category = categorySelect.value;
    const institution = document.getElementById('institution').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const medium = document.getElementById('medium').value;
    const theme = document.getElementById('themeInterest').value;
    const agreed = document.getElementById('agreeRules').checked;

    if (fullName.length < 2) {
      showError('fullName', 'Please enter participant full name.');
      valid = false;
    } else showError('fullName', '');

    if (!Number.isFinite(age) || age < 5 || age > 80) {
      showError('age', 'Enter a valid age (5–80).');
      valid = false;
    } else showError('age', '');

    if (!category) {
      showError('categorySelect', 'Please choose a category.');
      valid = false;
    } else showError('categorySelect', '');

    if (institution.length < 2) {
      showError('institution', 'Enter your school, college, or city.');
      valid = false;
    } else showError('institution', '');

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      showError('phone', 'Enter a valid phone / WhatsApp number.');
      valid = false;
    } else showError('phone', '');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('email', 'Enter a valid email address.');
      valid = false;
    } else showError('email', '');

    if (!agreed) {
      showError('agreeRules', 'Please confirm you agree to the competition rules.');
      valid = false;
    } else showError('agreeRules', '');

    if (!valid) return;

    const randomCode = String(Math.floor(1000 + Math.random() * 9000));
    const catPrefix = category.startsWith('Junior') ? 'JR' : category.startsWith('Senior') ? 'SR' : 'OP';
    const passData = {
      passId: `AMS27-${catPrefix}-${randomCode}`,
      fullName,
      age,
      category,
      institution,
      phone,
      email,
      medium,
      theme,
      createdAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(passData));
    } catch {
      // Ignore storage errors in private browsing
    }

    latestPass = passData;
    savedCodeEl.textContent = passData.passId;
    savedBanner.classList.remove('hidden');
    openPassModal(passData);
  });

  closePassBtn.addEventListener('click', closePassModal);
  passModal.addEventListener('click', (e) => {
    if (e.target === passModal) closePassModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !passModal.classList.contains('hidden')) {
      closePassModal();
    }
  });

  printBtn.addEventListener('click', () => window.print());

  copyBtn.addEventListener('click', async () => {
    const code = document.getElementById('passIdValue').textContent;
    try {
      await navigator.clipboard.writeText(code);
      copyBtn.textContent = 'Copied!';
      setTimeout(() => (copyBtn.textContent = 'Copy Pass ID'), 1600);
    } catch {
      copyBtn.textContent = code;
      setTimeout(() => (copyBtn.textContent = 'Copy Pass ID'), 2000);
    }
  });
}

/* ----------------------------------------------------------
   9. Scroll Reveal + Judging Bar Animation
   ---------------------------------------------------------- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

/* ----------------------------------------------------------
   9b. Scroll Spy for Active Nav Link
   ---------------------------------------------------------- */
function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('#navLinks a[href^="#"]'))
    .filter((a) => !a.classList.contains('nav-cta'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const updateActive = () => {
    const scrollPos = window.scrollY + 140;
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;

    let currentId = '';
    if (nearBottom) {
      currentId = sections[sections.length - 1].id;
    } else {
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      }
    }

    navLinks.forEach((a) => {
      const target = a.getAttribute('href').slice(1);
      a.classList.toggle('active', target === currentId);
    });
  };

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
}

/* ----------------------------------------------------------
   10. Back to Top
   ---------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 520);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
