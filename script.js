/* ==========================================================================
   FARAD MOHAMMED SARKHAJI - PORTFOLIO INTERACTIVITY
   Modern JS with Theme Switching, Modals, Filtering, Smooth Nav & Form Handling
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavigation();
  initTechStackFilter();
  initProjectFilter();
  initModals();
  initFeedbackSystem();
  initContactForm();
  initStarCatchGame();
  initScrollTop();
  initWhatIDoHover();
});

function initWhatIDoHover() {
  const character = document.querySelector('.what-i-do-character');
  if (!(character instanceof HTMLElement)) return;

  const image = character.querySelector('img');
  const dialogue = character.querySelector('.what-i-do-dialogue');
  if (!(image instanceof HTMLImageElement) || !(dialogue instanceof HTMLElement)) return;

  const serviceCards = Array.from(document.querySelectorAll('.service-card[data-character-src]'))
    .filter((card) => card instanceof HTMLElement);
  const defaultCard = serviceCards[0];
  if (!(defaultCard instanceof HTMLElement)) return;
  let selectedCard = defaultCard;

  const showCharacter = (card) => {
    image.src = card.dataset.characterSrc;
    dialogue.textContent = card.dataset.characterDialogue;
    serviceCards.forEach((serviceCard) => {
      serviceCard.classList.toggle('is-active', serviceCard === card);
    });
    character.classList.add('is-visible');
  };

  serviceCards.forEach((card) => {
    const hideIfInactive = () => {
      if (card.matches(':hover') || card.matches(':focus-within')) {
        return;
      }
      showCharacter(selectedCard);
    };

    card.addEventListener('mouseenter', () => showCharacter(card));
    card.addEventListener('mouseleave', hideIfInactive);
    card.addEventListener('focusin', () => showCharacter(card));
    card.addEventListener('focusout', hideIfInactive);
    card.addEventListener('click', () => {
      selectedCard = card;
      showCharacter(card);
    });
  });

  showCharacter(defaultCard);
}

// Compact grayscale samples from profile.jpg keep the dot portrait independent of browser image-canvas security.
const PROFILE_DOT_MAP = [
  'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAIDAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB',
  'AAAAAAAJGSgyO0Q4EgoCAAAAAAIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAACRgiMJqxubzO+elcPEiBTi4I',
  'AAABAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAJISxEVTwxqLato6S+v21Sa66boIRQDwAAAQEAAAAAAAAAAAAAAAAA',
  'AAAAAAAAAAAAAAAAAQAGK2V/ND1PVFOblomDfnRyenp6doWYj4aViDUAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAJIKAWnk+',
  'TFFuf3J0cH6JeXJvcnx8fYuPt7+7uYUhAAABAAAAAAAAAAAAAAAAAAAAAAAAAAEAATFvm3c6b1BLYmpqa3t+c3ZwZmd0d3p+cY3J',
  't6ijr6RTAQABAAAAAAAAAAAAAAAAAAAAAAABAAwPRGmPeEeIX01rdG94dXNsamdiY2Vqd4J5aJZjRoBzTUNQDQABAAAAAAAAAAAA',
  'AAAAAAAAAQAsRgo8aYyIdHhhVWx3dnx7bGRhZWRhZXJybGxkblMbOzUABm93GQABAAAAAAAAAAAAAAAAAAEAM3dJCDVmgYBtaGJG',
  'QmlpVVVbYWdqaWtrYWJrdnJdW08vEw8UNE1HCgABAAAAAAAAAAAAAAABABd5ckcLMGd8cWNfYERTV21vaGtudnRgY2NmZnF5cltJ',
  'TFARDxIRHUIUBgAAAAAAAAAAAAAAAQAPLGdxRQkuaX18YWJlU2daXXF6eX+BZFpaW2FVa3d2Yk9KYz4dHR0+Ngg0HgABAAAAAAAA',
  'AAEACjArZnNECi1qd31raFxcY2lycWxucl5pbmZdVF1jZ3JvXk1bWTo2KV1AIlBhAQEAAAAAAAAAAQIyMihpbkQNKGh5eG5mX2hg',
  'ZnBybmtia3lpVUpHSF5lbWpSSEZpIwMwf2JZYlUAAAAAAAAAAAEAIkEtJ2JtRAYmaHh3bmZsZmR4amNncXNpVz45QUlXZmhjYldP',
  'TWgpADR6RyM6ah4GAAAAAAABAAtAOy4jYGxGCCNoe3ZqaGZVeZ1/cXJsZWltX01DQExLTVZeWE9PXi4AMnpDGS10MREDAAAAAAEA',
  'LEM3LCRkbEcIIWh1cGplX2Cdp4tvZWdsX0dKSj9ASUlBRUVTVlVMNgA5mXFdYWUHEhYAAQABAA1AOjMrJF9qRgggaGVobmhWg66o',
  'nXtqZVNLQTtBSU9PRENGRVpcT0M+AEise2ZrZAUIFQEAAAEAKz84NywgYm1JCCBkWl9tWl6eqaeij397YlVQU1NKUWJlWVZNPEFA',
  'RUABR6t5Y2doDQAZEwAAAAlCOTs0KSNkbkcAFmJZX2loj6iopqKYi4R4Y09QTE9QVVVXRz4sKkFYWAU4j2ArOnhGEhFAAgEAKUs2',
  'Ni8rJGlpW1k4Vl5jf56qqamop6OTioR2ZVtPQjxBP0BKUkY3OVdLBTWIVQ8qj3gxEU4LAQBLTjg2NS8kaGOPu61sXGWcq6mpqamp',
  'q6KVjYF3cmphUDgwQ0NESEdney4COYZaFCWPgkETNAUACl9FNTY0LCJgZ4l/npVfaqmrrK+xr6usq6CSi4Z8cmlYSUFDUk1CQH+J',
  'IwA9lm40OYF4QA1dOAAmbEE2NC4lH1xohI6im259uLS2saynrK2qqJ2QjId7dG1US05lc0JBe346EUqniGpjb1o3CnNbAEZ3RDcy',
  'MCokYGiBnJqSgaO/ua6MeG5xhJ6nopiRjYZ8enFcVVxrPmuckIQ+RJRuPDN3c2AYd2QAUH5RNTI0Lydgan2feYKPuruynYp5a15L',
  'WISVlZaSj4yLiXx0Z2dJlKKLRg9AkGw3K3x6bB1hQwBYf1g3LzQvKF1pcpqTmJW8ta6ZeGRRLT1KZ32Dj4+TlZSQi4qLZmSqn4NK',
  'IVGrjnJne0dOE00xAFx+XT0qNjMrYXRjh6yejrm2r6iZg2dDR0RQc4eFjIBqWlVZZ4FogZihhWIpWryae3J7OTwWR0AAV4BjQio2',
  'NCleb11Xu6eAs7exrKWUgnZnWF50mJR+UT8uUGdlc4CKmaF0Lw1Vso1xaHJDKB1DWQNRfmZIMjAzLlxobCh+p3OxtLCtq6WWg3h0',
  'gZaqpntTQTZkYoKRiJifnYdwQVWUcD4qXnZTKFiEAlF8Xkg2Mzs2W2tuNQBRbKywr62sqqmmoaOrsruriG9wdHhvd4OGlZOjg08e',
  'TpdvLxlgp3sxVHYASnphRDw1QTxYZ20+AEllpLCurqyrqKinp6+jYTUtLiwqJysuLzc3OU9REgBMkXQzHlyuiys+bQBCd1NBPDhF',
  'P1drdEMASF+UsK6urKqmop6kpj4YHRwdHRkbKkBUTUg2MjwsAVWqiVdOZJWAGEyQADx4NjMtMkhCX2dtSABCXYitrKyqqKGclqyM',
  'HCYkIRwbHCMtYo9aNBcfPTAAXr6egHhodX0kUZcAKHVFLCQnQ0JfbHJGAD5cdqGpqqijn56ZpnkcJSIdGhkXHzBXYFo4JC0+LAJI',
  'nn5GKjJ+oTw4gAAWdE41LjJEQ1psckcAOmFhkaKrpZ6dpKKbYh8hHR8bGhcdLk8wO1dNVz8nAD6gh1Q4PW2lMDJwAAtuVzIuNT8/',
  'WWVyTwA3bGyEoqmff3yWmY5eGx4gHxwZFxcvMBEVSV5eOj18fbu8jX15WIkxIlMBAFFiMysqLzJYZWxPADFumXygpZRzZn+ChGgc',
  'Hx8dHhwdGyY3Ki1SXVoxT7Oov8KPfoNgejshOQIAK2Y1KSclKlZob1AAMGyuhZWinZeXgnl4YRcaGxsZFBcSEyw8QkRDPiNAm56l',
  'pXtiZ1VpWScaAQALXDknKh0lV2RvVAAudLKbi6ShpKaYi4lpEBMZGRYODQoIEBogIyYoGDqcoJCNWigqNIZ0HQMAAQBBQyQmExtW',
  'aW9WASmFsamMnKShoJ6Ph2sTFRoZGhIMCgsMDBAZHyEWOZykmYRfKyYyjWcAAQABABdDIhwJFVRgbl8ALq6rrZyBpKKfnJKNZhQW',
  'GRgZFA0LCAoOEBYdIBgxlKGbhF0qKDN4YwABAAABACwrFgoUVmJwXAxjwaeprX96l5uakJJ5FREWExURDQsLDw0PFRweGSqSo6eZ',
  'eFRVa2UhAAEAAAEACioYCAtTXGluYKi5q62rpHFshYWDk3cREBMSFw8ODg0PDg4SGh8cJ5Coqpp+XmlNHwIAAAAAAAAAFRMAGGV3',
  'fW+QxK2xqainnnRaWGJoUxQODhccEhITCw0MERofHhomjqmqiUYOPUQIAQAAAAAAAAECLmV+f3tzXpm6sLSopqagloR1ZWNsEwoV',
  'GxsbFhodDBIaHhwdFieOpq92IixlPwABAAAAAAAAAQAfhIF2cmpRdbe3sqikpJ+VkJCOlIkWCAwPFhsWLjkuGx4dHR4WKoWjqH5G',
  'YmoKAQEAAAAAAAAAAQAldm9wZVJPoLyupaKknpaRjouOhRoVX00fDgYsP0YkGx4eHRUqhKSmhkhhEwABAAAAAAAAAAAAAgAvdW1i',
  'VUderrCin6KfmJGOiomIGHC4oo91UT4ySycdHh0cFCyHpKKVKA0AAQAAAAAAAAAAAAAAAgA2eGVYUkRhoqOYop6SioaEh4cbhLWV',
  'nqOakHE8GBEVHBwVLYmjpaEiAAIAAAAAAAAAAAAAAAAAAgAoZ2BXTkNOgp+lnoh/fX+Cgh0kd52nn5mgsK2LXS8TFRgtga2SIwAC',
  'AAAAAAAAAAAAAAAAAAAAAgAZVV5WT0M1WHyUkZSVioaGJgoMLWyaqqynqa2rnXMuCSmTfRIAAgAAAAAAAAAAAAAAAAAAAAAAAQAH',
  'OFdTTkUpIjJHX3BkXVolGSESDSVTi6+vpp+bop9rPUoCAAIAAAAAAAAAAAAAAAAAAAAAAAAAAQAAGD5RUUYsIhkUExALGiQZHh4g',
  'GhEXRpC0qqCkq4EdAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAhw3RkQyKSkmJCIoJBkhICEjIRsPGF2lqXkvAAACAAAAAAAA',
  'AAAAAAAAAAAAAAAAAAAAAAAAAAEAAAETKzQsLS44ODAlGiAlIyEeHyEYBCspAAABAQAAAAAAAAAAAAAAAA=='
].join('');
const PROFILE_DOT_MAP_SIZE = 56;

function initHeroParticleArt() {
  const canvas = document.getElementById('hero-particle-art');
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const context = canvas.getContext('2d');
  if (!context) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const spacing = 5.2;
  let particles = [];
  let width = 0;
  let height = 0;
  let pointer = null;
  let animationFrame = 0;
  let pixelRatio = 1;
  const sourcePixels = Uint8Array.from(atob(PROFILE_DOT_MAP), (character) => character.charCodeAt(0));
  const sourceWidth = PROFILE_DOT_MAP_SIZE;
  const sourceHeight = PROFILE_DOT_MAP_SIZE;

  function createParticles() {
    particles = [];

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
        const pixelIndex = sourceY * sourceWidth + sourceX;
        const brightness = sourcePixels[pixelIndex] / 255;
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
          color: brightness > 0.68
            ? '--text-heading'
            : brightness > 0.34 ? '--accent-blue' : '--text-muted',
          alpha: 0.62 + brightness * 0.3
        });
        column += 1;
      }

      row += 1;
    }
  }

  function drawParticles() {
    context.clearRect(0, 0, width, height);
    const styles = window.getComputedStyle(document.documentElement);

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
      context.fillStyle = styles.getPropertyValue(particle.color).trim();
      context.beginPath();
      context.arc(drawX, drawY, particle.radius, 0, Math.PI * 2);
      context.fill();
    });

    context.globalAlpha = 1;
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

  const themeObserver = new MutationObserver(drawParticles);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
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
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('portfolio-theme');
  } catch (error) {
    console.warn('Theme preference storage is unavailable; using the default theme.', error);
  }
  const initialTheme = savedTheme || 'dark';

  applyTheme(initialTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      applyTheme(newTheme);
      try {
        localStorage.setItem('portfolio-theme', newTheme);
      } catch (error) {
        console.warn('Could not save the theme preference; switching remains available for this session.', error);
      }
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
      "Created containerized inference endpoint for real-time drug interaction verification."
    ],
    github: "https://github.com/faradsarkhaji"
  },
  p4: {
    title: "Heart Disease Risk Prediction & Tableau Dashboard",
    subtitle: "Clinical predictive modelling and interactive BI dashboard",
    category: "Analytics & Business Intelligence",
    image: "project-heart-risk.jpg",
    tags: ["Python", "Pandas", "Scikit-learn", "Tableau", "EDA"],
    overview: "Conducted clinical data mining on patient physiological data, evaluating 14 risk predictors to forecast cardiovascular anomalies.",
    keyPoints: [
      "Trained Logistic Regression, Decision Tree, and K-Nearest Neighbors classifiers with 87% test accuracy.",
      "Designed an interactive Tableau dashboard providing healthcare practitioners with real-time patient risk stratifications.",
      "Identified chest pain type, maximum heart rate, and ST depression as the strongest risk correlates."
    ],
    github: "https://github.com/faradsarkhaji"
  },
  p5: {
    title: "AI Coursework Analyzer & Academic Planner",
    subtitle: "LLM-assisted curriculum analysis tool for university students",
    category: "Web Development & Practical AI",
    image: "project-coursework-analyzer.jpg",
    tags: ["Next.js", "TypeScript", "FastAPI", "Document Analysis", "Vercel"],
    overview: "A student productivity platform that ingests complex academic syllabi and coursework assignment briefs, extracting deliverables and timeline milestones automatically.",
    keyPoints: [
      "Implemented document parsing pipeline extracting grading weightings, required citations, and deadlines.",
      "Generates interactive Gantt charts and checklist milestones for semester coursework planning.",
      "Built with Next.js frontend and FastAPI microservice backend."
    ],
    github: "https://github.com/faradsarkhaji"
  },
  p6: {
    title: "Teknorix Corporate Digital Platform",
    subtitle: "Enterprise web experience with Strapi CMS and Ant Design",
    category: "Web Development",
    image: "project-teknorix.jpg",
    tags: ["Next.js", "Strapi CMS", "Ant Design", "TailwindCSS"],
    overview: "Contributed to a major website redesign during a 3-month software internship, migrating legacy pages into modern component-driven layouts.",
    keyPoints: [
      "Engineered responsive components with reusable design patterns.",
      "Streamlined content workflow enabling non-technical stakeholders to update case studies directly.",
      "Participated in automated testing and Azure DevOps pull request code reviews."
    ],
    github: "https://github.com/faradsarkhaji"
  }
};

function initModals() {
  // Resume Modal
  const resumeModal = document.getElementById('resume-modal');
  const closeResumeBtn = document.getElementById('close-resume-modal');

  if (closeResumeBtn && resumeModal) {
    closeResumeBtn.addEventListener('click', () => closeModal(resumeModal));
  }

  // Project Modal
  const projectModal = document.getElementById('project-modal');
  const closeProjectBtn = document.getElementById('close-project-modal');
  if (closeProjectBtn && projectModal) {
    closeProjectBtn.addEventListener('click', () => closeModal(projectModal));
  }

  // Feedback Modal
  const feedbackBtn = document.getElementById('btn-open-feedback');
  const feedbackModal = document.getElementById('feedback-modal');
  const closeFeedbackBtn = document.getElementById('close-feedback-modal');

  if (feedbackBtn && feedbackModal) {
    feedbackBtn.addEventListener('click', () => openModal(feedbackModal));
  }
  if (closeFeedbackBtn && feedbackModal) {
    closeFeedbackBtn.addEventListener('click', () => closeModal(feedbackModal));
  }

  // Close modals when clicking overlay
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(modal => closeModal(modal));
    }
  });
}

function openModal(modal) {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

window.printResume = function() {
  document.body.classList.add('printing-resume');
  window.print();
  document.body.classList.remove('printing-resume');
};

// Global modal trigger for project cards
window.openProjectModal = function(id) {
  const modal = document.getElementById('project-modal');
  const content = document.getElementById('project-modal-content');
  const data = projectData[id];

  if (!modal || !content || !data) return;

  content.innerHTML = `
    <div style="margin-bottom: 24px;">
      <span class="project-category-badge" style="margin-bottom: 12px; display: inline-block;">${data.category}</span>
      <h2 style="font-size: 1.85rem; font-weight: 800; margin-bottom: 8px; letter-spacing: -0.02em; color: var(--text-heading);">${data.title}</h2>
      <p style="color: var(--accent-blue); font-weight: 600; font-size: 1.05rem;">${data.subtitle}</p>
    </div>

    <div style="width: 100%; height: 280px; border-radius: var(--radius-lg); overflow: hidden; margin-bottom: 24px; box-shadow: var(--shadow-sm); border: 1px solid var(--border-card);">
      <img src="${data.image}" alt="${data.title}" style="width: 100%; height: 100%; object-fit: cover;">
    </div>

    <div style="margin-bottom: 22px;">
      <h4 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 8px; color: var(--text-heading);">Overview</h4>
      <p style="color: var(--text-main); line-height: 1.75; font-size: 0.98rem;">${data.overview}</p>
    </div>

    <div style="margin-bottom: 24px;">
      <h4 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 10px; color: var(--text-heading);">Key Deliverables & Metrics</h4>
      <ul style="padding-left: 20px; color: var(--text-main); line-height: 1.75; font-size: 0.96rem;">
        ${data.keyPoints.map(point => `<li style="margin-bottom: 8px;">${point}</li>`).join('')}
      </ul>
    </div>

    <div style="margin-bottom: 28px;">
      <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 12px; color: var(--text-heading);">Technologies Used</h4>
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        ${data.tags.map(tag => `<span class="tag-pill">${tag}</span>`).join('')}
      </div>
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: 14px; border-top: 1px solid var(--border-subtle); padding-top: 22px;">
      <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn-pill-primary">
        <i class="fa-brands fa-github"></i> View on GitHub
      </a>
      <button class="btn-pill-secondary" style="color: var(--text-heading); border-color: var(--border-subtle);" onclick="closeModal(document.getElementById('project-modal'))">
        Close Details
      </button>
    </div>
  `;

  openModal(modal);
};

/* ==========================================================================
   FEEDBACK / TESTIMONIAL SYSTEM
   ========================================================================== */
function initFeedbackSystem() {
  const form = document.getElementById('feedback-form');
  const container = document.getElementById('comments-container');
  const modal = document.getElementById('feedback-modal');
  const supabaseConfigured = SUPABASE_URL.startsWith('https://')
    && SUPABASE_ANON_KEY.length > 0;

  async function loadFeedback() {
    if (!supabaseConfigured || !container) return;

    try {
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/portfolio_feedback?select=name,role,comment,created_at&order=created_at.desc`,
        { headers: SUPABASE_HEADERS }
      );

      if (!response.ok) {
        throw new Error(`Could not load feedback (HTTP ${response.status})`);
      }

      const feedback = await response.json();
      if (!Array.isArray(feedback)) {
        throw new Error('Supabase returned an invalid feedback response');
      }

      feedback.forEach(item => addCommentCard(item, false));
    } catch (error) {
      console.error('Feedback loading failed:', error);
      showToast('Feedback could not be loaded. Please try again later.');
    }
  }

  loadFeedback();

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('fb-name').value.trim();
      const role = document.getElementById('fb-role').value.trim();
      const comment = document.getElementById('fb-comment').value.trim();

      if (!name || !role || !comment) return;

      const submitButton = form.querySelector('button[type="submit"]');
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Posting...';
      }

      try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/portfolio_feedback`, {
          method: 'POST',
          headers: {
            ...SUPABASE_HEADERS,
            'Content-Type': 'application/json',
            Prefer: 'return=representation'
          },
          body: JSON.stringify({ name, role, comment })
        });

        if (!response.ok) {
          throw new Error(`Could not post feedback (HTTP ${response.status})`);
        }

        const createdFeedback = await response.json();
        if (!Array.isArray(createdFeedback) || createdFeedback.length !== 1) {
          throw new Error('Supabase returned an invalid created feedback response');
        }

        addCommentCard(createdFeedback[0], true);
        form.reset();
        closeModal(modal);
        showToast('Thank you! Your feedback has been posted.');
      } catch (error) {
        console.error('Feedback submission failed:', error);
        showToast('Your feedback could not be posted. Please try again.');
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = 'Post Feedback';
        }
      }
    });
  }

  function addCommentCard(item, animate) {
    const card = document.createElement('div');
    card.className = 'comment-card';
    if (animate) card.style.animation = 'fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)';

    const initial = item.name.charAt(0).toUpperCase();

    const quote = document.createElement('p');
    quote.className = 'comment-quote-text';
    quote.textContent = `"${item.comment}"`;

    const authorInfo = document.createElement('div');
    authorInfo.className = 'comment-author-info';

    const avatar = document.createElement('div');
    avatar.className = 'author-avatar';
    avatar.textContent = initial;

    const authorDetails = document.createElement('div');
    authorDetails.className = 'author-details';

    const authorName = document.createElement('h4');
    authorName.textContent = item.name;

    const authorRole = document.createElement('p');
    authorRole.textContent = item.role;

    authorDetails.append(authorName, authorRole);
    authorInfo.append(avatar, authorDetails);
    card.append(quote, authorInfo);

    if (container) {
      container.prepend(card);
    }
  }
}

// Read more toggle for quotes
window.toggleReadMore = function(btn, quoteId) {
  const quote = document.getElementById(quoteId);
  if (!quote) return;

  if (btn.textContent === 'Read more') {
    quote.style.webkitLineClamp = 'unset';
    quote.style.overflow = 'visible';
    btn.textContent = 'Read less';
  } else {
    quote.style.removeProperty('-webkit-line-clamp');
    quote.style.removeProperty('overflow');
    btn.textContent = 'Read more';
  }
};

/* ==========================================================================
   CONTACT FORM HANDLER
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');

  if (form) {
    const submitButton = document.getElementById('btn-submit-contact');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all required fields.');
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
      }

      try {
        const response = await fetch('https://formsubmit.co/ajax/fahadsirkazi109@gmail.com', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form)
        });
        const responseText = await response.text();
        let result;

        try {
          result = JSON.parse(responseText);
        } catch {
          throw new Error(`Form service returned an unexpected response (HTTP ${response.status})`);
        }

        const submissionSucceeded = result.success === true || result.success === 'true';
        if (!response.ok || !submissionSucceeded) {
          throw new Error(result.message || `Form service returned HTTP ${response.status}`);
        }

        form.reset();
        showToast('Message sent successfully. Thank you for getting in touch!');
      } catch (error) {
        console.error('Contact form submission failed:', error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown form submission error';
        const activationRequired = errorMessage.toLowerCase().includes('activate')
          || errorMessage.toLowerCase().includes('confirm');
        showToast(activationRequired
          ? 'Please activate the contact form through the confirmation email sent by FormSubmit.'
          : 'Your message could not be sent. Please try again or email fahadsirkazi109@gmail.com.');
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = 'Send Message';
        }
      }
    });
  }
}

/* ==========================================================================
   VISITOR STAR-CATCHING GAME
   ========================================================================== */
function initStarCatchGame() {
  const arena = document.getElementById('game-arena');
  const target = document.getElementById('game-target');
  const startButton = document.getElementById('game-start');
  const scoreDisplay = document.getElementById('game-score');
  const timeDisplay = document.getElementById('game-time');
  const highScoreDisplay = document.getElementById('game-high-score');
  const status = document.getElementById('game-status');

  if (!arena || !target || !startButton || !scoreDisplay || !timeDisplay || !highScoreDisplay || !status) return;

  const supabaseUrl = SUPABASE_URL;
  const supabaseAnonKey = SUPABASE_ANON_KEY;
  const supabaseConfigured = supabaseUrl.startsWith('https://')
    && !supabaseUrl.includes('YOUR_')
    && supabaseAnonKey.length > 0
    && !supabaseAnonKey.includes('YOUR_');
  const supabaseHeaders = SUPABASE_HEADERS;
  let score = 0;
  let highScore = null;
  let timeRemaining = 20;
  let previousHighScore = null;
  let isPlaying = false;
  let timerId;

  highScoreDisplay.textContent = supabaseConfigured ? '...' : '—';

  async function loadHighScore() {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/star_game_scores?id=eq.1&select=score`,
      { headers: supabaseHeaders }
    );

    if (!response.ok) {
      throw new Error(`Could not load shared high score (HTTP ${response.status})`);
    }

    const rows = await response.json();
    if (!Array.isArray(rows) || rows.length !== 1) {
      throw new Error('Supabase returned an invalid shared high score');
    }

    const loadedScore = Number(rows[0].score);
    if (!Number.isSafeInteger(loadedScore) || loadedScore < 0) {
      throw new Error('Supabase returned an invalid shared high score');
    }

    return loadedScore;
  }

  async function submitScore(finalScore) {
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/submit_star_game_score`, {
      method: 'POST',
      headers: { ...supabaseHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ submitted_score: finalScore })
    });

    if (!response.ok) {
      throw new Error(`Could not save shared high score (HTTP ${response.status})`);
    }

    const savedScore = Number(await response.json());
    if (!Number.isSafeInteger(savedScore) || savedScore < 0) {
      throw new Error('Supabase returned an invalid shared high score');
    }

    return savedScore;
  }

  const highScoreLoad = supabaseConfigured
    ? loadHighScore()
        .then((loadedScore) => {
          highScore = loadedScore;
          highScoreDisplay.textContent = String(highScore);
        })
        .catch((error) => {
          console.error('Shared game high score could not be loaded:', error);
          highScoreDisplay.textContent = '—';
          status.textContent = 'The shared high score could not be loaded. You can still play.';
        })
    : Promise.resolve();

  if (!supabaseConfigured) {
    status.textContent = 'The shared high score is not configured. You can still play.';
  }

  function moveTarget() {
    const maxX = Math.max(0, arena.clientWidth - target.offsetWidth);
    const maxY = Math.max(0, arena.clientHeight - target.offsetHeight);
    target.style.left = `${Math.round(Math.random() * maxX)}px`;
    target.style.top = `${Math.round(Math.random() * maxY)}px`;
  }

  async function finishGame() {
    isPlaying = false;
    clearInterval(timerId);
    target.hidden = true;
    startButton.disabled = false;
    startButton.textContent = 'Play Again';
    startButton.focus();
    const resultMessage = `Time's up! You caught ${score} ${score === 1 ? 'star' : 'stars'}.`;
    status.textContent = resultMessage;

    if (!supabaseConfigured) return;

    status.textContent = `${resultMessage} Updating the overall best...`;
    try {
      await highScoreLoad;
      const previousOverallBest = previousHighScore === null ? highScore : previousHighScore;
      const savedScore = await submitScore(score);
      highScore = highScore === null ? savedScore : Math.max(highScore, savedScore);
      highScoreDisplay.textContent = String(highScore);
      status.textContent = score > previousOverallBest && score === savedScore
        ? `New overall best: ${score}! Great catching!`
        : resultMessage;
    } catch (error) {
      console.error('Shared game high score could not be saved:', error);
      status.textContent = `${resultMessage} The overall best could not be updated.`;
    }
  }

  startButton.addEventListener('click', () => {
    clearInterval(timerId);
    score = 0;
    timeRemaining = 20;
    previousHighScore = highScore;
    isPlaying = true;
    scoreDisplay.textContent = '0';
    timeDisplay.textContent = String(timeRemaining);
    status.textContent = 'Game on! Catch the star!';
    startButton.disabled = true;
    startButton.textContent = 'Game in Progress';
    target.hidden = false;
    moveTarget();
    target.focus();

    timerId = setInterval(() => {
      timeRemaining -= 1;
      timeDisplay.textContent = String(timeRemaining);

      if (timeRemaining <= 0) finishGame();
    }, 1000);
  });

  target.addEventListener('click', () => {
    if (!isPlaying) return;

    score += 1;
    scoreDisplay.textContent = String(score);
    moveTarget();
  });
}

/* ==========================================================================
   TOAST NOTIFICATION HELPER
   ========================================================================== */
function showToast(message) {
  const toast = document.getElementById('toast-notice');
  const toastText = document.getElementById('toast-text');

  if (!toast || !toastText) return;

  toastText.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}
