/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

/* ===== MOBILE HAMBURGER ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

/* ===== SCROLL REVEAL ===== */
const revealEls = [];

function addReveal(selector, delay = 0) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (delay + i * 80) + 'ms';
    revealEls.push(el);
  });
}

addReveal('.about-text', 0);
addReveal('.about-highlights', 100);
addReveal('.stat-card', 50);
addReveal('.highlight-card', 80);
addReveal('.skill-category', 0);
addReveal('.skill-pill', 60);
addReveal('.project-card', 100);
addReveal('.cert-card', 60);
addReveal('.contact-card', 80);
addReveal('.section-header', 0);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => observer.observe(el));

/* ===== SKILL BAR ANIMATION ===== */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fills = entry.target.querySelectorAll('.skill-fill');
      fills.forEach(fill => {
        const width = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => { fill.style.width = width; }, 100);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(cat => skillObserver.observe(cat));

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 200) {
      current = section.getAttribute('id');
    }
  });
  navItems.forEach(a => {
    a.classList.remove('active-link');
    if (a.getAttribute('href') === '#' + current) {
      a.classList.add('active-link');
    }
  });
});

/* ===== SMOOTH CURSOR GLOW (desktop) ===== */
if (window.innerWidth > 768) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed; width:400px; height:400px; pointer-events:none;
    background:radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%);
    border-radius:50%; z-index:0; transform:translate(-50%,-50%);
    transition:left 0.6s ease,top 0.6s ease; left:-200px; top:-200px;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

/* ===== TYPING EFFECT for hero subtitle ===== */
const subtitleEl = document.querySelector('.hero-subtitle');
if (subtitleEl) {
  const texts = [
    'Data Science Student @ St. Aloysius',
    'Winner of Innovision 2026',
    'ML & Data Analytics Enthusiast',
    'Tableau & Visualization Expert'
  ];
  let idx = 0, charIdx = 0, deleting = false;
  const originalText = subtitleEl.textContent;

  function typeLoop() {
    const current = texts[idx];
    if (!deleting) {
      subtitleEl.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
    } else {
      subtitleEl.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        idx = (idx + 1) % texts.length;
      }
    }
    setTimeout(typeLoop, deleting ? 50 : 90);
  }

  setTimeout(typeLoop, 1200);
}
