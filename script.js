/**
 * BRANDINGKIT — Business Automation & Digital Growth Agency
 * Interactive JavaScript Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initStickyHeader();
  initMobileMenu();
  initPlatformTabs();
  initServiceFilters();
  initRoiCalculator();
  initFaqAccordion();
  initConsultationModal();
  initChartInteractivity();
  initContactPage();
  initServicesPage();
  initFloatingWhatsApp();
  init3DMotionControl();
  initSpatialBackgroundCanvas();
  initHero3DScene();
  initModularBrandKit();
  initSocialProof3D();
  init3DTiltCards();
  initScroll3DStorytelling();
  initPortfolioLightbox();
  initFinalCta3D();
});

/* ==========================================================================
   1. STICKY HEADER & SCROLL BEHAVIOR
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const drawerLinks = document.querySelectorAll('.mobile-drawer-links a, .mobile-nav-drawer .btn');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.toggle('open');
    const isOpen = drawer.classList.contains('open');
    toggleBtn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      document.body.style.overflow = '';
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==========================================================================
   3. BUSINESS AUTOMATION PLATFORM TABS
   ========================================================================== */
function initPlatformTabs() {
  const tabBtns = document.querySelectorAll('.plat-tab-btn');
  const tabContents = document.querySelectorAll('.plat-tab-content');

  if (!tabBtns.length || !tabContents.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Update button active state
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update panel visibility
      tabContents.forEach(content => {
        if (content.id === targetTab) {
          content.classList.add('active');
        } else {
          content.classList.remove('active');
        }
      });
    });
  });
}

/* ==========================================================================
   4. SERVICES SECTION CATEGORY FILTER
   ========================================================================== */
function initServiceFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn, .category-tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  if (!filterBtns.length || !serviceCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter');

      // Update button active state & ARIA
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Filter cards
      serviceCards.forEach(card => {
        const cardCat = card.getAttribute('data-category') || '';
        if (category === 'all' || cardCat.includes(category)) {
          card.style.display = 'flex';
          card.style.animation = 'fadeInPanel 0.35s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   5. INTERACTIVE ROI CALCULATOR
   ========================================================================== */
function initRoiCalculator() {
  const spendSlider = document.getElementById('calcSpend');
  const dealSlider = document.getElementById('calcDeal');
  const industrySelect = document.getElementById('calcIndustry');

  const spendDisplay = document.getElementById('spendDisplay');
  const dealDisplay = document.getElementById('dealDisplay');

  const outLeads = document.getElementById('outLeads');
  const outConversions = document.getElementById('outConversions');
  const outHours = document.getElementById('outHours');
  const outRevenue = document.getElementById('outRevenue');
  const outRoi = document.getElementById('outRoi');

  if (!spendSlider || !dealSlider) return;

  const industryMultipliers = {
    b2b: { cpl: 850, closeRate: 0.12, hoursFactor: 0.08 },
    healthcare: { cpl: 450, closeRate: 0.22, hoursFactor: 0.06 },
    realestate: { cpl: 1200, closeRate: 0.08, hoursFactor: 0.1 },
    ecommerce: { cpl: 320, closeRate: 0.28, hoursFactor: 0.05 },
    services: { cpl: 650, closeRate: 0.18, hoursFactor: 0.07 }
  };

  function formatIndianCurrency(num) {
    if (num >= 10000000) {
      return '₹' + (num / 10000000).toFixed(2) + ' Cr';
    } else if (num >= 100000) {
      return '₹' + (num / 100000).toFixed(2) + ' L';
    } else {
      return '₹' + num.toLocaleString('en-IN');
    }
  }

  function updateCalculations() {
    const spend = parseInt(spendSlider.value, 10);
    const dealValue = parseInt(dealSlider.value, 10);
    const industryKey = industrySelect ? industrySelect.value : 'b2b';
    const profile = industryMultipliers[industryKey] || industryMultipliers.b2b;

    // Format display
    spendDisplay.textContent = formatIndianCurrency(spend);
    dealDisplay.textContent = formatIndianCurrency(dealValue);

    // Dynamic Calculations
    // 1. Leads generated from spend & average cost per lead
    const leads = Math.round(spend / profile.cpl);
    
    // 2. Automated conversions with +40% boost over standard manual processes
    const conversions = Math.max(1, Math.round(leads * profile.closeRate * 1.4));
    
    // 3. Operational hours saved via WhatsApp & CRM workflows
    const savedHours = Math.round(leads * profile.hoursFactor * 1.5) + 35;
    
    // 4. Projected Pipeline Revenue
    const projectedRevenue = conversions * dealValue;
    
    // 5. Projected ROAS / ROI Multiple
    const roiMultiple = (projectedRevenue / spend).toFixed(1);

    // Update UI
    outLeads.textContent = leads.toLocaleString('en-IN');
    outConversions.textContent = conversions.toLocaleString('en-IN');
    outHours.textContent = savedHours + ' hrs';
    outRevenue.textContent = formatIndianCurrency(projectedRevenue);
    if (outRoi) outRoi.textContent = roiMultiple + 'x ROI';
  }

  spendSlider.addEventListener('input', updateCalculations);
  dealSlider.addEventListener('input', updateCalculations);
  if (industrySelect) industrySelect.addEventListener('change', updateCalculations);

  updateCalculations();
}

/* ==========================================================================
   6. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(i => i.classList.remove('active'));

      // If clicked item wasn't open, open it
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   7. CONSULTATION BOOKING MODAL & TOAST
   ========================================================================== */
function initConsultationModal() {
  const modal = document.getElementById('consultationModal');
  const openButtons = document.querySelectorAll('.open-consultation-btn, a[href="#consultation"]');
  const closeBtn = document.querySelector('.modal-close-btn');
  const form = document.getElementById('consultationForm');
  const toast = document.getElementById('toastNotice');

  if (!modal) return;

  function openModal(prefillService = '') {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (prefillService) {
      const modalAlias = {
        'Search Engine Optimization': 'SEO',
        'Creative Design & Video Editing': 'Creative Design'
      };
      const resolvedService = modalAlias[prefillService] || prefillService;
      const checkbox = modal.querySelector(`input[name="services"][value="${resolvedService}"]`);
      if (checkbox) {
        checkbox.checked = true;
        checkbox.closest('.custom-checkbox-pill')?.classList.add('checked');
      }
    }
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service') || '';
      openModal(service);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Checkbox pill toggle visual states
  const checkboxPills = modal.querySelectorAll('.custom-checkbox-pill');
  checkboxPills.forEach(pill => {
    const input = pill.querySelector('input');
    if (!input) return;

    pill.addEventListener('click', (e) => {
      if (e.target !== input) {
        input.checked = !input.checked;
      }
      pill.classList.toggle('checked', input.checked);
    });
  });

  // Handle Form Submit
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('consultName')?.value || '';
      const phone = document.getElementById('consultPhone')?.value || '';
      const company = document.getElementById('consultCompany')?.value || '';
      const selectedServices = Array.from(modal.querySelectorAll('input[name="services"]:checked'))
        .map(el => el.value)
        .join(', ');

      closeModal();

      // Show toast
      if (toast) {
        const toastMsg = toast.querySelector('.toast-msg');
        if (toastMsg) {
          toastMsg.textContent = `Thank you ${name}! Our Chennai team will reach out via WhatsApp at ${phone} within 15 minutes.`;
        }
        toast.classList.add('show');
        setTimeout(() => {
          toast.classList.remove('show');
        }, 5500);
      }

      // Optional WhatsApp trigger redirect
      const waText = encodeURIComponent(
        `Hi Brandingkit Team, I am interested in accelerating my business growth.\nName: ${name}\nCompany: ${company}\nPhone: ${phone}\nServices: ${selectedServices || 'All-in-one Growth Stack'}`
      );
      
      // Delay slightly for smooth UX
      setTimeout(() => {
        window.open(`https://wa.me/917904053790?text=${waText}`, '_blank');
      }, 1200);

      form.reset();
      checkboxPills.forEach(p => p.classList.remove('checked'));
    });
  }
}

/* ==========================================================================
   8. HERO CHART INTERACTION & PULSE EFFECT
   ========================================================================== */
function initChartInteractivity() {
  const chartSvg = document.querySelector('.chart-svg-container svg');
  if (!chartSvg) return;

  const points = chartSvg.querySelectorAll('.data-point');
  points.forEach(point => {
    point.addEventListener('mouseenter', () => {
      point.setAttribute('r', '7');
      point.setAttribute('stroke-width', '3');
    });
    point.addEventListener('mouseleave', () => {
      point.setAttribute('r', '4.5');
      point.setAttribute('stroke-width', '2');
    });
  });
}

/* ==========================================================================
   9. DARK & LIGHT THEME TOGGLE ENGINE
   ========================================================================== */
function initThemeToggle() {
  const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
  if (!toggleBtns.length) return;

  const savedTheme = localStorage.getItem('theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let currentTheme = savedTheme ? savedTheme : (systemDark ? 'dark' : 'light');

  function updateThemeUI(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    toggleBtns.forEach(btn => {
      const textSpan = btn.querySelector('.theme-toggle-text');
      const isDark = theme === 'dark';
      btn.setAttribute('aria-label', isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme');
      btn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      if (textSpan) {
        textSpan.textContent = isDark ? 'Light Mode' : 'Dark Mode';
      }
    });
  }

  // Set initial UI state
  updateThemeUI(currentTheme);

  // Click handlers for theme toggle buttons
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      updateThemeUI(nextTheme);
    });
  });

  // Listen to OS system color scheme changes if user has not set explicit preference
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      updateThemeUI(e.matches ? 'dark' : 'light');
    }
  });
}

/* ==========================================================================
   10. CONTACT PAGE INTERACTIVITY (Form, Copy Email, WhatsApp)
   ========================================================================== */
function initContactPage() {
  const contactForm = document.getElementById('contactPageForm');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toastNotice');

  function showToast(message) {
    if (!toast) return;
    const toastMsg = toast.querySelector('.toast-msg');
    if (toastMsg) toastMsg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 5000);
  }

  // One-click Copy Email
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = 'contact@brandingkit.in';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email contact@brandingkit.in copied to clipboard!');
      } catch (err) {
        showToast('Email: contact@brandingkit.in');
      }
    });
  }

  // Interactive Checkbox Pills in Contact Form
  const pageCheckboxes = document.querySelectorAll('#contactPageForm .custom-checkbox-pill');
  pageCheckboxes.forEach(pill => {
    const input = pill.querySelector('input');
    if (!input) return;
    pill.addEventListener('click', (e) => {
      if (e.target !== input) {
        input.checked = !input.checked;
      }
      pill.classList.toggle('checked', input.checked);
    });
  });

  // Contact Form Submission
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName')?.value || '';
      const phone = document.getElementById('contactPhone')?.value || '';
      const email = document.getElementById('contactEmail')?.value || '';
      const company = document.getElementById('contactCompany')?.value || '';
      const message = document.getElementById('contactMessage')?.value || '';
      const selectedServices = Array.from(document.querySelectorAll('#contactPageForm input[name="services"]:checked'))
        .map(el => el.value)
        .join(', ');

      showToast(`Thank you ${name}! Your inquiry has been sent to our Chennai team. Connecting to WhatsApp...`);

      // WhatsApp routing
      const waText = encodeURIComponent(
        `Hi Brandingkit Team, I am reaching out from your website contact page.\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nCompany: ${company}\nServices: ${selectedServices || 'Growth Solutions'}\nMessage: ${message}`
      );

      setTimeout(() => {
        window.open(`https://wa.me/917904053790?text=${waText}`, '_blank');
      }, 1200);

      contactForm.reset();
      pageCheckboxes.forEach(p => p.classList.remove('checked'));
    });
  }
}

/* ==========================================================================
   11. FLOATING WHATSAPP BUTTON (Cross-platform Click Helper)
   ========================================================================== */
function initFloatingWhatsApp() {
  const waBtn = document.querySelector('.whatsapp-float-btn');
  if (!waBtn) return;

  waBtn.addEventListener('click', (e) => {
    const url = waBtn.getAttribute('href');
    if (!url) return;
    // Explicitly guarantee opening even if anchor default click is hindered
    window.open(url, '_blank', 'noopener,noreferrer');
    e.preventDefault();
  });
}

/* ==========================================================================
   12. SERVICES PAGE INTERACTIVITY (Form, Chart Tooltips, Pre-fills)
   ========================================================================== */
function initServicesPage() {
  const inquiryForm = document.getElementById('servicesInquiryForm');
  const toast = document.getElementById('toastNotice');

  function showToast(message) {
    if (!toast) return;
    const toastMsg = toast.querySelector('.toast-msg');
    if (toastMsg) toastMsg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 5500);
  }

  // Modern ARIA state synchronization for :user-invalid compliant fields
  const syncAria = (el) => {
    if (el && el.setAttribute) {
      el.setAttribute('aria-invalid', el.matches(':user-invalid') ? 'true' : 'false');
    }
  };
  document.addEventListener('blur', (e) => syncAria(e.target), true);
  document.addEventListener('input', (e) => {
    if (e.target.hasAttribute && e.target.hasAttribute('aria-invalid')) syncAria(e.target);
  });

  // Services Page Main Inquiry Form Submission
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = document.getElementById('serviceFullName')?.value?.trim() || '';
      const businessName = document.getElementById('serviceBusinessName')?.value?.trim() || '';
      const phone = document.getElementById('servicePhone')?.value?.trim() || '';
      const email = document.getElementById('serviceEmail')?.value?.trim() || '';
      const service = document.getElementById('serviceInterested')?.value || 'All-in-One Growth Stack';
      const budget = document.getElementById('serviceBudget')?.value || 'Not Specified';
      const goals = document.getElementById('serviceGoals')?.value?.trim() || '';

      // Basic client-side check
      if (!fullName || !phone || !email || !businessName) {
        showToast('Please fill in all required fields.');
        return;
      }

      showToast(`Thank you, ${fullName}! Your growth consultation request for ${businessName} has been received. Connecting to WhatsApp...`);

      // WhatsApp routing payload with all submitted parameters
      const waText = encodeURIComponent(
        `Hi Brandingkit Team, I am requesting a free consultation from your Services page.\n\n` +
        `👤 Name: ${fullName}\n` +
        `🏢 Business: ${businessName}\n` +
        `📱 Phone: ${phone}\n` +
        `✉️ Email: ${email}\n` +
        `🎯 Service Interested: ${service}\n` +
        `💰 Monthly Budget: ${budget}\n` +
        `🚀 Business Goals: ${goals || 'Scale qualified leads and automate workflows'}`
      );

      setTimeout(() => {
        window.open(`https://wa.me/917904053790?text=${waText}`, '_blank');
      }, 1200);

      inquiryForm.reset();
    });
  }

  // Pre-fill Consultation Select & Modal when clicking service card CTAs
  const selectAlias = {
    'SEO': 'Search Engine Optimization',
    'Creative Design': 'Creative Design & Video Editing'
  };
  const serviceActionBtns = document.querySelectorAll('.service-card [data-service]');
  serviceActionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetService = btn.getAttribute('data-service');
      const selectBox = document.getElementById('serviceInterested');
      if (selectBox && targetService) {
        const mapped = selectAlias[targetService] || targetService;
        const hasOption = Array.from(selectBox.options).some(opt => opt.value === mapped);
        if (hasOption) selectBox.value = mapped;
      }
    });
  });

  // Interactive Chart Tooltips in Hero Dashboard
  const chartPoints = document.querySelectorAll('.dash-chart-svg .chart-point');
  chartPoints.forEach(point => {
    point.addEventListener('mouseenter', () => {
      point.setAttribute('r', '6');
      point.setAttribute('stroke-width', '3');
    });
    point.addEventListener('mouseleave', () => {
      point.setAttribute('r', '4');
      point.setAttribute('stroke-width', '2');
    });
  });
}

/* ==========================================================================
   13. 3D MOTION ACCESSIBILITY CONTROL (WCAG 2.2.2 Pause / Resume)
   ========================================================================== */
function init3DMotionControl() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.__bk3dPaused = prefersReduced;
  if (prefersReduced) {
    document.documentElement.classList.add('is-motion-paused');
  }

  const toggleBtn = document.getElementById('toggle3dMotionBtn');
  if (!toggleBtn) return;

  const labelEl = toggleBtn.querySelector('.motion-label');
  const syncBtn = () => {
    const paused = Boolean(window.__bk3dPaused);
    document.documentElement.classList.toggle('is-motion-paused', paused);
    if (labelEl) labelEl.textContent = paused ? 'Resume 3D' : 'Pause 3D';
    toggleBtn.setAttribute('aria-label', paused ? 'Resume 3D animations' : 'Pause 3D animations');
  };

  syncBtn();
  toggleBtn.addEventListener('click', () => {
    window.__bk3dPaused = !window.__bk3dPaused;
    syncBtn();
  });
}

/* ==========================================================================
   14. INTERACTIVE HERO 3D ECOSYSTEM (Three.js + Cursor Perspective Tilt)
   ========================================================================== */
function initHero3DScene() {
  const canvas = document.getElementById('hero3dCanvas');
  const heroSection = document.querySelector('.hero-section, .services-hero');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Cursor-reactive 3D tilt on Hero Dashboard stage
  const dashFrame = document.querySelector('.hero-3d-stage .dashboard-mockup-frame, .hero-growth-dashboard.hero-3d-stage');
  if (dashFrame && heroSection && isFinePointer && !prefersReduced) {
    let rafId = null;
    let targetRx = 0;
    let targetRy = 0;

    heroSection.addEventListener('pointermove', (e) => {
      if (window.__bk3dPaused) return;
      const rect = heroSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRy = nx * 6.5;
      targetRx = -ny * 5.5;

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          dashFrame.style.transform = `rotateX(${targetRx.toFixed(2)}deg) rotateY(${targetRy.toFixed(2)}deg)`;
          rafId = null;
        });
      }
    });

    heroSection.addEventListener('pointerleave', () => {
      dashFrame.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  // Three.js Interactive Floating Ecosystem & Geometric Prism
  if (!canvas || typeof window.THREE === 'undefined' || prefersReduced) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    return; // Graceful fallback when WebGL is unavailable
  }

  const THREE = window.THREE;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const resizeRenderer = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const width = parent.clientWidth || window.innerWidth;
    const height = parent.clientHeight || 640;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  resizeRenderer();
  window.addEventListener('resize', resizeRenderer, { passive: true });

  // Lighting
  scene.add(new THREE.AmbientLight(0x93c5fd, 1.1));
  const keyLight = new THREE.DirectionalLight(0x38bdf8, 2.2);
  keyLight.position.set(5, 6, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0xa855f7, 1.8);
  rimLight.position.set(-6, -4, 5);
  scene.add(rimLight);

  // Central Ecosystem Group
  const ecoGroup = new THREE.Group();
  const isSplitHero = Boolean(document.querySelector('.services-hero'));
  ecoGroup.position.set(isSplitHero ? 2.4 : 0, isSplitHero ? 0.2 : 1.1, 0);
  scene.add(ecoGroup);

  // Morphing Wireframe Outer Prism + Inner Faceted Core
  const outerGeo = new THREE.IcosahedronGeometry(2.15, 1);
  const outerMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.35,
    wireframe: true,
    transparent: true,
    opacity: 0.42
  });
  const outerPrism = new THREE.Mesh(outerGeo, outerMat);
  ecoGroup.add(outerPrism);

  const innerGeo = new THREE.OctahedronGeometry(1.15, 0);
  const innerMat = new THREE.MeshPhysicalMaterial({
    color: 0x60a5fa,
    emissive: 0x3b82f6,
    emissiveIntensity: 0.28,
    roughness: 0.18,
    metalness: 0.35,
    transparent: true,
    opacity: 0.72
  });
  const innerCore = new THREE.Mesh(innerGeo, innerMat);
  ecoGroup.add(innerCore);

  // Orbital Ecosystem Rings
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(3.3, 0.028, 12, 96),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.38 })
  );
  ring1.rotation.x = Math.PI * 0.36;
  ring1.rotation.y = Math.PI * 0.14;
  ecoGroup.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(4.1, 0.022, 12, 96),
    new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.28 })
  );
  ring2.rotation.x = -Math.PI * 0.32;
  ring2.rotation.y = -Math.PI * 0.2;
  ecoGroup.add(ring2);

  // Orbiting Marketing & Automation Nodes (Ads, Analytics, WhatsApp, CRM, SEO, Funnels)
  const nodeConfigs = [
    { color: 0x3b82f6, radius: 3.3, speed: 0.45, phase: 0.0, size: 0.24 },
    { color: 0x10b981, radius: 3.3, speed: 0.45, phase: 2.1, size: 0.24 },
    { color: 0x22d3ee, radius: 3.3, speed: 0.45, phase: 4.2, size: 0.22 },
    { color: 0xa855f7, radius: 4.1, speed: -0.34, phase: 0.8, size: 0.26 },
    { color: 0xf59e0b, radius: 4.1, speed: -0.34, phase: 2.9, size: 0.22 },
    { color: 0x60a5fa, radius: 4.1, speed: -0.34, phase: 5.0, size: 0.22 }
  ];

  const orbitNodes = nodeConfigs.map((cfg, idx) => {
    const geom = idx % 2 === 0
      ? new THREE.OctahedronGeometry(cfg.size, 0)
      : new THREE.BoxGeometry(cfg.size * 1.4, cfg.size * 1.4, cfg.size * 1.4);
    const mat = new THREE.MeshStandardMaterial({
      color: cfg.color,
      emissive: cfg.color,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.5
    });
    const mesh = new THREE.Mesh(geom, mat);
    ecoGroup.add(mesh);
    return { mesh, cfg };
  });

  // Subtle Particle Constellation
  const particleCount = 110;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({ color: 0x60a5fa, size: 0.055, transparent: true, opacity: 0.5 })
  );
  scene.add(particles);

  // Pointer parallax tracking
  let mouseX = 0;
  let mouseY = 0;
  if (isFinePointer && heroSection) {
    heroSection.addEventListener('pointermove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }, { passive: true });
  }

  // Visibility throttling so offscreen canvas uses zero GPU
  let isVisible = true;
  if ('IntersectionObserver' in window && heroSection) {
    const obs = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.02 });
    obs.observe(heroSection);
  }

  const clock = new THREE.Clock();
  let elapsedAccum = 0;

  function animateHero3D() {
    requestAnimationFrame(animateHero3D);
    if (!isVisible) return;

    const delta = Math.min(clock.getDelta(), 0.05);
    if (!window.__bk3dPaused) {
      elapsedAccum += delta;
      outerPrism.rotation.y = elapsedAccum * 0.24;
      outerPrism.rotation.x = Math.sin(elapsedAccum * 0.35) * 0.22;
      const pulse = 1 + Math.sin(elapsedAccum * 1.4) * 0.04;
      outerPrism.scale.set(pulse, pulse, pulse);

      innerCore.rotation.y = -elapsedAccum * 0.42;
      innerCore.rotation.z = elapsedAccum * 0.28;
      ring1.rotation.z = elapsedAccum * 0.14;
      ring2.rotation.z = -elapsedAccum * 0.1;

      orbitNodes.forEach(({ mesh, cfg }, i) => {
        const angle = elapsedAccum * cfg.speed + cfg.phase;
        const tiltY = i < 3 ? 0.36 : -0.32;
        mesh.position.x = Math.cos(angle) * cfg.radius;
        mesh.position.y = Math.sin(angle) * cfg.radius * Math.sin(tiltY * Math.PI);
        mesh.position.z = Math.sin(angle) * cfg.radius * Math.cos(tiltY * Math.PI);
        mesh.rotation.x += delta * 0.9;
        mesh.rotation.y += delta * 1.1;
      });

      particles.rotation.y = elapsedAccum * 0.03;
    }

    // Smooth cursor tilt on the entire 3D ecosystem
    ecoGroup.rotation.y += (mouseX * 0.32 - ecoGroup.rotation.y) * 0.06;
    ecoGroup.rotation.x += (mouseY * 0.22 - ecoGroup.rotation.x) * 0.06;

    renderer.render(scene, camera);
  }

  animateHero3D();
}

/* ==========================================================================
   15. 3D GLASSMORPHISM & BENTO CARD MICRO-TILT ENGINE
   ========================================================================== */
function init3DTiltCards() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (prefersReduced || !isFinePointer) return;

  const selector = [
    '.service-card',
    '.step-card',
    '.process-card-item',
    '.why-pillar-card',
    '.why-benefit-card',
    '.industry-card',
    '.workflow-node-card',
    '.showcase-stat-box',
    '.case-card',
    '.portfolio-card-item'
  ].join(', ');

  const cards = document.querySelectorAll(selector);
  if (!cards.length) return;

  cards.forEach(card => {
    card.classList.add('tilt-3d-active');
    let rafId = null;

    card.addEventListener('pointermove', (e) => {
      if (window.__bk3dPaused) return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width) - 0.5;
      const py = (y / rect.height) - 0.5;
      const rotateY = (px * 9).toFixed(2);
      const rotateX = (-py * 9).toFixed(2);
      const gx = ((x / rect.width) * 100).toFixed(1) + '%';
      const gy = ((y / rect.height) * 100).toFixed(1) + '%';

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        card.style.setProperty('--tilt-gx', gx);
        card.style.setProperty('--tilt-gy', gy);
        card.style.setProperty('--tilt-opacity', '1');
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        rafId = null;
      });
    });

    card.addEventListener('pointerleave', () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      card.style.setProperty('--tilt-opacity', '0');
      card.style.transform = '';
    });
  });
}

/* ==========================================================================
   16. SCROLL-DRIVEN 3D FUNNEL PIPELINE STORYTELLING (GSAP + Three.js)
   ========================================================================== */
function initScroll3DStorytelling() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const storyCanvas = document.getElementById('story3dCanvas');
  const phaseLabel = document.getElementById('story3dPhaseLabel');
  const storyCaption = document.getElementById('story3dCaption');
  const storyCards = document.querySelectorAll('#how-it-works .step-card, #growth-process .process-card-item');

  const phases = [
    {
      label: '01 / ATTRACT',
      color: 0x3b82f6,
      caption: '<strong>Attract:</strong> Multi-channel traffic nodes enter the top of your 3D brand funnel.'
    },
    {
      label: '02 / CAPTURE',
      color: 0xa855f7,
      caption: '<strong>Capture:</strong> High-intent visitors lock into landing pages &amp; WhatsApp entry filters.'
    },
    {
      label: '03 / AUTOMATE',
      color: 0x06b6d4,
      caption: '<strong>Automate:</strong> Central CRM &amp; AI qualification filter scores and routes leads in &lt;2s.'
    },
    {
      label: '04 / CONVERT',
      color: 0x10b981,
      caption: '<strong>Convert:</strong> Qualified leads emerge as golden conversion tokens &amp; tracked deals.'
    }
  ];

  let storyProgress = 0;

  function setActivePhase(idx) {
    const safeIdx = Math.max(0, Math.min(phases.length - 1, idx));
    const phase = phases[safeIdx];
    if (phaseLabel) phaseLabel.textContent = phase.label;
    if (storyCaption) storyCaption.innerHTML = phase.caption;
    storyCards.forEach((c, i) => {
      c.classList.toggle('is-story-active', i === safeIdx);
    });
    return phase;
  }

  setActivePhase(0);

  // Three.js 3D Funnel / Node Pipeline -> Golden Conversion Tokens
  let storyCoreState = null;
  if (storyCanvas && typeof window.THREE !== 'undefined' && !prefersReduced) {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: storyCanvas, alpha: true, antialias: true });
    } catch (err) {
      renderer = null;
    }

    if (renderer) {
      const THREE = window.THREE;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
      camera.position.set(0, 0.35, 5.6);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const resizeStory = () => {
        const wrap = storyCanvas.parentElement;
        if (!wrap) return;
        const w = wrap.clientWidth || 300;
        const h = wrap.clientHeight || 250;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };
      resizeStory();
      window.addEventListener('resize', resizeStory, { passive: true });

      scene.add(new THREE.AmbientLight(0xffffff, 0.95));
      const pLight = new THREE.PointLight(0x38bdf8, 2.4, 20);
      pLight.position.set(3, 4, 4);
      scene.add(pLight);

      const pipelineGroup = new THREE.Group();
      scene.add(pipelineGroup);

      // Central Funnel / Brand Filter
      const funnelMat = new THREE.MeshPhysicalMaterial({
        color: 0x3b82f6,
        emissive: 0x1d4ed8,
        emissiveIntensity: 0.42,
        roughness: 0.2,
        metalness: 0.4,
        transparent: true,
        opacity: 0.58,
        wireframe: false
      });
      const funnelCone = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 0.42, 1.55, 18, 1, true), funnelMat);
      funnelCone.position.y = 0.15;
      pipelineGroup.add(funnelCone);

      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x60a5fa,
        wireframe: true,
        transparent: true,
        opacity: 0.5
      });
      const funnelWire = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 0.45, 1.6, 12, 1, true), wireMat);
      funnelWire.position.y = 0.15;
      pipelineGroup.add(funnelWire);

      // Top Inbound Traffic Nodes (flowing into funnel)
      const trafficColors = [0x38bdf8, 0xa855f7, 0x3b82f6, 0x22d3ee, 0x60a5fa, 0xc084fc];
      const trafficNodes = trafficColors.map((col, i) => {
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 12, 12),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.65 })
        );
        pipelineGroup.add(mesh);
        return { mesh, offset: i / trafficColors.length };
      });

      // Bottom Golden Conversion Tokens (emerging from funnel)
      const goldenTokens = Array.from({ length: 4 }, (_, i) => {
        const token = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.22, 0.08, 20),
          new THREE.MeshStandardMaterial({
            color: 0xfbbf24,
            emissive: 0xd97706,
            emissiveIntensity: 0.65,
            metalness: 0.8,
            roughness: 0.2
          })
        );
        token.rotation.x = Math.PI * 0.42;
        pipelineGroup.add(token);
        return { mesh: token, offset: i / 4 };
      });

      let storyVisible = true;
      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          storyVisible = entries[0]?.isIntersecting ?? true;
        }, { threshold: 0.05 });
        obs.observe(storyCanvas);
      }

      const clock = new THREE.Clock();
      let idleTime = 0;

      storyCoreState = { funnelMat, wireMat };

      function animateStory3D() {
        requestAnimationFrame(animateStory3D);
        if (!storyVisible) return;

        const dt = Math.min(clock.getDelta(), 0.05);
        if (!window.__bk3dPaused) {
          idleTime += dt;
        }

        // Scroll-linked camera orbit around the 3D funnel pipeline
        const orbitAngle = idleTime * 0.38 + storyProgress * Math.PI * 1.8;
        camera.position.x = Math.sin(orbitAngle) * 5.2;
        camera.position.z = Math.cos(orbitAngle) * 5.2;
        camera.position.y = 0.85 - storyProgress * 1.1;
        camera.lookAt(0, 0, 0);

        funnelWire.rotation.y = idleTime * 0.4;

        // Traffic nodes spiral down into the funnel
        trafficNodes.forEach(({ mesh, offset }) => {
          const cycle = (idleTime * 0.34 + offset) % 1;
          const y = 1.65 - cycle * 1.6;
          const r = 1.25 * (1 - cycle * 0.72);
          const ang = cycle * Math.PI * 3.5 + offset * Math.PI * 2;
          mesh.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
          const sc = 1 - cycle * 0.35;
          mesh.scale.set(sc, sc, sc);
        });

        // Golden conversion tokens emerge below
        goldenTokens.forEach(({ mesh, offset }) => {
          const cycle = (idleTime * 0.28 + offset) % 1;
          const y = -0.65 - cycle * 1.05;
          const ang = offset * Math.PI * 2 + idleTime * 0.9;
          const r = 0.25 + cycle * 0.65;
          mesh.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
          mesh.rotation.z += dt * 1.8;
          const tokenBoost = 0.8 + storyProgress * 0.45;
          mesh.scale.set(tokenBoost, tokenBoost, tokenBoost);
        });

        renderer.render(scene, camera);
      }

      animateStory3D();
    }
  }

  // GSAP ScrollTrigger Integration (if loaded and motion allowed)
  if (!prefersReduced && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // 1. Scrubbed 3D Funnel Camera Orbit across #how-it-works or #growth-process
    const storySection = document.getElementById('how-it-works') || document.getElementById('growth-process');
    if (storySection) {
      ScrollTrigger.create({
        trigger: storySection,
        start: 'top 75%',
        end: 'bottom 35%',
        scrub: 0.6,
        onUpdate: (self) => {
          if (window.__bk3dPaused) return;
          storyProgress = self.progress;
          const phaseIdx = Math.min(3, Math.floor(self.progress * 4));
          const activePhase = setActivePhase(phaseIdx);
          if (storyCoreState) {
            storyCoreState.funnelMat.color.setHex(activePhase.color);
            storyCoreState.funnelMat.emissive.setHex(activePhase.color);
            storyCoreState.wireMat.color.setHex(activePhase.color);
          }
        }
      });
    }

    // 2. Staggered 3D depth reveals for grids (compositor-safe transform + opacity)
    const revealGroups = [
      '.services-grid .service-card',
      '.cases-grid .case-card, .portfolio-cards-grid .portfolio-card-item',
      '.workflow-pipeline-grid .workflow-node-card',
      '.why-pillars-grid .why-pillar-card, .why-benefits-grid .why-benefit-card',
      '.industry-cards-grid .industry-card'
    ];

    revealGroups.forEach(groupSelector => {
      const items = document.querySelectorAll(groupSelector);
      if (!items.length) return;
      gsap.from(items, {
        scrollTrigger: {
          trigger: items[0].parentElement,
          start: 'top 84%',
          once: true
        },
        y: 26,
        rotationX: 7,
        scale: 0.97,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    });
  } else if (!prefersReduced && storyCards.length && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = Array.from(storyCards).indexOf(entry.target);
          if (idx !== -1) {
            storyProgress = (idx + 0.5) / storyCards.length;
            const activePhase = setActivePhase(idx);
            if (storyCoreState) {
              storyCoreState.funnelMat.color.setHex(activePhase.color);
              storyCoreState.wireMat.color.setHex(activePhase.color);
            }
          }
        }
      });
    }, { threshold: 0.55 });
    storyCards.forEach(card => obs.observe(card));
  }
}

/* ==========================================================================
   17. GLOBAL FIXED SPATIAL BACKGROUND CANVAS (z-index: 0)
   ========================================================================== */
function initSpatialBackgroundCanvas() {
  const canvas = document.getElementById('spatialBgCanvas');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canvas || typeof window.THREE === 'undefined' || prefersReduced) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  } catch (err) {
    return;
  }

  const THREE = window.THREE;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 12;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  const resizeBg = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  };
  resizeBg();
  window.addEventListener('resize', resizeBg, { passive: true });

  const count = 140;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 28;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: 0x3b82f6, size: 0.06, transparent: true, opacity: 0.36 });
  const stars = new THREE.Points(geo, mat);
  scene.add(stars);

  window.__bkSpatialState = { mat };

  const clock = new THREE.Clock();
  let t = 0;
  function renderBg() {
    requestAnimationFrame(renderBg);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!window.__bk3dPaused) {
      t += dt;
      stars.rotation.y = t * 0.025;
      stars.rotation.x = Math.sin(t * 0.05) * 0.06;
    }
    renderer.render(scene, camera);
  }
  renderBg();
}

/* ==========================================================================
   18. HERO "MODULAR BRAND KIT" INTERACTIVE 3D STAGE
   ========================================================================== */
function initModularBrandKit() {
  const stage = document.getElementById('modularBrandKitStage');
  const canvas = document.getElementById('heroBrandKitCanvas');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = window.matchMedia('(min-width: 769px) and (hover: hover) and (pointer: fine)').matches;

  // Cursor parallax tilt (±12°) only on desktop fine-pointer devices
  if (stage && isDesktop && !prefersReduced) {
    let rafId = null;
    stage.addEventListener('pointermove', (e) => {
      if (window.__bk3dPaused) return;
      const r = stage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      const ry = (nx * 24).toFixed(2); // ±12°
      const rx = (-ny * 24).toFixed(2);
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        stage.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        rafId = null;
      });
    });
    stage.addEventListener('pointerleave', () => {
      stage.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)';
    });
  }

  if (!canvas || typeof window.THREE === 'undefined' || prefersReduced) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (err) {
    return;
  }

  const THREE = window.THREE;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
  camera.position.set(0, 1.35, 5.2);
  camera.lookAt(0, 0.15, 0);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const resizeKit = () => {
    const wrap = canvas.parentElement;
    if (!wrap) return;
    const w = wrap.clientWidth || 360;
    const h = wrap.clientHeight || 310;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  resizeKit();
  window.addEventListener('resize', resizeKit, { passive: true });

  scene.add(new THREE.AmbientLight(0x93c5fd, 1.0));
  const topLight = new THREE.DirectionalLight(0x38bdf8, 2.2);
  topLight.position.set(4, 6, 5);
  scene.add(topLight);
  const sideLight = new THREE.DirectionalLight(0xa855f7, 1.8);
  sideLight.position.set(-5, 2, 4);
  scene.add(sideLight);

  const kitGroup = new THREE.Group();
  scene.add(kitGroup);

  // Matte-textured Modular Brand Kit Base Box
  const matteMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.72,
    metalness: 0.28
  });
  const baseBox = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.9, 1.9), matteMat);
  baseBox.position.y = -0.45;
  kitGroup.add(baseBox);

  // Glowing Bevel Trim around box opening
  const rimMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2.56, 0.07, 1.96),
    new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x2563eb, emissiveIntensity: 0.8 })
  );
  rimMesh.position.y = 0.02;
  kitGroup.add(rimMesh);

  // Hinged / Levitating Lid (angled open at back)
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.08, -0.95);
  lidGroup.rotation.x = -0.78;
  const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.14, 1.94), matteMat);
  lidMesh.position.set(0, 0, 0.95);
  lidGroup.add(lidMesh);
  kitGroup.add(lidGroup);

  // 3 Glowing Geometric Primitives emerging from the Brand Kit
  const primitives = {
    strategy: new THREE.Mesh(
      new THREE.OctahedronGeometry(0.46, 0),
      new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.65, roughness: 0.2, metalness: 0.4 })
    ),
    ads: new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.14, 16, 36),
      new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x2563eb, emissiveIntensity: 0.65, roughness: 0.25, metalness: 0.5 })
    ),
    identity: new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.44, 0),
      new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7c3aed, emissiveIntensity: 0.65, roughness: 0.2, metalness: 0.45 })
    )
  };

  primitives.strategy.position.set(-0.82, 0.65, 0.1);
  primitives.ads.position.set(0, 0.82, 0.2);
  primitives.identity.position.set(0.82, 0.65, 0.1);

  Object.values(primitives).forEach(m => kitGroup.add(m));

  let activeFocus = 'all';
  const modBtns = document.querySelectorAll('.kit-mod-btn[data-kit-focus]');
  modBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeFocus = btn.getAttribute('data-kit-focus') || 'all';
      modBtns.forEach(b => b.classList.toggle('active', b === btn));
    });
  });

  let kitVisible = true;
  if ('IntersectionObserver' in window && stage) {
    const obs = new IntersectionObserver((entries) => {
      kitVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.05 });
    obs.observe(stage);
  }

  const clock = new THREE.Clock();
  let t = 0;
  function animateKit() {
    requestAnimationFrame(animateKit);
    if (!kitVisible) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    if (!window.__bk3dPaused) {
      t += dt;
      // Zero-gravity bobbing loop
      kitGroup.position.y = Math.sin(t * 1.4) * 0.08;
      kitGroup.rotation.y = Math.sin(t * 0.55) * 0.28;
      lidGroup.rotation.x = -0.78 + Math.sin(t * 1.2) * 0.06;

      Object.entries(primitives).forEach(([key, mesh], idx) => {
        const isFocused = activeFocus === 'all' || activeFocus === key;
        const targetY = (key === 'ads' ? 0.85 : 0.68) + Math.sin(t * 1.8 + idx * 1.7) * 0.1 + (activeFocus === key ? 0.35 : 0);
        const targetScale = activeFocus === key ? 1.28 : (isFocused ? 1.0 : 0.72);
        mesh.position.y += (targetY - mesh.position.y) * 0.08;
        mesh.scale.x += (targetScale - mesh.scale.x) * 0.08;
        mesh.scale.y = mesh.scale.x;
        mesh.scale.z = mesh.scale.x;
        mesh.rotation.y += dt * (activeFocus === key ? 1.9 : 0.9);
        mesh.rotation.x += dt * 0.6;
      });
    }

    renderer.render(scene, camera);
  }
  animateKit();
}

/* ==========================================================================
   19. SOCIAL PROOF BAR — STAGGERED Z-AXIS SCROLL ENTRANCE
   ========================================================================== */
function initSocialProof3D() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  const items = document.querySelectorAll('.trust-strip-section .trust-badge-pill, .trust-strip-section .trust-stat-box');
  if (!items.length) return;

  gsap.from(items, {
    scrollTrigger: {
      trigger: '.trust-strip-section',
      start: 'top 86%',
      once: true
    },
    transformPerspective: 900,
    z: -40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.04,
    ease: 'power2.out',
    clearProps: 'transform,opacity'
  });
}

/* ==========================================================================
   20. PORTFOLIO LIGHTBOX (<dialog> with Creative Specs & Campaign Metrics)
   ========================================================================== */
function initPortfolioLightbox() {
  const dialog = document.getElementById('portfolioLightbox');
  if (!dialog) return;

  const industryEl = document.getElementById('lightboxIndustry');
  const titleEl = document.getElementById('lightboxTitle');
  const summaryEl = document.getElementById('lightboxSummary');
  const specsEl = document.getElementById('lightboxSpecsGrid');
  const metricsEl = document.getElementById('lightboxMetricsRow');
  const ctaBtn = document.getElementById('lightboxCtaBtn');

  const caseCatalog = {
    astra: {
      industry: 'Healthcare & Clinics • Chennai',
      title: 'Astra Multispecialty Care',
      summary: 'Replaced manual phone reception with an automated WhatsApp appointment booking bot and high-intent local Google Search Ads, eliminating missed patient inquiries.',
      service: 'Business Automation',
      specs: [
        { label: 'Creative & UX Stack', val: 'WhatsApp Flow + Local Landing Page' },
        { label: 'Traffic Channels', val: 'Google Search PPC + Local 3-Pack SEO' },
        { label: 'Automation SLA', val: '1.4s Instant Booking Confirmation' },
        { label: 'Deployment Timeline', val: '7 Days End-to-End' }
      ],
      metrics: ['+340% Confirmed Bookings', '94% Appointment Show-up', '1.4s Avg Bot Reply']
    },
    marutham: {
      industry: 'Real Estate Developers • OMR',
      title: 'Marutham Luxury Villas',
      summary: 'Connected Meta Lead Ad creatives directly to CRM routing and an automated WhatsApp brochure & site-visit scheduler for high-ticket villa launches.',
      service: 'Lead Generation',
      specs: [
        { label: 'Creative & UX Stack', val: 'Meta Carousel Ads + Interactive Brochure Bot' },
        { label: 'CRM Integration', val: 'Instant Lead Assignment + Site-Visit Calendar' },
        { label: 'Automation SLA', val: '8s Brochure & Floor Plan Delivery' },
        { label: 'Deployment Timeline', val: '10 Days Full Funnel' }
      ],
      metrics: ['₹14.2 Cr Pipeline (90 Days)', '4.8x Ad ROAS', '8s Brochure Delivery']
    },
    valves: {
      industry: 'B2B & Industrial Export • South India',
      title: 'Southern Precision Valves',
      summary: 'Executed technical B2B SEO, schema architecture, and LinkedIn lead generation feeding directly into automated enterprise RFP routing.',
      service: 'SEO',
      specs: [
        { label: 'Creative & UX Stack', val: 'Technical Spec Landing Pages + Brand Kit' },
        { label: 'Search & Acquisition', val: 'Technical B2B SEO + LinkedIn Lead Ads' },
        { label: 'Automation SLA', val: 'Zero Manual Data Entry to CRM' },
        { label: 'Deployment Timeline', val: '14 Days Core Launch' }
      ],
      metrics: ['#1 Google Rank (45+ Keywords)', '+240% Inbound RFPs', 'Zero Cold Calls']
    },
    'svc-realestate': {
      industry: 'Real Estate & Construction • Chennai OMR',
      title: 'Premium Residential Villa Community',
      summary: 'Hyper-targeted Meta advertising paired with an official WhatsApp Cloud API bot delivering floor plans and scheduling weekend site visits automatically.',
      service: 'Lead Generation',
      specs: [
        { label: 'Ad Format', val: 'Meta Reel & Carousel Lead Ads' },
        { label: 'WhatsApp Flow', val: 'Floor Plan PDF + Location Pin + Slot Picker' },
        { label: 'CRM Routing', val: 'Territory-Based Round-Robin' },
        { label: 'Response Gain', val: '78% Faster Lead Contact' }
      ],
      metrics: ['4.2x ROAS', '2,800+ Verified Inquiries', '78% Faster Response']
    },
    'svc-healthcare': {
      industry: 'Healthcare & Diagnostics • Chennai',
      title: 'Multi-Speciality Healthcare Clinic',
      summary: 'Combined Google Maps Local 3-Pack dominance with high-intent medical search ads and automated WhatsApp patient booking & reminders.',
      service: 'SEO',
      specs: [
        { label: 'Search Stack', val: 'GBP Optimization + Search PPC' },
        { label: 'Booking System', val: 'WhatsApp Specialty & Doctor Selector' },
        { label: 'Retention Flow', val: '24h & 2h Automated Visit Reminders' },
        { label: 'Tracking', val: 'Call + WhatsApp Conversion Attribution' }
      ],
      metrics: ['+180% Patient Inquiries', '#1 Local Rank (40+ Keywords)', '92% Show-Up Rate']
    },
    'svc-d2c': {
      industry: 'D2C E-commerce • Pan-India Retail',
      title: 'D2C Sustainable Lifestyle Brand',
      summary: 'Scaled online sales using Meta Catalogue Ads, Google Performance Max, and an automated WhatsApp abandoned cart recovery sequence.',
      service: 'Meta Ads',
      specs: [
        { label: 'Ad Stack', val: 'Meta Dynamic Catalogues + Google PMax' },
        { label: 'Recovery Bot', val: '15-Min Timed Cart Incentive on WhatsApp' },
        { label: 'Checkout UX', val: '1-Tap Pre-Filled Checkout Link' },
        { label: 'Retention', val: 'Automated Reorder Drip Campaign' }
      ],
      metrics: ['3.8x Blended ROAS', '28.4% Cart Recovery', '40% Repeat Purchases']
    },
    'svc-b2b': {
      industry: 'B2B & Industrial • Industrial Corridor',
      title: 'Precision Engineering Tech Enterprise',
      summary: 'Revamped corporate web architecture with technical specification landing pages and automated lead routing directly into HubSpot CRM.',
      service: 'Business Automation',
      specs: [
        { label: 'Web Architecture', val: 'High-Speed Spec Landing Pages' },
        { label: 'Search Strategy', val: 'Industrial Technical SEO + Schema' },
        { label: 'CRM Sync', val: 'Real-Time Webhook to HubSpot Deals' },
        { label: 'Reporting', val: 'Live Pipeline Velocity Dashboard' }
      ],
      metrics: ['+240% Inbound Leads', '0% Manual Entry', 'High-Value RFP Pipeline']
    }
  };

  function openLightbox(caseId) {
    const data = caseCatalog[caseId];
    if (!data) return;
    if (industryEl) industryEl.textContent = data.industry;
    if (titleEl) titleEl.textContent = data.title;
    if (summaryEl) summaryEl.textContent = data.summary;
    if (specsEl) {
      specsEl.innerHTML = data.specs.map(s => `
        <div class="lightbox-spec-item">
          <div class="lightbox-spec-label">${s.label}</div>
          <div class="lightbox-spec-val">${s.val}</div>
        </div>
      `).join('');
    }
    if (metricsEl) {
      metricsEl.innerHTML = data.metrics.map(m => `<span class="lightbox-metric-pill">${m}</span>`).join('');
    }
    if (ctaBtn) {
      ctaBtn.setAttribute('data-service', data.service);
    }
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  document.querySelectorAll('[data-open-lightbox]').forEach(btn => {
    btn.addEventListener('click', () => {
      openLightbox(btn.getAttribute('data-open-lightbox'));
    });
  });

  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      if (dialog.open) dialog.close();
    });
  }

  // Fallback light-dismiss for browsers without native closedby="any"
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e) && dialog.open) dialog.close();
    });
  }
}

/* ==========================================================================
   21. FINAL CTA SECTION — 3D WIREFRAME SPHERE & SCROLL LIGHTING SHIFT
   ========================================================================== */
function initFinalCta3D() {
  const canvas = document.getElementById('cta3dCanvas');
  const ctaBox = document.querySelector('.cta-banner-box, .conversion-cta-card');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!ctaBox) return;

  // Scroll-triggered accent lighting shift when entering Final CTA
  const setAccent = (active) => {
    ctaBox.classList.toggle('cta-accent-active', active);
    if (window.__bkSpatialState?.mat) {
      window.__bkSpatialState.mat.color.setHex(active ? 0x38bdf8 : 0x3b82f6);
      window.__bkSpatialState.mat.opacity = active ? 0.56 : 0.36;
    }
  };

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      setAccent(Boolean(entries[0]?.isIntersecting));
    }, { threshold: 0.25 });
    obs.observe(ctaBox);
  }

  if (!canvas || typeof window.THREE === 'undefined' || prefersReduced) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (err) {
    return;
  }

  const THREE = window.THREE;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 40);
  camera.position.z = 5.5;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const resizeCta = () => {
    const w = ctaBox.clientWidth || 800;
    const h = ctaBox.clientHeight || 360;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  resizeCta();
  window.addEventListener('resize', resizeCta, { passive: true });

  const sphere = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.6, 2),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.18 })
  );
  scene.add(sphere);

  let ctaVisible = false;
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      ctaVisible = entries[0]?.isIntersecting ?? false;
    }, { threshold: 0.05 });
    obs.observe(ctaBox);
  }

  const clock = new THREE.Clock();
  let t = 0;
  function animateCta() {
    requestAnimationFrame(animateCta);
    if (!ctaVisible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!window.__bk3dPaused) {
      t += dt;
      sphere.rotation.y = t * 0.16;
      sphere.rotation.x = t * 0.09;
    }
    renderer.render(scene, camera);
  }
  animateCta();
}


