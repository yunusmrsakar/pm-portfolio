// =============================================
// LANGUAGE / i18n
// =============================================
let currentLang = localStorage.getItem('lang') || 'en';

function applyLanguage(lang) {
  if (!translations || !translations[lang]) return;
  const t = translations[lang];
  currentLang = lang;
  document.documentElement.lang = lang;
  localStorage.setItem('lang', lang);

  // Update all lang buttons in both desktop + mobile switchers
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Helper for old elements
  const s = (sel, key) => { const el = document.querySelector(sel); if (el && t[key] != null) el.textContent = t[key]; };
  const h = (sel, key) => { const el = document.querySelector(sel); if (el && t[key] != null) el.innerHTML = t[key]; };

  // Nav
  s('#nav-about', 'nav_about'); s('#nav-experience', 'nav_experience');
  s('#nav-projects', 'nav_projects'); s('#nav-skills', 'nav_skills'); s('#nav-contact', 'nav_contact');
  s('#mob-about', 'nav_about'); s('#mob-experience', 'nav_experience');
  s('#mob-projects', 'nav_projects'); s('#mob-skills', 'nav_skills'); s('#mob-contact', 'nav_contact');

  // Hero
  s('#hero-badge-text', 'hero_badge');
  s('#hero-greeting', 'hero_greeting');
  s('#hero-desc', 'hero_desc');
  const bpSpan = document.querySelector('#btn-projects span'); if (bpSpan && t.hero_btn_projects) bpSpan.textContent = t.hero_btn_projects;
  const bcSpan = document.querySelector('#btn-contact span'); if (bcSpan && t.hero_btn_contact) bcSpan.textContent = t.hero_btn_contact;
  s('#stat-years', 'hero_stat_years'); s('#stat-projects', 'hero_stat_projects'); s('#stat-sectors', 'hero_stat_sectors');
  s('#hero-scroll', 'hero_scroll');

  // Typed phrases — restart animation
  if (t.typed_phrases) {
    typedPhrases = t.typed_phrases;
    phraseIndex = 0; charIndex = 0; isDeleting = false;
  }

  // About
  const about = document.querySelector('#about');
  if (about) {
    s('#about .section-tag', 'about_tag');
    s('#about .section-title', 'about_title');
    const ps = about.querySelectorAll('.about-text p');
    if (ps[0] && t.about_para1) ps[0].innerHTML = t.about_para1;
    if (ps[1] && t.about_para2) ps[1].textContent = t.about_para2;
    if (ps[2] && t.about_para3) ps[2].innerHTML = t.about_para3;
    const vals = about.querySelectorAll('.value-item');
    if (vals[0]) { vals[0].querySelector('strong').textContent = t.about_val1_t; vals[0].querySelector('span').textContent = t.about_val1_d; }
    if (vals[1]) { vals[1].querySelector('strong').textContent = t.about_val2_t; vals[1].querySelector('span').textContent = t.about_val2_d; }
    if (vals[2]) { vals[2].querySelector('strong').textContent = t.about_val3_t; vals[2].querySelector('span').textContent = t.about_val3_d; }
    s('#about .profile-title', 'profile_title');
    const tags = about.querySelectorAll('.profile-tags .tag');
    if (tags[0]) tags[0].textContent = t.tag_banking;
    if (tags[1]) tags[1].textContent = t.tag_ecommerce;
    if (tags[4]) tags[4].textContent = t.tag_mobile;
  }

  // Experience
  s('#experience .section-tag', 'exp_tag');
  s('#experience .section-title', 'exp_title');

  const setExp = (id, rk, ck, pk, dk, a1k, a2k, a3k, a4k) => {
    const el = document.querySelector('#' + id);
    if (!el) return;
    if (t[rk]) el.querySelector('.timeline-role').textContent = t[rk];
    if (t[ck]) el.querySelector('.timeline-company').textContent = t[ck];
    if (t[pk]) el.querySelector('.timeline-period').textContent = t[pk];
    if (t[dk]) el.querySelector('.timeline-desc').textContent = t[dk];
    const lis = el.querySelectorAll('.timeline-achievements li');
    [a1k, a2k, a3k, a4k].forEach((key, i) => { if (lis[i] && t[key] != null) lis[i].innerHTML = t[key]; });
  };
  setExp('exp-consultant', 'exp1_role', 'exp1_company', 'exp1_period', 'exp1_desc', 'exp1_a1', 'exp1_a2', 'exp1_a3', 'exp1_a4');
  setExp('exp-feedapp', 'exp2_role', 'exp2_company', 'exp2_period', 'exp2_desc', 'exp2_a1', 'exp2_a2', 'exp2_a3', 'exp2_a4');
  setExp('exp-getir', 'exp3_role', 'exp3_company', 'exp3_period', 'exp3_desc', 'exp3_a1', 'exp3_a2', 'exp3_a3', null);
  setExp('exp-bank', 'exp4_role', 'exp4_company', 'exp4_period', 'exp4_desc', 'exp4_a1', 'exp4_a2', 'exp4_a3', null);

  // Projects Header
  s('#projects .section-tag', 'proj_tag');
  s('#projects .section-title', 'proj_title');
  s('#projects .section-subtitle', 'proj_subtitle');
  s('#filter-all', 'filter_all'); s('#filter-saas', 'filter_saas');
  s('#filter-ecommerce', 'filter_ecommerce'); s('#filter-mobile', 'filter_mobile'); s('#filter-banking', 'filter_banking');

  // Generic data-i18n for the new Projects & any buttons!
  document.querySelectorAll('[data-i18n]').forEach(el => {
    // DO NOT override the simulation screen elements, their HTML is handled by simulations.js
    if (el.closest('#sim-modal')) return;

    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t[key];
      } else if (el.hasAttribute('data-i18n-html')) {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  // Skills
  s('#skills .section-tag', 'skills_tag');
  s('#skills .section-title', 'skills_title');
  const skCats = document.querySelectorAll('.skill-category');
  const setSkills = (cat, hk, names) => {
    if (!cat) return;
    if (t[hk]) cat.querySelector('h3').textContent = t[hk];
    const nEls = cat.querySelectorAll('.skill-name');
    names.forEach((k, i) => { if (nEls[i] && t[k]) nEls[i].textContent = t[k]; });
  };
  setSkills(skCats[0], 'sk_pm', ['sk_s1', 'sk_s2', 'sk_s3', 'sk_s4', 'sk_s5']);
  setSkills(skCats[1], 'sk_proc', ['sk_p1', 'sk_p2', 'sk_p3', 'sk_p4', 'sk_p5']);
  if (skCats[2] && t.sk_tools) skCats[2].querySelector('h3').textContent = t.sk_tools;
  setSkills(skCats[3], 'sk_lead', ['sk_l1', 'sk_l2', 'sk_l3', 'sk_l4', 'sk_l5']);

  // Contact
  s('#contact .section-tag', 'contact_tag');
  s('#contact .section-title', 'contact_title');
  s('#contact .section-subtitle', 'contact_subtitle');
  s('#contact-linkedin .contact-cta', 'linkedin_visit');
  s('#contact-email .contact-cta', 'email_send');
  s('#contact-youtube h4', 'podcast_yt_label');
  s('#contact-youtube p', 'podcast_yt_desc');
  s('#contact-youtube .contact-cta', 'podcast_yt_cta');
  s('#contact-spotify h4', 'podcast_spot_label');
  s('#contact-spotify p', 'podcast_spot_desc');
  s('#contact-spotify .contact-cta', 'podcast_spot_cta');
  s('.availability-card h3', 'avail_title');
  s('.availability-card > p', 'avail_sub');
  const avItems = document.querySelectorAll('.availability-card ul li');
  if (avItems[0]) avItems[0].textContent = t.avail_1;
  if (avItems[1]) avItems[1].textContent = t.avail_2;
  if (avItems[2]) avItems[2].textContent = t.avail_3;
  if (avItems[3]) avItems[3].textContent = t.avail_4;
  s('#contact-btn', 'avail_btn');

  // Footer
  s('.footer-copy', 'footer_copy');
  s('.footer-note', 'footer_note');
}

// Language switcher click handler (desktop + mobile)
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    applyLanguage(btn.dataset.lang);
  });
});

// =============================================
// TYPED TEXT EFFECT
// =============================================
let typedPhrases = ['Senior Product Manager', 'User-Centric Product Builder', 'Data-Driven Decision Maker', 'Cross-Functional Team Leader', '0-to-1 Builder'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typedText');

function type() {
  if (!typedEl) return;
  const current = typedPhrases[phraseIndex % typedPhrases.length];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex--);
  } else {
    typedEl.textContent = current.substring(0, charIndex++);
  }

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === current.length + 1) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex < 0) {
    isDeleting = false;
    charIndex = 0;
    phraseIndex = (phraseIndex + 1) % typedPhrases.length;
    speed = 400;
  }

  setTimeout(type, speed);
}

if (typedEl) setTimeout(type, 800);

// =============================================
// NAVBAR SCROLL EFFECT
// =============================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// =============================================
// MOBILE MENU
// =============================================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.style.display === 'block';
    mobileMenu.style.display = isOpen ? 'none' : 'block';
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.style.display = 'none';
    });
  });

  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.style.display = 'none';
    }
  });
}

// =============================================
// REVEAL ON SCROLL
// =============================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setTimeout(() => { entry.target.classList.add('visible'); }, 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => { revealObserver.observe(el); });

// =============================================
// COUNTER ANIMATION
// =============================================
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        let count = 0;
        const increment = target / 40;
        const timer = setInterval(() => {
          count += increment;
          if (count >= target) { el.textContent = target; clearInterval(timer); }
          else { el.textContent = Math.floor(count); }
        }, 40);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) counterObserver.observe(heroStats);

// =============================================
// SKILL BARS ANIMATION
// =============================================
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        const width = bar.getAttribute('data-width');
        setTimeout(() => { bar.style.width = width + '%'; }, 200);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(cat => { skillObserver.observe(cat); });

// =============================================
// PROJECT FILTER
// =============================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.style.display = 'flex';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => { card.style.display = 'none'; }, 400);
      }
    });
  });
});

// =============================================
// ACTIVE NAV LINK ON SCROLL
// =============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + id) {
          link.style.color = 'var(--primary-light)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => navObserver.observe(section));

// =============================================
// STAGGERED REVEAL
// =============================================
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.project-card, .skill-category, .timeline-item, .value-item').forEach((child, index) => {
        setTimeout(() => { child.classList.add('visible'); }, index * 100);
      });
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.projects-grid, .skills-grid, .timeline, .about-values').forEach(grid => {
  staggerObserver.observe(grid);
});

// =============================================
// CURSOR GLOW (desktop only)
// =============================================
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `position:fixed;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(99,102,241,0.06) 0%,transparent 60%);pointer-events:none;z-index:0;transform:translate(-50%,-50%);transition:opacity 0.3s ease;`;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });
}

// =============================================
// INIT: Apply saved/default language on load
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);
  console.log('%cYunus Emre Sakar — Portfolio', 'color: #6366f1; font-size: 14px; font-weight: bold;');
});

// DEBUG
document.addEventListener('click', (e) => {
  console.log("G-CLICK:", e.target.tagName, e.target.className);
});
