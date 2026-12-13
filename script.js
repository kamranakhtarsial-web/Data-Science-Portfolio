const PROJECT_CASE_STUDIES = {
  'anpr-echallan': {
    eyebrow: '01 / COMPUTER VISION & AI SYSTEM',
    title: 'ANPR & Automated Traffic E-Challan',
    repo: 'https://github.com/kamranakhtarsial-web/number-plate-detection',
    lead: 'An end-to-end Automatic Number Plate Recognition and automated traffic violation enforcement platform powered by YOLOv8, CLAHE-enhanced EasyOCR, multi-frame IoU vehicle tracking, SQLite registry & cooldown deduplication, printable E-Challan slip generation, and a 4-tab Streamlit Command Center.',
    panels: [
      {
        heading: 'Computer Vision & OCR Pipeline',
        items: [
          'Two-stage detection: YOLOv8 localizes license plates (and tracks vehicles in video via yolov8n.pt) before running OCR.',
          'Adaptive preprocessing upscales crops under 80 px (2x–4x bicubic), applies bilateral denoising, and boosts contrast via CLAHE.',
          'Fast-path dual-pass EasyOCR returns early on grayscale confidence >= 0.75 and falls back to CLAHE with strict alphanumeric filtering.'
        ]
      },
      {
        heading: 'Rule Engine, SQLite & Streamlit UX',
        items: [
          'Evaluates Overspeed (Line A/B speed estimation), Red-Light (HSV signal detection), Wrong-Way, and No-Parking dwell via rules.json.',
          'Prevents duplicate tickets with per-track violation sets + 60s SQLite cooldown and normalizes plates for owner lookup.',
          'Renders 920x560 E-Challan PNG slips with evidence photos, dispatches SMTP/simulated alerts, and runs in a dark-themed Streamlit UI.'
        ]
      }
    ],
    chart: {
      title: 'Verified Pipeline Benchmarks & System Coverage',
      note: 'Tested on car.jpg (MYPL8S) & multi-scene traffic dataset',
      bars: [
        { label: 'YOLOv8 Plate Detection (%)', count: 95, max: 100 },
        { label: 'EasyOCR Readability (%)', count: 95, max: 100 },
        { label: 'Automated Traffic Rules', count: 6, max: 10 },
        { label: 'Streamlit UI Workspaces', count: 4, max: 10 }
      ]
    },
    gallery: [
      { src: 'assets/anpr-scanner.png', caption: 'Plate Scanner (ANPR) — YOLOv8 + EasyOCR' },
      { src: 'assets/anpr-violation.png', caption: 'Violation Studio — Speed Radar & Slip PNG' },
      { src: 'assets/anpr-ledger.png', caption: 'E-Challan Ledger — KPIs & SQLite Audit' }
    ],
    tags: ['Python', 'YOLOv8', 'EasyOCR', 'OpenCV', 'SQLite', 'Streamlit', 'Hugging Face']
  },
  'house-prices': {
    eyebrow: '02 / EXPLORATORY DATA ANALYSIS',
    title: 'House Price Prediction — EDA',
    repo: 'https://github.com/kamranakhtarsial-web/house-prices-eda',
    lead: 'Step 1 of the data science lifecycle on residential property records (1,460 rows × 81 columns), mapping missingness, temporal patterns, feature distributions, log-transformed skew, and categorical impact on SalePrice.',
    panels: [
      {
        heading: 'Methodology & Pipeline',
        items: [
          'Mapped 18 columns containing missing entries using binary missingness indicators vs. median SalePrice.',
          'Isolated 4 temporal features (YearBuilt, YearRemodAdd, GarageYrBlt, YrSold) to track price across 2006–2010 and elapsed age.',
          'Separated 17 discrete and 16 continuous numerical variables with 25-bin histograms and boxplots.'
        ]
      },
      {
        heading: 'Key Analytical Outputs',
        items: [
          'Applied np.log transforms to continuous variables and SalePrice to inspect linear relationships and reduce skew.',
          'Evaluated cardinality and median SalePrice across 43 categorical features (Neighborhood, KitchenQual, ExterQual, etc.).',
          'Exported an interactive ProfileReport via ydata_profiling (House_Prediction.html) alongside House_Price_Prediction.ipynb.'
        ]
      }
    ],
    chart: {
      title: 'Dataset Feature Architecture (81 Columns · 1,460 Rows)',
      note: 'Verified from House_Price_Prediction.ipynb',
      bars: [
        { label: 'Categorical Features', count: 43, max: 81 },
        { label: 'Numerical (Total)', count: 38, max: 81 },
        { label: 'Features w/ Nulls', count: 19, max: 81 },
        { label: 'Discrete Numerical', count: 17, max: 81 },
        { label: 'Continuous Numerical', count: 16, max: 81 },
        { label: 'Temporal Columns', count: 4, max: 81 }
      ]
    },
    gallery: [
      { src: 'assets/eda-missingness.png', caption: 'Dataset Architecture & Missingness Impact' },
      { src: 'assets/eda-numerical.png', caption: 'Temporal Trends & np.log Skew Analysis' },
      { src: 'assets/eda-categorical.png', caption: 'Neighborhood Prices & Top 15 Correlations' }
    ],
    tags: ['Python', 'Pandas', 'NumPy', 'Altair', 'Streamlit', 'JupyterLab', 'ydata_profiling']
  },
  'car-purchasing': {
    eyebrow: '03 / DATABASE APPLICATION',
    title: 'Car Purchasing & Manufacturing',
    repo: 'https://github.com/kamranakhtarsial-web/Car-Purchasing-And-Manufacturing-Web-App',
    lead: 'AutoHub — a full-stack PHP 8+ & MySQL dealership, manufacturing lifecycle, and workshop maintenance platform featuring smart PKR budget matching, multi-angle vehicle galleries, printable ADMS sales receipts, and 3NF relational databases.',
    panels: [
      {
        heading: 'Database Architecture & Smart Search',
        items: [
          'Structured adms_db and car_maintenance in Third Normal Form (3NF) with foreign keys and SQL indexes across brand_list, car_type_list, model_list, vehicle_list, and transaction_list.',
          'Built a Smart PKR Budget Search engine supporting raw numbers or Lac/Crore shorthand with Exact Match and ±25% related vehicle ranking.'
        ]
      },
      {
        heading: 'ADMS & Maintenance Operations',
        items: [
          'Engineered an AdminLTE Dealer Management System (ADMS) for serialized vehicle inventory, PKR sales reporting, and printable customer receipts.',
          'Integrated an AutoCare Maintenance Portal with service package pricing, booking scheduling, and live email/phone status tracking.'
        ]
      }
    ],
    chart: {
      title: 'Live Inventory & Catalog Coverage (adms_db)',
      note: 'Verified from AutoHub ADMS Dashboard & SQL Schema',
      bars: [
        { label: 'Active Automotive Brands', count: 17, max: 20 },
        { label: 'Configured Car Models', count: 10, max: 20 },
        { label: 'Vehicle Body Types', count: 9, max: 20 },
        { label: 'Available Showroom Units', count: 8, max: 20 }
      ]
    },
    galleryTitle: 'AutoHub Showroom & ADMS Previews',
    gallery: [
      { src: 'assets/car-showroom.png', caption: 'Showroom Landing — Motion Hero & Smart PKR Search' },
      { src: 'assets/car-inventory.png', caption: 'Inventory Grid — Multi-Angle (Ext / Int / Side) Views' },
      { src: 'assets/car-adms.png', caption: 'ADMS Admin Console — KPIs & PKR Sales Ledger' }
    ],
    tags: ['PHP 8+', 'MySQL', 'Bootstrap 5', '3NF Schema', 'ADMS', 'Motion.dev']
  },
  'patient-records': {
    eyebrow: '04 / HEALTHCARE SYSTEM',
    title: 'Patient Records & Scheduling',
    repo: 'https://github.com/kamranakhtarsial-web/Online-Doctor-Appointment-System',
    lead: 'MedCare Clinic — a full-stack PHP 8 & MySQL healthcare system connecting patients, physicians, and clinic administrators through a public specialist directory, smart booking modals, and dedicated role-based portals.',
    panels: [
      {
        heading: 'Security, Integrity & RBAC',
        items: [
          'Designed an InnoDB utf8mb4 schema across 13 normalized tables (doctor.sql) with 100% mysqli prepared statements.',
          'Enforced bcrypt password hashing, role guards (Admin, Doctor, Patient), CSRF tokens on POST actions, XSS escaping, and verified image uploads.'
        ]
      },
      {
        heading: 'Portals & Scheduling Analytics',
        items: [
          'Built a searchable Doctors Directory with dependent department-doctor booking modals and real-time patient portal booking history.',
          'Created Admin and Doctor dashboards with live appointment KPIs, schedule management, and Chart.js department analytics.'
        ]
      }
    ],
    chart: {
      title: 'Platform Schema & Live Clinic Operations (doctor.sql)',
      note: 'Verified from MedCare Admin Dashboard & Database',
      bars: [
        { label: 'Normalized 3NF Tables', count: 13, max: 15 },
        { label: 'Scheduled Appointments', count: 8, max: 15 },
        { label: 'Active Specialists', count: 7, max: 15 },
        { label: 'Medical Departments', count: 6, max: 15 },
        { label: 'Partner Hospitals', count: 4, max: 15 }
      ]
    },
    galleryTitle: 'MedCare Clinic & Admin Portal Previews',
    gallery: [
      { src: 'assets/doctor-home.png', caption: 'Public Clinic Portal — Hero & Specialist Quick Search' },
      { src: 'assets/doctor-directory.png', caption: 'Doctors Directory — Multi-Filter Search & Booking' },
      { src: 'assets/doctor-dashboard.png', caption: 'Admin Dashboard — KPIs & Chart.js Department Breakdown' }
    ],
    tags: ['PHP 8', 'MySQL', '3NF Schema', 'Chart.js', 'Prepared SQL', 'RBAC & CSRF']
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const progressBar = document.getElementById('scroll-progress');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  };

  const getTheme = () => (root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  const syncThemeUI = (theme) => {
    const isDark = theme === 'dark';
    const icon = themeToggle?.querySelector('i');
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    if (icon) {
      icon.classList.toggle('fa-sun', isDark);
      icon.classList.toggle('fa-moon', !isDark);
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#090e1a' : '#f7f9fd');
    }
  };

  let onThemeChange = () => {};
  syncThemeUI(getTheme());

  themeToggle?.addEventListener('click', () => {
    const nextTheme = getTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch (e) {}
    syncThemeUI(nextTheme);
    onThemeChange(nextTheme);
  });

  // Scroll Progress Bar
  if (progressBar) {
    let scrollTicking = false;
    const updateProgress = () => {
      scrollTicking = false;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener('scroll', () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateProgress);
      }
    }, { passive: true });
    updateProgress();
  }

  // Mobile Navigation
  const toggle = document.getElementById('menu-toggle');
  const navigation = document.getElementById('nav-links');
  const navIcon = toggle?.querySelector('i');
  const setMenuOpen = (isOpen) => {
    navigation?.classList.toggle('open', isOpen);
    toggle?.setAttribute('aria-expanded', String(isOpen));
    toggle?.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    navIcon?.classList.toggle('fa-bars', !isOpen);
    navIcon?.classList.toggle('fa-xmark', isOpen);
  };

  toggle?.addEventListener('click', () => {
    setMenuOpen(!navigation?.classList.contains('open'));
  });

  navigation?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('click', (event) => {
    if (navigation?.classList.contains('open') && !event.target.closest('.nav-wrap')) {
      setMenuOpen(false);
    }
  });

  // Hero Canvas Network & 3D Tilt
  const visual = document.querySelector('.hero-visual');
  const portrait = document.querySelector('.portrait-frame');
  const canvas = document.getElementById('ai-network');
  const context = canvas?.getContext('2d');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (visual && portrait && canvas && context) {
    let reduceMotion = motionPreference.matches;
    let width = 0;
    let height = 0;
    let particles = [];
    let pointer = null;
    let frameRequested = false;
    let networkVisible = !('IntersectionObserver' in window);
    const linkDistance = 106;
    let rgb = getTheme() === 'dark' ? '140, 167, 255' : '40, 85, 184';

    function drawNetwork(animate = true) {
      frameRequested = false;
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        if (animate && !reduceMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
          particle.x = Math.max(0, Math.min(width, particle.x));
          particle.y = Math.max(0, Math.min(height, particle.y));

          if (pointer) {
            const dx = pointer.x - particle.x;
            const dy = pointer.y - particle.y;
            const distance = Math.hypot(dx, dy);
            if (distance < 118 && distance > 0) {
              const force = (118 - distance) / 1180;
              particle.vx += (dx / distance) * force;
              particle.vy += (dy / distance) * force;
              const speed = Math.hypot(particle.vx, particle.vy);
              if (speed > 0.62) {
                particle.vx = (particle.vx / speed) * 0.62;
                particle.vy = (particle.vy / speed) * 0.62;
              }
            }
          }
        }
      });

      for (let i = 0; i < particles.length; i += 1) {
        const point = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const distance = Math.hypot(point.x - other.x, point.y - other.y);
          if (distance < linkDistance) {
            const alpha = (1 - distance / linkDistance) * 0.34;
            context.strokeStyle = `rgba(${rgb}, ${alpha})`;
            context.lineWidth = 0.8;
            context.beginPath();
            context.moveTo(point.x, point.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }

        context.beginPath();
        context.arc(point.x, point.y, 1.6, 0, Math.PI * 2);
        context.fillStyle = `rgba(${rgb}, 0.82)`;
        context.fill();
      }

      if (animate && !reduceMotion && networkVisible && document.visibilityState === 'visible') {
        frameRequested = true;
        window.requestAnimationFrame(() => drawNetwork(true));
      }
    }

    onThemeChange = (theme) => {
      rgb = theme === 'dark' ? '140, 167, 255' : '40, 85, 184';
      if (!frameRequested) drawNetwork(!reduceMotion);
    };

    motionPreference.addEventListener?.('change', (event) => {
      reduceMotion = event.matches;
      if (reduceMotion) {
        drawNetwork(false);
      } else if (networkVisible && document.visibilityState === 'visible' && !frameRequested) {
        drawNetwork(true);
      }
    });

    function resizeNetwork() {
      const bounds = visual.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const particleCount = width < 520 ? 18 : 28;
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.62,
        vy: (Math.random() - 0.5) * 0.62,
      }));
      drawNetwork(!reduceMotion);
    }

    visual.addEventListener('pointermove', (event) => {
      const bounds = visual.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      if (!frameRequested) drawNetwork(!reduceMotion);

      if (event.pointerType === 'mouse' && !reduceMotion) {
        const x = (pointer.x / width - 0.5) * 5;
        const y = (pointer.y / height - 0.5) * -5;
        portrait.style.transform = `rotateX(${y}deg) rotateY(${x}deg) translateZ(4px)`;
      }
    });

    visual.addEventListener('pointerleave', () => {
      pointer = null;
      portrait.style.transform = '';
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && networkVisible && !reduceMotion && !frameRequested) {
        drawNetwork(true);
      }
    });

    if ('IntersectionObserver' in window) {
      const networkObserver = new IntersectionObserver(([entry]) => {
        networkVisible = entry.isIntersecting;
        visual.classList.toggle('is-in-view', networkVisible);
        if (networkVisible && !reduceMotion && document.visibilityState === 'visible' && !frameRequested) {
          drawNetwork(true);
        }
      }, { rootMargin: '80px' });
      networkObserver.observe(visual);
    } else {
      visual.classList.add('is-in-view');
    }

    if ('ResizeObserver' in window) {
      new ResizeObserver(resizeNetwork).observe(visual);
    } else {
      window.addEventListener('resize', resizeNetwork, { passive: true });
    }
    resizeNetwork();
  }

  // Project Category Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projects-grid .project-card');
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.hidden = !matches;
        if (matches) card.classList.add('is-visible');
      });
    });
  });

  // Interactive Case Study Modal
  const modalBackdrop = document.getElementById('project-modal');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalTags = document.getElementById('modal-tags');
  const modalRepoLink = document.getElementById('modal-repo-link');
  const modalCloseBtn = document.getElementById('modal-close');
  let lastTrigger = null;

  const renderModal = (key) => {
    const data = PROJECT_CASE_STUDIES[key];
    if (!data || !modalBackdrop) return;

    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalRepoLink.href = data.repo;

    modalBody.innerHTML = '';

    const lead = document.createElement('p');
    lead.className = 'modal-lead';
    lead.textContent = data.lead;
    modalBody.appendChild(lead);

    if (data.gallery && data.gallery.length) {
      const wrap = document.createElement('div');
      wrap.className = 'modal-gallery-wrap';

      const gHead = document.createElement('div');
      gHead.className = 'modal-gallery-head';
      const gh4 = document.createElement('h4');
      gh4.textContent = data.galleryTitle || 'Live Streamlit Command Center Previews';
      const gNote = document.createElement('small');
      gNote.className = 'section-note';
      gNote.textContent = 'Click any screenshot to open full size';
      gHead.append(gh4, gNote);
      wrap.appendChild(gHead);

      const galleryEl = document.createElement('div');
      galleryEl.className = 'modal-gallery';
      data.gallery.forEach((shot) => {
        const link = document.createElement('a');
        link.href = shot.src;
        link.target = '_blank';
        link.rel = 'noopener';

        const fig = document.createElement('figure');
        fig.className = 'modal-shot';
        const img = document.createElement('img');
        img.src = shot.src;
        img.alt = shot.caption;
        img.loading = 'lazy';
        const cap = document.createElement('figcaption');
        cap.textContent = shot.caption;
        fig.append(img, cap);
        link.appendChild(fig);
        galleryEl.appendChild(link);
      });
      wrap.appendChild(galleryEl);
      modalBody.appendChild(wrap);
    }

    if (data.chart) {
      const chartPanel = document.createElement('div');
      chartPanel.className = 'eda-chart-panel';

      const head = document.createElement('div');
      head.className = 'eda-chart-head';
      const h4 = document.createElement('h4');
      h4.textContent = data.chart.title;
      const note = document.createElement('small');
      note.className = 'section-note';
      note.textContent = data.chart.note;
      head.append(h4, note);
      chartPanel.appendChild(head);

      const barsWrap = document.createElement('div');
      barsWrap.className = 'eda-bars';
      data.chart.bars.forEach((bar) => {
        const row = document.createElement('div');
        row.className = 'eda-bar-row';

        const label = document.createElement('span');
        label.className = 'eda-bar-label';
        label.textContent = bar.label;

        const track = document.createElement('div');
        track.className = 'eda-bar-track';
        const fill = document.createElement('div');
        fill.className = 'eda-bar-fill';
        fill.style.width = `${Math.round((bar.count / bar.max) * 100)}%`;
        track.appendChild(fill);

        const val = document.createElement('span');
        val.className = 'eda-bar-val';
        val.textContent = `${bar.count}`;

        row.append(label, track, val);
        barsWrap.appendChild(row);
      });
      chartPanel.appendChild(barsWrap);
      modalBody.appendChild(chartPanel);
    }

    const grid = document.createElement('div');
    grid.className = 'modal-grid';
    data.panels.forEach((panel) => {
      const box = document.createElement('div');
      box.className = 'modal-panel';
      const h4 = document.createElement('h4');
      h4.textContent = panel.heading;
      const ul = document.createElement('ul');
      panel.items.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
      });
      box.append(h4, ul);
      grid.appendChild(box);
    });
    modalBody.appendChild(grid);

    modalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn?.focus();
  };

  const closeModal = () => {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    lastTrigger?.focus();
  };

  document.querySelectorAll('.case-study-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      lastTrigger = btn;
      renderModal(btn.dataset.project);
    });
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modalBackdrop && !modalBackdrop.hidden) {
        closeModal();
      } else if (navigation?.classList.contains('open')) {
        setMenuOpen(false);
        toggle?.focus();
      }
    }
  });

  // Copy Email to Clipboard
  const copyBtn = document.getElementById('copy-email-btn');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || 'kamranakhtarsial@gmail.com';
    const labelSpan = copyBtn.querySelector('span');
    try {
      await navigator.clipboard.writeText(email);
      if (labelSpan) labelSpan.textContent = 'Copied!';
      showToast(`Copied ${email} to clipboard`);
      setTimeout(() => {
        if (labelSpan) labelSpan.textContent = 'Copy email';
      }, 2000);
    } catch (e) {
      showToast(`Email: ${email}`);
    }
  });

  // Active Navigation & Scroll Reveal
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navigation?.querySelectorAll('a').forEach((link) => {
          const isActive = link.hash === `#${entry.target.id}`;
          link.classList.toggle('active', isActive);
          if (isActive) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-30% 0px -58% 0px' });

    document.querySelectorAll('main section[id]').forEach((section) => navObserver.observe(section));

    const revealTargets = document.querySelectorAll('.project-card, .experience-card, .skill-group, .degree-card, .cert-list, .contact-inner, .footer');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });

    revealTargets.forEach((element, index) => {
      element.classList.add('reveal-on-scroll');
      element.style.setProperty('--reveal-delay', `${(index % 3) * 60}ms`);
      revealObserver.observe(element);
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
