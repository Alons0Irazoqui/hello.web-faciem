/* =============================================
   FACIEM — main.js
   ============================================= */

/* ============================================
   LOADER — manejado por script inline en index.html
   main.js solo expone animateHero y animateCounters
   que el loader llama cuando termina.
   ============================================ */


/* ============================================
   NAVBAR — sticky
   ============================================ */
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const check = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', check, { passive: true });
  check();
})();


/* ============================================
   MENÚ MÓVIL
   ============================================ */
(function () {
  const toggle = document.getElementById('menu-toggle');
  const menu   = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = !menu.classList.contains('hidden');
    menu.classList.toggle('hidden', isOpen);
    toggle.classList.toggle('is-open', !isOpen);
  });

  menu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      menu.classList.add('hidden');
      toggle.classList.remove('is-open');
    })
  );
})();


/* ============================================
   ANIMACIONES HERO — Anime.js
   ============================================ */
function animateHero() {
  if (typeof anime === 'undefined') return;

  anime.timeline({ easing: 'easeOutExpo' })
    .add({
      targets: '.hero-atmosphere',
      opacity: [0, 1],
      duration: 1200,
      easing: 'easeOutQuart',
    }, 0)
    .add({
      targets: '.hero-anim',
      opacity:    [0, 1],
      translateY: [28, 0],
      duration:   800,
      delay:      anime.stagger(120),
      easing:     'easeOutExpo',
    }, 150);
  /* El título (#h-title) usa CSS puro — no necesita JS */

  /* Inicia typewriter después de que el badge y el h1 terminan */
  setTimeout(startTypewriter, 1800);
}


/* ============================================
   TYPEWRITER
   ============================================ */
function startTypewriter() {
  const textEl   = document.getElementById('typewriter-text');
  const cursor   = document.querySelector('.typewriter-cursor');
  if (!textEl) return;

  const phrases = [
    'Depilación láser, extensiones de pestañas, faciales y modelado corporal.',
    'Más de 500 mujeres en San Francisco del Rincón ya lo vivieron.',
    'Reserva tu cita hoy — resultados visibles desde la primera sesión.'
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let speed     = 44;

  if (cursor) cursor.classList.add('visible');

  function tick() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      textEl.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      speed = 44;
      if (charIdx === current.length) {
        speed    = 2600;
        deleting = true;
      }
    } else {
      textEl.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      speed = 20;
      if (charIdx === 0) {
        deleting  = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        speed     = 380;
      }
    }
    setTimeout(tick, speed);
  }

  tick();
}


/* ============================================
   CONTADORES
   ============================================ */
function animateCounters() {
  if (typeof anime === 'undefined') return;
  document.querySelectorAll('.metric-num').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '+';
    if (isNaN(target)) return;
    const obj = { val: 0 };
    anime({
      targets: obj, val: target, duration: 2000, easing: 'easeOutExpo',
      update: () => { el.textContent = Math.round(obj.val) + suffix; }
    });
  });
}


/* ============================================
   SCROLL REVEAL
   ============================================ */
(function () {
  const els = document.querySelectorAll(
    '.section-header, .service-card, .benefit-item, .process-step, .logistics-item'
  );
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
  els.forEach(el => obs.observe(el));
})();


/* ============================================
   REVEAL — blockquote
   ============================================ */
(function () {
  const bq = document.querySelector('.visual-highlight blockquote');
  if (!bq) return;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { bq.classList.add('in-view'); }
  }, { threshold: 0.3 }).observe(bq);
})();


/* PARALLAX HERO (scroll) — eliminado: imagen fija */


/* ============================================
   PARALLAX ORBS HERO (mouse)
   ============================================ */
(function () {
  const hero = document.getElementById('inicio');
  const orbs = document.querySelectorAll('.atm-orb');
  if (!hero || !orbs.length) return;
  const speeds = [0.018, -0.025, 0.012, -0.015, 0.022];
  const cur = Array.from(orbs).map(() => ({ x:0, y:0 }));
  const tgt = Array.from(orbs).map(() => ({ x:0, y:0 }));

  hero.addEventListener('mousemove', e => {
    const r  = hero.getBoundingClientRect();
    const mx = e.clientX - r.left - r.width  / 2;
    const my = e.clientY - r.top  - r.height / 2;
    speeds.forEach((s, i) => { tgt[i].x = mx * s; tgt[i].y = my * s; });
  }, { passive: true });

  (function lerp() {
    orbs.forEach((orb, i) => {
      cur[i].x += (tgt[i].x - cur[i].x) * 0.06;
      cur[i].y += (tgt[i].y - cur[i].y) * 0.06;
      orb.style.marginLeft = cur[i].x.toFixed(2) + 'px';
      orb.style.marginTop  = cur[i].y.toFixed(2) + 'px';
    });
    requestAnimationFrame(lerp);
  })();
})();


/* ============================================
   HOVER 3D tarjetas
   ============================================ */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top  - r.height/2) / (r.height/2)) * -4;
    const ry = ((e.clientX - r.left - r.width /2) / (r.width /2)) *  4;
    card.style.transform  = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
    card.style.transition = 'transform 0.08s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform  = 'none';
    card.style.transition = 'transform 0.6s ease';
  });
});


/* ============================================
   SMOOTH SCROLL
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = document.getElementById('navbar')?.offsetHeight || 72;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
});


/* ============================================
   FORMULARIO → WhatsApp
   ============================================ */
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn      = form.querySelector('button[type="submit"]');
    const nombre   = form.querySelector('input[type="text"]')?.value.trim()  || '';
    const telefono = form.querySelector('input[type="tel"]')?.value.trim()   || '';
    const servicio = form.querySelector('select')?.value                      || '';
    const mensaje  = form.querySelector('textarea')?.value.trim()            || '';
    let texto = `Hola Faciem, me contacto desde su página web 👋\n\n`;
    if (nombre)   texto += `👤 *Nombre:* ${nombre}\n`;
    if (telefono) texto += `📞 *Teléfono:* ${telefono}\n`;
    if (servicio) texto += `💆 *Tratamiento:* ${servicio}\n`;
    if (mensaje)  texto += `\n💬 *Mensaje:* ${mensaje}`;
    const url = `https://wa.me/524767284895?text=${encodeURIComponent(texto)}`;
    btn.textContent = 'Abriendo WhatsApp…';
    btn.disabled = true;
    if (typeof anime !== 'undefined') {
      anime({ targets: btn, scale: [1, 1.04, 1], duration: 400, easing: 'easeOutBack',
        complete: () => { window.open(url, '_blank'); setTimeout(() => { form.reset(); btn.textContent='Enviar por WhatsApp'; btn.disabled=false; }, 1800); }
      });
    } else {
      window.open(url, '_blank');
      setTimeout(() => { form.reset(); btn.textContent='Enviar por WhatsApp'; btn.disabled=false; }, 1800);
    }
  });
})();


/* ============================================
   SCROLL INDICATOR — fade
   ============================================ */
(function () {
  const ind = document.querySelector('.scroll-indicator')?.parentElement;
  if (!ind) return;
  window.addEventListener('scroll', () => {
    ind.style.opacity = Math.max(0, 1 - window.scrollY / 200);
  }, { passive: true });
})();


/* ============================================
   SCROLL PROGRESS BAR
   ============================================ */
(function () {
  const bar = document.getElementById('scroll-prog');
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    bar.style.width = Math.min((window.scrollY / max) * 100, 100) + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
})();


/* ============================================
   CURSOR GLOW
   ============================================ */
(function () {
  const glow = document.getElementById('cursor-glow');
  if (!glow || window.matchMedia('(hover: none)').matches) return;
  let mx = 0, my = 0, cx = -9999, cy = -9999;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });

  (function lerpGlow() {
    cx += (mx - cx) * 0.07;
    cy += (my - cy) * 0.07;
    glow.style.left = cx.toFixed(1) + 'px';
    glow.style.top  = cy.toFixed(1) + 'px';
    requestAnimationFrame(lerpGlow);
  })();
})();


/* ============================================
   MAGNETIC BUTTONS
   ============================================ */
(function () {
  document.querySelectorAll('.btn-magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width  / 2) * 0.16;
      const y = (e.clientY - r.top  - r.height / 2) * 0.16;
      btn.style.transform  = `translate(${x}px, ${y}px)`;
      btn.style.transition = 'transform 0.12s ease';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform  = '';
      btn.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
  });
})();


/* ============================================
   SERVICE CARD — radial mouse-glow
   ============================================ */
(function () {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width  * 100).toFixed(1) + '%');
      card.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 100).toFixed(1) + '%');
    });
  });
})();


/* ============================================
   SECTION-LIGHT — logistics item hover transition
   ============================================ */
(function () {
  const items = document.querySelectorAll('.section-light .logistics-item, .section-light .benefit-item');
  items.forEach(el => {
    el.addEventListener('mouseenter', () => {
      el.style.transition = 'box-shadow 0.3s ease, border-color 0.3s ease, transform 0.3s var(--easeOut)';
    });
  });
})();
