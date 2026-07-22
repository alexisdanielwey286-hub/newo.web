document.addEventListener('DOMContentLoaded', () => {

  /* =========================================================
     Año dinámico en footer
  ========================================================= */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =========================================================
     Intro: animación de bytes (canvas) + barra de progreso
  ========================================================= */
  const intro = document.getElementById('intro');
  const canvas = document.getElementById('byteCanvas');
  const barFill = document.getElementById('introBarFill');
  const skipBtn = document.getElementById('introSkip');

  if (canvas && intro) {
    const ctx = canvas.getContext('2d');
    let w, h, columns, drops;

    function resizeCanvas() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      columns = Math.floor(w / 22);
      drops = new Array(columns).fill(0).map(() => Math.random() * -50);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const glyphs = '01';
    let rafId;

    function drawBytes() {
      ctx.fillStyle = 'rgba(11,11,12,0.18)';
      ctx.fillRect(0, 0, w, h);
      ctx.font = '15px monospace';

      for (let i = 0; i < columns; i++) {
        const char = glyphs[Math.floor(Math.random() * glyphs.length)];
        const x = i * 22;
        const y = drops[i] * 22;
        const isHead = Math.random() > 0.94;
        ctx.fillStyle = isHead ? '#FFB088' : 'rgba(255,106,43,0.55)';
        ctx.fillText(char, x, y);

        if (y > h && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      rafId = requestAnimationFrame(drawBytes);
    }
    drawBytes();

    let progress = 0;
    const progressTimer = setInterval(() => {
      progress += Math.random() * 12 + 4;
      if (progress >= 100) progress = 100;
      if (barFill) barFill.style.width = progress + '%';
      if (progress >= 100) clearInterval(progressTimer);
    }, 180);

    function hideIntro() {
      intro.classList.add('is-hidden');
      cancelAnimationFrame(rafId);
      clearInterval(progressTimer);
      document.body.style.overflow = '';
      setTimeout(() => intro.remove(), 900);
    }

    document.body.style.overflow = 'hidden';
    const introTimer = setTimeout(hideIntro, 3200);
    skipBtn?.addEventListener('click', () => {
      clearTimeout(introTimer);
      hideIntro();
    });
  }

  /* =========================================================
     Header: fondo sólido al hacer scroll
  ========================================================= */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* =========================================================
     Menú móvil
  ========================================================= */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('siteNav');
  navToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open);
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.classList.remove('is-open');
  }));

  /* =========================================================
     Laptop interactiva: sigue el movimiento del mouse
  ========================================================= */
  const heroScene = document.getElementById('heroScene');
  const laptop = document.getElementById('laptop');
  const laptopCursor = document.getElementById('laptopCursor');

  if (heroScene && laptop) {
    let targetX = 0, targetY = 0, targetRotY = 0, targetRotX = 0;
    let curX = 0, curY = 0, curRotY = 0, curRotX = 0;
    let heroVisible = true;
    let rafId = null;

    function handlePointer(clientX, clientY) {
      const nx = (clientX / window.innerWidth) * 2 - 1;   // -1 (izq) a 1 (der)
      const ny = (clientY / window.innerHeight) * 2 - 1;  // -1 (arriba) a 1 (abajo)

      targetX = nx * 34;
      targetY = ny * 14;
      targetRotY = nx * 16;
      targetRotX = -ny * 8;

      if (laptopCursor) {
        laptopCursor.style.left = (55 + nx * 20) + '%';
        laptopCursor.style.top = (55 + ny * 20) + '%';
      }
    }

    window.addEventListener('mousemove', (e) => {
      if (heroVisible) handlePointer(e.clientX, e.clientY);
    });
    window.addEventListener('touchmove', (e) => {
      if (heroVisible && e.touches[0]) handlePointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    function animateLaptop() {
      curX += (targetX - curX) * 0.07;
      curY += (targetY - curY) * 0.07;
      curRotY += (targetRotY - curRotY) * 0.07;
      curRotX += (targetRotX - curRotX) * 0.07;

      laptop.style.transform =
        `translate3d(${curX}px, ${curY}px, 0) rotateY(${curRotY}deg) rotateX(${curRotX}deg)`;

      rafId = requestAnimationFrame(animateLaptop);
    }

    // Pausa la animación (rAF) cuando el hero sale de pantalla para ahorrar CPU/batería.
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        heroVisible = entry.isIntersecting;
        if (heroVisible && rafId === null) {
          animateLaptop();
        } else if (!heroVisible && rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      });
    }, { threshold: 0.05 });
    heroObserver.observe(heroScene);
  }

  /* =========================================================
     Flip cards: soporte táctil (click alterna la vuelta)
  ========================================================= */
  document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', () => {
      if (window.matchMedia('(hover: none)').matches) {
        card.classList.toggle('is-flipped');
      }
    });
  });

  /* =========================================================
     FAQ acordeón
  ========================================================= */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-item__q');
    const answer = item.querySelector('.faq-item__a');

    question.addEventListener('click', () => {
      const isOpen = item.getAttribute('data-open') === 'true';

      document.querySelectorAll('.faq-item').forEach(other => {
        other.setAttribute('data-open', 'false');
        other.querySelector('.faq-item__q').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-item__a').style.maxHeight = null;
      });

      if (!isOpen) {
        item.setAttribute('data-open', 'true');
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* =========================================================
     Countdown de la promoción (7 días desde la carga)
  ========================================================= */
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMin = document.getElementById('cd-min');
  const cdSec = document.getElementById('cd-sec');

  if (cdDays) {
    const target = Date.now() + (7 * 24 * 60 * 60 * 1000);

    function pad(n) { return String(n).padStart(2, '0'); }

    function tickCountdown() {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      cdDays.textContent = pad(days);
      cdHours.textContent = pad(hours);
      cdMin.textContent = pad(mins);
      cdSec.textContent = pad(secs);
    }
    tickCountdown();
    setInterval(tickCountdown, 1000);
  }

  /* =========================================================
     Formulario de contacto
  ========================================================= */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Por favor completa nombre, correo y mensaje.';
      return;
    }

    const pkg = document.getElementById('package').value;
    const phone = document.getElementById('phone').value.trim();
    const body = `Hola, mi nombre es ${name}.%0A` +
      `Correo: ${email}%0A` +
      (phone ? `Teléfono: ${phone}%0A` : '') +
      `Paquete de interés: ${pkg}%0A%0A${message}`;

    window.location.href = `mailto:newoweb.studio@gmail.com?subject=Solicitud%20de%20cotización&body=${body}`;
    formStatus.textContent = 'Abriendo tu cliente de correo… si no ocurre nada, escríbenos directo a newoweb.studio@gmail.com';
    contactForm.reset();
  });

  /* =========================================================
     Reveal on scroll (fade-in suave)
  ========================================================= */
  const revealTargets = document.querySelectorAll(
    '.service-card, .flip-card, .benefit, .gallery__item, .promo-card, .price-card, .testimonial, .faq-item, .contact-card, .contact-form'
  );
  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => observer.observe(el));

});
