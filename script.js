/* ═══════════════════════════════════════════════════════════════
   Sarthak Chauhan — Portfolio JS
   v2 — Refined cursor, theme toggle, animations
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── 1. CUSTOM CURSOR (faster, never reverts to default) ─────
  const cursor = document.getElementById('customCursor');
  if (cursor && window.innerWidth > 768) {
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Direct position — instant, no lag
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    // Hover expansion for interactive elements
    const interactiveSelector = 'a, button, .filter-btn, .project-card, .skill-badge, .contact-card, .highlight-card, .achievement-card, .pub-card, .theme-toggle, .ach-pill';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursor.classList.add('hovering');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursor.classList.remove('hovering');
      }
    });

    // Ensure cursor:none persists everywhere (no native cursor flicker)
    document.addEventListener('mouseenter', () => {
      document.body.style.cursor = 'none';
    }, true);
  }

  // ── 2. THEME TOGGLE ────────────────────────────────────────────
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  // Restore saved theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  // ── 3. SCROLL PROGRESS BAR ─────────────────────────────────────
  const scrollProgress = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && total > 0) {
      scrollProgress.style.width = (scrolled / total * 100) + '%';
    }
  }, { passive: true });

  // ── 4. ACTIVE NAV HIGHLIGHTING ─────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach(s => navObserver.observe(s));

  // ── 5. MOBILE HAMBURGER ────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ── 6. TYPEWRITER EFFECT ───────────────────────────────────────
  const typewriterEl = document.getElementById('typewriter');
  const roles = ['AI/ML Engineer', 'Deep Learning Researcher', 'Computer Vision Engineer'];
  let roleIndex = 0, charIndex = 0, isDeleting = false;

  function typeWriter() {
    if (!typewriterEl) return;
    const current = roles[roleIndex];

    if (!isDeleting) {
      typewriterEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeWriter, 2000);
        return;
      }
      setTimeout(typeWriter, 55 + Math.random() * 35);
    } else {
      typewriterEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeWriter, 350);
        return;
      }
      setTimeout(typeWriter, 25);
    }
  }

  if (!prefersReducedMotion) {
    setTimeout(typeWriter, 600);
  } else {
    if (typewriterEl) typewriterEl.textContent = roles[0];
  }

  // ── 7. ANIMATED TERMINAL ───────────────────────────────────────
  const terminalBody = document.getElementById('terminalBody');
  const terminalLines = [
    { text: '$ python train_model.py --epochs 100', cls: 'cmd' },
    { text: '  Loading molecular descriptors...  [✓]', cls: 'info' },
    { text: '  Training deep network...          [✓]', cls: 'info' },
    { text: '  Evaluating on test set...', cls: 'info' },
    { text: '  > AUC Score: 0.9200              [✓]', cls: 'success' },
    { text: '  > Accuracy:  94.1%               [✓]', cls: 'success' },
    { text: '$ git push origin research-branch', cls: 'cmd' },
    { text: '  Patent filed. Manuscript under submission.', cls: 'info' },
    { text: "$ echo 'ready to solve your problems'", cls: 'cmd' },
  ];

  let currentLine = 0, currentChar = 0;

  function startTerminal() {
    if (!terminalBody) return;
    terminalBody.innerHTML = '';
    currentLine = 0;
    currentChar = 0;
    typeTerminal();
  }

  function typeTerminal() {
    if (currentLine >= terminalLines.length) {
      const cursorEl = document.createElement('span');
      cursorEl.className = 'terminal-cursor-block';
      terminalBody.appendChild(cursorEl);
      setTimeout(startTerminal, 4000);
      return;
    }

    const line = terminalLines[currentLine];

    if (currentChar === 0) {
      const lineEl = document.createElement('div');
      lineEl.className = line.cls;
      lineEl.setAttribute('data-line', currentLine);
      terminalBody.appendChild(lineEl);
    }

    const lineEl = terminalBody.querySelector(`[data-line="${currentLine}"]`);
    if (lineEl) lineEl.textContent = line.text.substring(0, currentChar + 1);

    currentChar++;

    if (currentChar >= line.text.length) {
      currentLine++;
      currentChar = 0;
      setTimeout(typeTerminal, 180 + Math.random() * 250);
    } else {
      const delay = line.cls === 'cmd' ? (30 + Math.random() * 25) : (12 + Math.random() * 12);
      setTimeout(typeTerminal, delay);
    }
  }

  if (!prefersReducedMotion) {
    setTimeout(startTerminal, 800);
  } else {
    if (terminalBody) {
      terminalLines.forEach(line => {
        const div = document.createElement('div');
        div.className = line.cls;
        div.textContent = line.text;
        terminalBody.appendChild(div);
      });
    }
  }

  // ── 8. SCROLL-TRIGGERED REVEALS ────────────────────────────────
  const reveals = document.querySelectorAll('.reveal, .reveal-left');

  if (!prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => revealObserver.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  // ── 9. TIMELINE ANIMATION ─────────────────────────────────────
  const timeline = document.getElementById('timeline');
  if (timeline && !prefersReducedMotion) {
    const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          timelineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    timelineObserver.observe(timeline);
  } else if (timeline) {
    timeline.classList.add('animate');
  }

  // ── 10. COUNTER ANIMATION ──────────────────────────────────────
  const counterElements = document.querySelectorAll('[data-count]');

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-count'));
    const isDecimal = target !== Math.floor(target);
    const duration = 1200;
    const startTime = performance.now();

    function step(timestamp) {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      el.textContent = isDecimal ? current.toFixed(2) : Math.floor(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = isDecimal ? target.toFixed(2) : target;
      }
    }
    requestAnimationFrame(step);
  }

  if (!prefersReducedMotion) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counterElements.forEach(el => counterObserver.observe(el));
  } else {
    counterElements.forEach(el => {
      const target = parseFloat(el.getAttribute('data-count'));
      el.textContent = target % 1 !== 0 ? target.toFixed(2) : target;
    });
  }

  // ── 11. PROJECT FILTER ─────────────────────────────────────────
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
          card.style.display = '';
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          setTimeout(() => { card.style.display = 'none'; }, 250);
        }
      });
    });
  });

  // ── 12. NEURAL NETWORK CANVAS ──────────────────────────────────
  const canvas = document.getElementById('neural-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    function resizeCanvas() {
      const hero = canvas.parentElement;
      canvas.width = hero.offsetWidth;
      canvas.height = hero.offsetHeight;
    }

    function createParticles() {
      particles = [];
      const count = Math.min(Math.floor((canvas.width * canvas.height) / 18000), 60);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 1.5 + 0.8,
          pulse: Math.random() * Math.PI * 2,
        });
      }
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.4;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        p.pulse += 0.015;
        const glowSize = p.radius + Math.sin(p.pulse) * 0.3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowSize, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animId = requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    createParticles();
    drawParticles();

    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    });

    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (!animId) drawParticles();
        } else {
          cancelAnimationFrame(animId);
          animId = null;
        }
      });
    }, { threshold: 0 });
    heroObserver.observe(canvas.parentElement);
  }

  // ── 13. BACK TO TOP ────────────────────────────────────────────
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── 14. HERO LOAD ANIMATION ────────────────────────────────────
  if (!prefersReducedMotion) {
    const heroElements = document.querySelectorAll('.hero-left > *');
    heroElements.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity 0.5s ease ${i * 120}ms, transform 0.5s ease ${i * 120}ms`;
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 80);
    });

    const terminalEl = document.querySelector('.terminal');
    if (terminalEl) {
      terminalEl.style.opacity = '0';
      terminalEl.style.transform = 'translateY(20px)';
      terminalEl.style.transition = 'opacity 0.6s ease 0.4s, transform 0.6s ease 0.4s';
      setTimeout(() => {
        terminalEl.style.opacity = '1';
        terminalEl.style.transform = 'translateY(0)';
      }, 80);
    }
  }
});
