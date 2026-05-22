/* ============================================================
   NORTHEAST JOB SEEKERS CONSULTANCY - script.js
   ULTRA MODERN ANIMATIONS EDITION
   ============================================================ */

/* ============================================================
   1. LOADING SCREEN
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initPostLoad();
  }, 2200);
});

document.body.style.overflow = 'hidden';

function initPostLoad() {
  initNavActiveState();
  initScrollProgress();
}

/* ============================================================
   2. PARTICLE SYSTEM — WebGL-like feel with Canvas
   ============================================================ */
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], mouse = { x: -999, y: -999 };
  let animFrame;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); });

  document.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  document.addEventListener('mouseleave', () => { mouse.x = -999; mouse.y = -999; });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.r = Math.random() * 1.8 + 0.3;
      this.baseAlpha = Math.random() * 0.4 + 0.08;
      this.alpha = this.baseAlpha;
      this.color = Math.random() > 0.55 ? '96,165,250' : (Math.random() > 0.5 ? '245,158,11' : '139,92,246');
      this.pulseOffset = Math.random() * Math.PI * 2;
    }
    update(t) {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
      this.alpha = this.baseAlpha + Math.sin(t * 0.001 + this.pulseOffset) * 0.12;

      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        const force = (100 - dist) / 100;
        this.x += (dx / dist) * force * 2.5;
        this.y += (dy / dist) * force * 2.5;
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${Math.max(0, this.alpha)})`;
      ctx.fill();
    }
  }

  const count = Math.min(130, Math.floor(W * H / 10000));
  for (let i = 0; i < count; i++) particles.push(new Particle());

  function drawConnections() {
    const maxDist = 130;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < maxDist) {
          const a = (1 - d / maxDist) * 0.12;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(37,99,235,${a})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function loop(t) {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(t); p.draw(); });
    drawConnections();
    animFrame = requestAnimationFrame(loop);
  }
  animFrame = requestAnimationFrame(loop);
})();

/* ============================================================
   3. NAVIGATION
   ============================================================ */
(function initNav() {
  const nav = document.querySelector('nav');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  // Scroll effect
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 60);
    // Hide nav on fast scroll down, show on up
    if (y > lastY + 5 && y > 300) {
      nav.style.transform = 'translateY(-100%)';
    } else {
      nav.style.transform = '';
    }
    lastY = y;
    nav.style.transition = 'all 0.4s cubic-bezier(0.4,0,0.2,1)';
  }, { passive: true });

  // Hamburger
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
      });
    });
  }

  // Add data-text to nav links for the hover text-swap animation
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.setAttribute('data-text', a.textContent);
  });
})();

/* ============================================================
   4. SMOOTH SCROLL
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    const id = this.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    const offset = document.querySelector('nav').offsetHeight + 20;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ============================================================
   5. SCROLL PROGRESS BAR
   ============================================================ */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  bar.style.cssText = `
    position: fixed; top: 0; left: 0; height: 3px; width: 0%;
    background: linear-gradient(90deg, #2563eb, #f59e0b, #2563eb);
    background-size: 200% auto;
    z-index: 9999; transition: width 0.1s linear;
    animation: progressShift 2s linear infinite;
    border-radius: 0 2px 2px 0;
  `;
  const keyframes = document.createElement('style');
  keyframes.textContent = `@keyframes progressShift { 0%{background-position:0% 50%} 100%{background-position:200% 50%} }`;
  document.head.appendChild(keyframes);
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = (window.scrollY / max) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* ============================================================
   6. TYPEWRITER EFFECT
   ============================================================ */
(function initTypewriter() {
  const el = document.getElementById('tw-text');
  if (!el) return;
  const lines = [
    'Aviation Careers ✈️',
    'Luxury Hospitality 🏨',
    'International Cruise Lines 🚢',
    'Global Opportunities 🌍',
    'Your Dream Career Awaits ⭐'
  ];
  let li = 0, ci = 0, del = false, paused = false;

  function type() {
    if (paused) { paused = false; setTimeout(type, 1800); return; }
    const cur = lines[li];
    if (!del) {
      ci++;
      el.textContent = cur.slice(0, ci);
      if (ci === cur.length) { paused = true; del = true; setTimeout(type, 30); return; }
      setTimeout(type, 65);
    } else {
      ci--;
      el.textContent = cur.slice(0, ci);
      if (ci === 0) {
        del = false;
        li = (li + 1) % lines.length;
        setTimeout(type, 350);
        return;
      }
      setTimeout(type, 32);
    }
  }
  setTimeout(type, 4500);
})();

/* ============================================================
   7. HERO TITLE CHARACTER SPLIT ANIMATION
   ============================================================ */
(function splitHeroText() {
  document.querySelectorAll('.hero-title .line1, .hero-title .line2').forEach((line, lineIdx) => {
    const text = line.textContent;
    line.textContent = '';
    line.style.display = 'block';
    [...text].forEach((char, i) => {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.animationDelay = (2.8 + lineIdx * 0.3 + i * 0.04) + 's';
      line.appendChild(span);
    });
  });
})();

/* ============================================================
   8. SCROLL REVEAL — Intersection Observer
   ============================================================ */
(function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = parseFloat(el.dataset.delay || 0);
      setTimeout(() => {
        el.classList.add('is-visible');
      }, delay * 1000);
      observer.unobserve(el);
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('[data-anim]').forEach((el, i) => {
    observer.observe(el);
  });
})();

/* ============================================================
   9. STAGGERED CHILD ANIMATIONS
   ============================================================ */
(function initStagger() {
  const staggerGroups = document.querySelectorAll('[data-stagger]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const parent = entry.target;
      const delay = parseFloat(parent.dataset.staggerDelay || 0.12);
      const children = parent.querySelectorAll('[data-stagger-child]');
      children.forEach((child, i) => {
        setTimeout(() => {
          child.style.opacity = '1';
          child.style.transform = 'none';
          child.style.filter = 'none';
        }, i * delay * 1000);
      });
      observer.unobserve(parent);
    });
  }, { threshold: 0.05 });

  staggerGroups.forEach(group => {
    const delay = parseFloat(group.dataset.staggerDelay || 0.12);
    group.querySelectorAll('[data-stagger-child]').forEach(child => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(40px) scale(0.95)';
      child.style.transition = `opacity 0.6s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.175,0.885,0.32,1.275)`;
    });
    observer.observe(group);
  });
})();

/* ============================================================
   10. COUNTER ANIMATION
   ============================================================ */
(function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const dur = 2200;
      const start = performance.now();

      function easeOutExpo(t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }

      function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / dur, 1);
        const eased = easeOutExpo(progress);
        const value = Math.floor(eased * target);
        el.textContent = prefix + value.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = prefix + target.toLocaleString() + suffix;
      }
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
})();

/* ============================================================
   11. 3D CARD TILT — desktop (mouse) only
   ============================================================ */
(function initTilt() {
  const isTouchDevice = window.matchMedia('(hover: none)').matches;
  if (isTouchDevice) return;

  document.querySelectorAll('.pathway-card, .why-card').forEach(card => {
    let bounds;

    function rotateCard(e) {
      if (!bounds) bounds = card.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const y = e.clientY - bounds.top;
      const cx = bounds.width / 2;
      const cy = bounds.height / 2;
      const rx = ((y - cy) / cy) * -7;
      const ry = ((x - cx) / cx) * 7;
      card.style.transform = `translateY(-10px) perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      card.style.transition = 'transform 0.1s linear';
    }

    card.addEventListener('mouseenter', () => {
      bounds = card.getBoundingClientRect();
      card.addEventListener('mousemove', rotateCard);
    });

    card.addEventListener('mouseleave', () => {
      card.removeEventListener('mousemove', rotateCard);
      card.style.transition = 'all 0.5s cubic-bezier(0.175,0.885,0.32,1.275)';
      card.style.transform = '';
    });
  });
})();

/* ============================================================
   12. MAGNETIC BUTTON EFFECT — desktop only
   ============================================================ */
(function initMagneticButtons() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) translateY(-3px) scale(1.03)`;
      btn.style.transition = 'transform 0.1s linear';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
      btn.style.transition = 'all 0.5s cubic-bezier(0.175,0.885,0.32,1.275)';
    });
  });
})();

/* ============================================================
   13. RIPPLE EFFECT ON BUTTONS
   ============================================================ */
(function initRipple() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleOut { to { transform: scale(3.5); opacity: 0; } }
    .ripple-el {
      position: absolute; border-radius: 50%;
      background: rgba(255,255,255,0.22);
      transform: scale(0);
      animation: rippleOut 0.7s ease-out forwards;
      pointer-events: none;
    }
  `;
  document.head.appendChild(style);

  document.querySelectorAll('.btn-primary, .btn-secondary, .cta-phone-link').forEach(btn => {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', e => {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const el = document.createElement('span');
      el.className = 'ripple-el';
      el.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
      `;
      btn.appendChild(el);
      setTimeout(() => el.remove(), 750);
    });
  });
})();

/* ============================================================
   14. PARALLAX ON HERO
   ============================================================ */
(function initParallax() {
  const heroBg = document.querySelector('.hero-bg');
  const heroGrid = document.querySelector('.hero-grid');
  const heroLogo = document.querySelector('.hero-logo');
  const heroContent = document.querySelector('.hero-content');

  if (!heroBg) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > window.innerHeight * 1.5) return;
    if (heroBg) heroBg.style.transform = `translateY(${y * 0.28}px)`;
    if (heroGrid) heroGrid.style.transform = `translateY(${y * 0.14}px)`;
    if (heroLogo && y < 400) heroLogo.style.transform = `translateY(${y * 0.1}px)`;
    if (heroContent) heroContent.style.transform = `translateY(${y * 0.06}px)`;
  }, { passive: true });
})();

/* ============================================================
   15. CURSOR GLOW
   ============================================================ */
(function initCursorGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; width: 350px; height: 350px; border-radius: 50%;
    background: radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
    transform: translate(-50%, -50%);
    left: -500px; top: -500px;
    transition: left 0.25s ease, top 0.25s ease;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
})();

/* ============================================================
   16. NAV ACTIVE STATE
   ============================================================ */
function initNavActiveState() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          const isActive = link.getAttribute('href') === '#' + id;
          link.style.color = isActive ? '#60a5fa' : '';
          link.style.fontWeight = isActive ? '700' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

/* ============================================================
   17. TEXT SCRAMBLE on section titles
   ============================================================ */
(function initTextScramble() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

  function scramble(el) {
    const original = el.textContent;
    let iterations = 0;
    const maxIter = original.length * 3;

    const interval = setInterval(() => {
      el.textContent = original.split('').map((char, idx) => {
        if (char === ' ') return ' ';
        if (idx < iterations / 3) return original[idx];
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      iterations++;
      if (iterations > maxIter) {
        clearInterval(interval);
        el.textContent = original;
      }
    }, 30);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => scramble(entry.target), 200);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.7 });

  document.querySelectorAll('.section-tag').forEach(el => observer.observe(el));
})();

/* ============================================================
   18. PARTICLE BURSTS — desktop (mouse) only
   ============================================================ */
(function initSectionFlair() {
  if (window.matchMedia('(hover: none)').matches) return;

  const burstStyle = document.createElement('style');
  burstStyle.textContent = `
    @keyframes burstDot {
      0%  { transform: translate(0,0) scale(1); opacity: 1; }
      100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
    }
  `;
  document.head.appendChild(burstStyle);

  document.querySelectorAll('.pathway-card, .why-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const rect = card.getBoundingClientRect();
      for (let i = 0; i < 6; i++) {
        const dot = document.createElement('div');
        const angle = (i / 6) * Math.PI * 2;
        const dist = 40 + Math.random() * 30;
        dot.style.cssText = `
          position: fixed; width: 5px; height: 5px; border-radius: 50%;
          background: ${Math.random() > 0.5 ? '#60a5fa' : '#f59e0b'};
          left: ${rect.left + rect.width / 2}px; top: ${rect.top + rect.height / 2}px;
          pointer-events: none; z-index: 9998;
          animation: burstDot 0.7s ease-out forwards;
          --tx: ${Math.cos(angle) * dist}px; --ty: ${Math.sin(angle) * dist}px;
        `;
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 750);
      }
    });
  });
})();

/* ============================================================
   19. EXPLORE BUTTON → FORM PRE-FILL
   ============================================================ */
(function initExploreBtns() {
  const careerMap = {
    'aviation':     'Aviation',
    'hospitality':  'Luxury Hospitality',
    'cruise':       'International Cruise Lines'
  };

  document.querySelectorAll('[data-explore]').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const key = this.dataset.explore;
      const career = careerMap[key];
      const formSection = document.getElementById('apply-form');
      const select = document.getElementById('career-interest');

      if (!formSection) return;

      // Scroll to form
      const navH = document.querySelector('nav').offsetHeight + 20;
      const top = formSection.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });

      // Pre-fill select after scroll settles
      setTimeout(() => {
        if (select && career) {
          select.value = career;
          select.classList.add('highlighted', 'has-value');
          setTimeout(() => select.classList.remove('highlighted'), 1000);
        }
        // Focus the name field
        const nameInput = document.getElementById('applicant-name');
        if (nameInput) nameInput.focus();
      }, 700);
    });
  });
})();

/* ============================================================
   20. APPLY FORM — input animation & validation feedback
   ============================================================ */
(function initApplyForm() {
  const form = document.getElementById('njsc-apply-form');
  if (!form) return;

  // Animate labels on focus/blur
  form.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(input => {
    input.addEventListener('input', () => {
      input.classList.toggle('has-value', input.value.trim() !== '');
    });
    input.addEventListener('focus', () => {
      input.parentElement.querySelector('.form-label')?.classList.add('active');
    });
    input.addEventListener('blur', () => {
      input.parentElement.querySelector('.form-label')?.classList.remove('active');
    });
  });

  // Submit → send to WhatsApp instead of email
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name     = (document.getElementById('applicant-name')?.value    || '').trim();
    const phone    = (document.getElementById('applicant-phone')?.value   || '').trim();
    const email    = (document.getElementById('applicant-email')?.value   || '').trim();
    const career   = (document.getElementById('career-interest')?.value   || '').trim();
    const edu      = (document.getElementById('applicant-education')?.value|| '').trim();
    const message  = (document.getElementById('applicant-message')?.value || '').trim();

    const lines = [
      '🌟 *New Job Application — NJSC Website*',
      '━━━━━━━━━━━━━━━━━━━━',
      `👤 *Name:* ${name}`,
      `📞 *Phone:* ${phone}`,
      `📧 *Email:* ${email || 'Not provided'}`,
      `🎯 *Career Interest:* ${career}`,
      `🎓 *Education:* ${edu || 'Not specified'}`,
      message ? `💬 *Message:* ${message}` : null,
      '━━━━━━━━━━━━━━━━━━━━',
      '_Sent via NJSC Website Apply Form_'
    ].filter(Boolean).join('\n');

    const waUrl = 'https://wa.me/917042622859?text=' + encodeURIComponent(lines);

    // Button feedback
    const btn = form.querySelector('.form-submit');
    if (btn) {
      btn.innerHTML = '✅ Opening WhatsApp…';
      btn.disabled = true;
      btn.style.background = 'linear-gradient(135deg, #25d366, #128c7e)';
      setTimeout(() => {
        btn.innerHTML = '🚀 Send Application →';
        btn.disabled = false;
        btn.style.background = '';
      }, 4000);
    }

    window.open(waUrl, '_blank');
  });
})();

/* ============================================================
   21. APPLY LIST STAGGERED ANIMATION
   ============================================================ */
(function initApplyList() {
  const list = document.querySelector('.apply-list');
  if (!list) return;
  const items = list.querySelectorAll('.apply-item');
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      items.forEach((item, i) => {
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'none';
        }, i * 100);
      });
      observer.disconnect();
    }
  }, { threshold: 0.1 });

  items.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.175,0.885,0.32,1.275)';
  });
  observer.observe(list);
})();

/* ============================================================
   20. MOBILE VIEWPORT FIX
   ============================================================ */
function setVH() {
  document.documentElement.style.setProperty('--vh', window.innerHeight * 0.01 + 'px');
}
setVH();
window.addEventListener('resize', setVH, { passive: true });
