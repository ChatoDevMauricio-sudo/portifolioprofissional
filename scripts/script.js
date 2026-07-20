/* =========================================================
   MAURÍCIO DE CAMPOS — PORTFÓLIO — script.js
   ========================================================= */
(() => {
  'use strict';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Ano no rodapé ---------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- Tema claro/escuro ---------------- */
  const themeToggle = document.getElementById('themeToggle');
  const storedTheme = localStorage.getItem('mc-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  function applyTheme(theme) {
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
  }

  applyTheme(storedTheme || (prefersDark ? 'dark' : 'light'));

  themeToggle?.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('mc-theme', next);
  });

  /* ---------------- Header: sombra ao rolar + progresso ---------------- */
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('scrollProgress');
  const fabTop = document.getElementById('fabTop');

  function onScroll() {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 8);
    fabTop?.classList.toggle('is-visible', y > 700);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (y / docHeight) * 100 : 0;
    if (progress) progress.style.width = pct + '%';

    updateActiveNav();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  fabTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------------- Menu mobile ---------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  menuToggle?.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('[data-nav]').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav?.classList.remove('is-open');
      menuToggle?.classList.remove('is-open');
    });
  });

  /* ---------------- Navegação ativa ---------------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function updateActiveNav() {
    let currentId = sections[0]?.id;
    const scrollPos = window.scrollY + 140;
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    }
    navLinks.forEach(link => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  /* ---------------- Scroll reveal (IntersectionObserver) ---------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && !reduceMotion && revealEls.length) {
    // Só esconde o conteúdo depois de confirmar que o observer existe e será usado.
    root.classList.add('js-reveal');

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.revealDelay || 0;
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => io.observe(el));

    // Rede de segurança: se por qualquer motivo algum elemento não for
    // revelado (ex: layout muito alto, bug de navegador), força a exibição.
    setTimeout(() => {
      revealEls.forEach(el => el.classList.add('is-visible'));
    }, 2500);
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------------- Contadores animados (hero stats) ---------------- */
  const counters = document.querySelectorAll('[data-count]');
  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1100;
    const start = performance.now();

    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    const counterIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(c => counterIO.observe(c));
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------------- Parallax do grid de fundo ---------------- */
  const bgGrid = document.getElementById('bgGrid');
  let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;

  if (bgGrid && !reduceMotion) {
    window.addEventListener('mousemove', (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 22;
      targetY = (e.clientY / window.innerHeight - 0.5) * 22;
    });

    function raf() {
      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;
      const scrollOffset = window.scrollY * 0.04;
      bgGrid.style.transform = `translate3d(${mouseX}px, ${mouseY - scrollOffset}px, 0)`;
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  /* ---------------- Terminal: efeito de digitação ---------------- */
  const typedLine = document.getElementById('typedLine');
  const typedOutput = document.getElementById('typedOutput');
  const termCursor = document.getElementById('termCursor');

  const commandText = 'whoami --skills';

  const outputLines = [
    { label: 'nome', value: 'Maurício de Campos', bar: null },
    { label: 'papel', value: 'Full-Stack Developer (júnior)', bar: null },
    { label: 'html/css/js', value: '', bar: 92 },
    { label: 'php + mysql', value: '', bar: 80 },
    { label: 'java', value: '', bar: 74 },
    { label: 'react + tailwind', value: '', bar: 66 },
    { label: 'status', value: 'aberto a oportunidades ✓', bar: null },
  ];

  function typeCommand() {
    if (!typedLine) return;
    let i = 0;
    const speed = 55;

    function step() {
      if (i <= commandText.length) {
        typedLine.textContent = commandText.slice(0, i);
        i++;
        setTimeout(step, speed);
      } else {
        setTimeout(printOutput, 380);
      }
    }
    step();
  }

  function printOutput() {
    if (!typedOutput) return;
    let idx = 0;

    function next() {
      if (idx >= outputLines.length) return;
      const item = outputLines[idx];
      const line = document.createElement('p');
      line.className = 'term-out-line';
      line.style.animationDelay = '0s';

      if (item.bar !== null) {
        line.innerHTML = `<span>${item.label}</span><span class="bar" style="--w:${item.bar}%"><i></i></span>`;
      } else {
        line.innerHTML = `<span><b>${item.label}:</b> ${item.value}</span>`;
      }
      typedOutput.appendChild(line);
      idx++;
      setTimeout(next, 220);
    }
    next();
  }

  // Inicia a digitação quando o terminal entra em vista
  const terminalEl = document.getElementById('terminal');
  if (terminalEl && 'IntersectionObserver' in window) {
    const termIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          typeCommand();
          termIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    termIO.observe(terminalEl);
  } else {
    typeCommand();
  }

  /* ---------------- Formulário de contato: micro feedback ---------------- */
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', () => {
    const btn = contactForm.querySelector('button[type="submit"] span');
    if (btn) btn.textContent = 'Enviando...';
  });

})();
