/* ==========================================================================
   FARAD MOHAMMED SARKHAJI - PORTFOLIO INTERACTIVITY
   Modern JS with Theme Switching, Modals, Filtering, Smooth Nav & Form Handling
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeroParticleArt();
  initThemeToggle();
  initNavigation();
  initTechStackFilter();
  initProjectFilter();
  initModals();
  initFeedbackSystem();
  initContactForm();
  initStarCatchGame();
  initScrollTop();
});

function initHeroParticleArt() {
  const canvas = document.getElementById('hero-particle-art');
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const context = canvas.getContext('2d');
  if (!context) return;

  const profileImage = document.querySelector('.about-photo-frame img');
  if (!(profileImage instanceof HTMLImageElement)) {
    console.error('The profile image for the dotted portrait could not be found.');
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const spacing = 5.2;
  let particles = [];
  let width = 0;
  let height = 0;
  let pointer = null;
  let animationFrame = 0;
  let pixelRatio = 1;
  let sourcePixels = null;
  let sourceWidth = 0;
  let sourceHeight = 0;

  function createParticles() {
    particles = [];
    if (!sourcePixels) return;

    const sourceSquare = Math.min(sourceWidth, sourceHeight);
    const sourceOffsetX = (sourceWidth - sourceSquare) / 2;
    const sourceOffsetY = (sourceHeight - sourceSquare) / 2;
    const portraitSize = Math.min(width * 0.94, height * 0.84);
    const portraitLeft = (width - portraitSize) / 2;
    const portraitTop = (height - portraitSize) / 2;
    let row = 0;

    for (let y = portraitTop + spacing / 2; y < portraitTop + portraitSize; y += spacing) {
      let column = 0;

      for (let x = portraitLeft + spacing / 2; x < portraitLeft + portraitSize; x += spacing) {
        const relativeX = (x - portraitLeft) / portraitSize;
        const relativeY = (y - portraitTop) / portraitSize;
        const fromCenterX = relativeX - 0.5;
        const fromCenterY = relativeY - 0.5;
        if (Math.hypot(fromCenterX, fromCenterY) > 0.465) {
          column += 1;
          continue;
        }

        const sourceX = Math.min(
          sourceWidth - 1,
          Math.floor(sourceOffsetX + relativeX * sourceSquare)
        );
        const sourceY = Math.min(
          sourceHeight - 1,
          Math.floor(sourceOffsetY + relativeY * sourceSquare)
        );
        const pixelIndex = (sourceY * sourceWidth + sourceX) * 4;
        const red = sourcePixels[pixelIndex];
        const green = sourcePixels[pixelIndex + 1];
        const blue = sourcePixels[pixelIndex + 2];
        const brightness = (red * 0.299 + green * 0.587 + blue * 0.114) / 255;
        const offsetX = Math.sin(row * 12.9898 + column * 78.233) * 0.4;
        const offsetY = Math.cos(row * 4.1414 + column * 53.117) * 0.4;
        const homeX = x + offsetX;
        const homeY = y + offsetY;

        particles.push({
          homeX,
          homeY,
          x: homeX,
          y: homeY,
          vx: 0,
          vy: 0,
          radius: 0.65 + brightness * 0.9,
          color: brightness > 0.68 ? '#ccd6f6' : brightness > 0.34 ? '#64ffda' : '#368f83',
          alpha: 0.34 + brightness * 0.58
        });
        column += 1;
      }

      row += 1;
    }
  }

  function drawParticles() {
    context.clearRect(0, 0, width, height);

    particles.forEach((particle) => {
      let forceX = 0;
      let forceY = 0;
      let drawX = particle.x;
      let drawY = particle.y;

      if (pointer) {
        const dx = particle.homeX - pointer.x;
        const dy = particle.homeY - pointer.y;
        const distance = Math.hypot(dx, dy);
        const radius = 72;

        if (distance > 0 && distance < radius) {
          const force = (1 - distance / radius) * (reducedMotion ? 20 : 1.1);
          forceX = (dx / distance) * force;
          forceY = (dy / distance) * force;
        }
      }

      if (reducedMotion) {
        drawX = particle.homeX + forceX;
        drawY = particle.homeY + forceY;
      } else {
        particle.vx = (particle.vx + forceX + (particle.homeX - particle.x) * 0.075) * 0.82;
        particle.vy = (particle.vy + forceY + (particle.homeY - particle.y) * 0.075) * 0.82;
        particle.x += particle.vx;
        particle.y += particle.vy;
        drawX = particle.x;
        drawY = particle.y;
      }

      context.globalAlpha = particle.alpha;
      context.fillStyle = particle.color;
      context.beginPath();
      context.arc(drawX, drawY, particle.radius, 0, Math.PI * 2);
      context.fill();
    });

    context.globalAlpha = 1;
  }

  function prepareImagePixels() {
    if (!profileImage.naturalWidth || !profileImage.naturalHeight) {
      console.error('The profile image could not be loaded for the dotted portrait.');
      return;
    }

    const sourceCanvas = document.createElement('canvas');
    sourceWidth = profileImage.naturalWidth;
    sourceHeight = profileImage.naturalHeight;
    sourceCanvas.width = sourceWidth;
    sourceCanvas.height = sourceHeight;

    const sourceContext = sourceCanvas.getContext('2d', { willReadFrequently: true });
    if (!sourceContext) {
      console.error('A canvas context could not be created for the dotted portrait.');
      return;
    }

    sourceContext.drawImage(profileImage, 0, 0);
    sourcePixels = sourceContext.getImageData(0, 0, sourceWidth, sourceHeight).data;
    createParticles();
    drawParticles();
  }

  function animate() {
    animationFrame = 0;
    drawParticles();

    const stillMoving = particles.some((particle) =>
      Math.abs(particle.vx) + Math.abs(particle.vy) > 0.08
      || Math.abs(particle.homeX - particle.x) + Math.abs(particle.homeY - particle.y) > 0.5
    );

    if (pointer || stillMoving) {
      animationFrame = window.requestAnimationFrame(animate);
    } else {
      particles.forEach((particle) => {
        particle.x = particle.homeX;
        particle.y = particle.homeY;
        particle.vx = 0;
        particle.vy = 0;
      });
      drawParticles();
    }
  }

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    width = bounds.width;
    height = bounds.height;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    createParticles();
    drawParticles();
  }

  canvas.addEventListener('pointermove', (event) => {
    const bounds = canvas.getBoundingClientRect();
    pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    if (reducedMotion) {
      drawParticles();
    } else if (!animationFrame) {
      animationFrame = window.requestAnimationFrame(animate);
    }
  });

  canvas.addEventListener('pointerleave', () => {
    pointer = null;
    if (reducedMotion) {
      drawParticles();
    } else if (!animationFrame) {
      animationFrame = window.requestAnimationFrame(animate);
    }
  });

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  if (profileImage.complete) {
    prepareImagePixels();
  } else {
    profileImage.addEventListener('load', prepareImagePixels, { once: true });
    profileImage.addEventListener('error', () => {
      console.error('The profile image failed to load for the dotted portrait.');
    }, { once: true });
  }
}

const SUPABASE_URL = 'https://hkqtnqbexslbqklmcaxx.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_O1U0ax-Aj9dN0K8OcQuMdQ_t14TDu7L';
const SUPABASE_HEADERS = { apikey: SUPABASE_ANON_KEY };

/* ==========================================================================
   THEME TOGGLE SYSTEM (Standard Compliant)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');

  // Determine initial theme
  const savedTheme = localStorage.getItem('portfolio-theme');
  const initialTheme = savedTheme || 'dark';

  applyTheme(initialTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      applyTheme(newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
      showToast(`Switched to ${newTheme} mode`);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (metaColorScheme) {
      metaColorScheme.content = theme;
    }
    if (themeIcon) {
      if (theme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
      } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
      }
    }
  }
}

/* ==========================================================================
   NAVIGATION & SCROLL SPY
   ========================================================================== */
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section, footer');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navContainer = document.getElementById('nav-links');
  const header = document.getElementById('site-header');

  // Sticky header depth on scroll
  window.addEventListener('scroll', () => {
    if (header) {
      if (window.pageYOffset > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }, { passive: true });

  // Mobile menu toggle
  if (mobileBtn && navContainer) {
    mobileBtn.addEventListener('click', () => {
      navContainer.classList.toggle('mobile-open');
      const icon = mobileBtn.querySelector('i');
      if (icon) {
        if (navContainer.classList.contains('mobile-open')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-xmark');
        } else {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    });

    // Close mobile nav on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navContainer.classList.remove('mobile-open');
        const icon = mobileBtn.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });

    // Close mobile nav on click outside
    document.addEventListener('click', (e) => {
      if (!navContainer.contains(e.target) && !mobileBtn.contains(e.target) && navContainer.classList.contains('mobile-open')) {
        navContainer.classList.remove('mobile-open');
        const icon = mobileBtn.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    });
  }

  // Scroll spy
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 140;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   SCROLL TO TOP BUTTON
   ========================================================================== */
function initScrollTop() {
  const scrollBtn = document.getElementById('scroll-to-top');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 380) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   TECH STACK FILTERING
   ========================================================================== */
function initTechStackFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const techCards = document.querySelectorAll('.tech-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetCategory = btn.getAttribute('data-category');

      techCards.forEach(card => {
        const cardCategories = card.getAttribute('data-category') || '';
        if (targetCategory === 'all' || cardCategories.includes(targetCategory)) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   PROJECTS FILTERING & PAGINATION
   ========================================================================== */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const pageBtns = document.querySelectorAll('.page-btn');
  const pageSize = 3;
  let activeFilter = 'all';
  let currentPage = 1;

  function updateProjects() {
    const filteredCards = Array.from(projectCards).filter(card => {
      return activeFilter === 'all' || card.getAttribute('data-category') === activeFilter;
    });
    const pageCount = Math.max(1, Math.ceil(filteredCards.length / pageSize));
    currentPage = Math.min(currentPage, pageCount);

    projectCards.forEach(card => {
      const cardIndex = filteredCards.indexOf(card);
      const isVisible = cardIndex >= (currentPage - 1) * pageSize && cardIndex < currentPage * pageSize;
      card.style.display = isVisible ? 'flex' : 'none';
      if (isVisible) {
        card.style.animation = 'fadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
      }
    });

    pageBtns.forEach(btn => {
      const pageIndex = Number(btn.getAttribute('data-page-index'));
      if (pageIndex) {
        btn.hidden = pageIndex > pageCount;
        btn.classList.toggle('active', pageIndex === currentPage);
      } else if (btn.dataset.pageDirection === 'prev') {
        btn.disabled = currentPage === 1;
      } else if (btn.dataset.pageDirection === 'next') {
        btn.disabled = currentPage === pageCount;
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-project-filter') || 'all';
      currentPage = 1;
      updateProjects();
    });
  });

  pageBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.pageDirection === 'prev') {
        currentPage -= 1;
      } else if (btn.dataset.pageDirection === 'next') {
        currentPage += 1;
      } else {
        currentPage = Number(btn.dataset.pageIndex);
      }
      updateProjects();
    });
  });

  updateProjects();
}

/* ==========================================================================
   MODALS SYSTEM (Resume, Project Details, Feedback)
   ========================================================================== */
const projectData = {
  p1: {
    title: "Healthcare Treatment Allocation & Fracture Outcomes Analysis",
    subtitle: "MSc Dissertation in collaboration with University Hospitals of Morecambe Bay NHS Trust",
    category: "Data Science & Healthcare Analytics",
    image: "project-healthcare.jpg",
    tags: ["Python", "Healthcare Data", "Propensity Scores", "IPTW", "Statistical Diagnostics"],
    overview: "Analysed 40,951 anonymised DEXA bone density scan records to assess whether bisphosphonate prescription led to a statistically significant decrease in 3-year fracture incidence.",
    keyPoints: [
      "Built rigorous preprocessing pipeline handling 36 clinical baseline covariates including BMD T-scores, previous fractures, and medication histories.",
      "Implemented Propensity Score Matching (PSM) and Inverse Probability of Treatment Weighting (IPTW), achieving standardized mean differences below 0.10 across all confounders.",
      "Conducted extensive model calibration and validation with Brier scores and ROC-AUC curves.",
      "Delivered comprehensive epidemiological report and reproducible Jupyter notebooks."
    ],
    github: "https://github.com/faradsarkhaji"
  },
  p2: {
    title: "AyurEssence E-commerce Website",
    subtitle: "Modern headless e-commerce for natural herbal cosmetics",
    category: "Full-Stack Web Development",
    image: "project-ayur-essence.jpg",
    tags: ["Next.js", "React", "TailwindCSS", "Headless CMS", "Vercel"],
    overview: "A high-performance modern web application built for an Ayurvedic beauty brand with automated inventory sync, dynamic catalogue filtering, and headless CMS content editing.",
    keyPoints: [
      "Custom UI components engineered in Next.js 14 and Tailwind CSS with sub-second page transitions.",
      "Integrated Stripe checkout and secure customer accounts.",
      "Headless CMS integration allowing marketing editors to update banners and ingredients without redeploying code.",
      "Lighthouse performance score of 98 on desktop and 94 on mobile devices."
    ],
    github: "https://github.com/faradsarkhaji"
  },
  p3: {
    title: "Drug–Drug Interaction Classification with Biomedical Language Models",
    subtitle: "Biomedical NLP Research Pipeline based on SemEval-2013 Task 9.2",
    category: "Biomedical NLP & Deep Learning",
    image: "project-biomedical-nlp.jpg",
    tags: ["Python", "Biomedical NLP", "Transformers", "BioBERT", "PubMedBERT", "PyTorch"],
    overview: "Developed a natural language processing architecture to extract and classify pharmacological drug-drug interaction descriptions from scientific literature.",
    keyPoints: [
      "Engineered automated XML biomedical text parser with entity masking for target drug pairs.",
      "Fine-tuned domain-adapted transformer models including BioBERT, SciBERT, and PubMedBERT.",
      "Surpassed classical baseline models (Random Forest, SVM) with an optimal Macro F1-score of 0.7130.",
      "Created containerized inference endpoint for real-ti
