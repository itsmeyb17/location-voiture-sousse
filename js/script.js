/* ==========================================================================
   Location de Voiture à Sousse — script.js
   Aucune dépendance : JavaScript natif + Web Animations API.
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- Configuration ---------- */
  const WHATSAPP_NUMBER = '21624881588';           // +216 24 881 588
  const AGENCY_EMAIL = 'locationvoituresousse@gmail.com';

  /* Catalogue : source unique dans js/vehicles.js (window.VEHICLES) */
  const VEHICLES = (window.VEHICLES || []).map((v) => ({ ...v, tag: v.year ? `${v.brand} · ${v.year}` : v.brand }));
  if (!VEHICLES.length) { console.error('vehicles.js introuvable : catalogue vide.'); return; }

  /* ---------- Utilitaires ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => reduceMq.matches;
  const EASE = 'cubic-bezier(.22, 1, .36, 1)';
  const waUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  /* ==========================================================================
     1. Écran de chargement
     ========================================================================== */
  const loader = $('#loader');
  let loaderDone = false;
  const loadStart = performance.now();

  function finishLoader() {
    if (loaderDone) return;
    loaderDone = true;
    const minDuration = reduced() ? 0 : 1500;
    const wait = Math.max(0, minDuration - (performance.now() - loadStart));
    setTimeout(() => {
      document.body.classList.add('is-loaded');
      if (loader) {
        loader.classList.add('is-done');
        setTimeout(() => loader.remove(), 900);
      }
    }, wait);
  }
  if (document.readyState === 'complete') finishLoader();
  else window.addEventListener('load', finishLoader, { once: true });
  setTimeout(finishLoader, 4500); // filet de sécurité : jamais d'écran bloqué

  /* ==========================================================================
     2. En-tête, menu mobile, lien actif
     ========================================================================== */
  const header = $('#header');
  const burger = $('#burger');
  const nav = $('#nav');

  const onScrollHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  window.matchMedia('(min-width: 981px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  // Scrollspy
  const navLinks = $$('.nav__link');
  const spyTargets = navLinks.map((l) => $(l.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((l) => l.classList.toggle('is-current', l.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    spyTargets.forEach((t) => spy.observe(t));
  }

  /* ==========================================================================
     3. Révélations au scroll
     ========================================================================== */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduced()) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); obs.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ==========================================================================
     4. Parallaxe (hero) + halo qui suit le curseur sur les cartes
     ========================================================================== */
  const parallaxEls = $$('[data-parallax]');
  let ticking = false;
  function updateParallax() {
    ticking = false;
    if (reduced()) return;
    const y = window.scrollY;
    if (y > window.innerHeight * 1.2) return;
    parallaxEls.forEach((el) => {
      const k = parseFloat(el.dataset.parallax) || 0.2;
      el.style.transform = `translate3d(0, ${(y * k).toFixed(1)}px, 0)`;
    });
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(updateParallax); } }, { passive: true });

  $$('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  /* ==========================================================================
     5. SHOWROOM INTERACTIF
        Entrées / sorties directionnelles avec transform + Web Animations API
     ========================================================================== */
  const stage = $('#stage');
  const streak = $('.stage__streak', stage);
  const ghostsWrap = $('.stage__ghosts', stage);

  // Génération du showroom à partir du catalogue (le markup statique n'est qu'un repli sans JavaScript)
  $$('[data-static]', stage).forEach((n) => n.remove());
  const mk = (tag, cls, attrs = {}) => { const n = document.createElement(tag); if (cls) n.className = cls; Object.entries(attrs).forEach(([k, val]) => n.setAttribute(k, val)); return n; };
  VEHICLES.forEach((v, i) => {
    const g = mk('span', 'ghost' + (i === 0 ? ' is-active' : ''), { 'data-i': i });
    g.textContent = v.ghost;
    ghostsWrap.appendChild(g);

    const fig = mk('figure', 'car' + (i === 0 ? ' is-active' : ''), { 'data-i': i });
    const im = mk('img', '', { src: v.images[0].src, width: 1200, height: 620, alt: v.images[0].alt, decoding: 'async' });
    fig.append(im, mk('span', 'car__shadow', { 'aria-hidden': 'true' }));
    stage.insertBefore(fig, streak);
  });

  const thumbsWrap = $('#thumbs');
  thumbsWrap.textContent = '';
  VEHICLES.forEach((v, i) => {
    const b = mk('button', 'thumb' + (i === 0 ? ' is-active' : ''), { type: 'button', 'data-i': i, 'aria-label': v.label });
    if (i === 0) b.setAttribute('aria-current', 'true');
    const im = mk('img', '', { src: v.images[0].thumb, width: 480, height: 248, alt: '', loading: 'lazy', decoding: 'async' });
    const sp = mk('span');
    const sm = mk('small'); sm.textContent = String(i + 1).padStart(2, '0');
    const nm = mk('b', 'tn'); nm.textContent = v.short;
    sp.append(sm, nm);
    b.append(im, sp);
    thumbsWrap.appendChild(b);
  });
  const barsWrap = $('#bars');
  barsWrap.textContent = '';
  VEHICLES.forEach((_, i) => barsWrap.appendChild(mk('i', i === 0 ? 'is-active' : '')));
  $('#counterTotal').textContent = String(VEHICLES.length).padStart(2, '0');

  // Précharge les autres visuels quand le navigateur est au repos (transitions sans à-coup)
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1200));
  idle(() => VEHICLES.forEach((v) => v.images.forEach((m) => { const p = new Image(); p.src = m.src; })));

  const carEls = $$('.car', stage);
  const ghostEls = $$('.ghost', stage);
  const thumbs = $$('.thumb');
  const bars = $$('.bars i');
  const infoEls = () => $$('[data-info]');
  const counterCur = $('#counterCur');
  const infoNum = $('#infoNum');
  const live = $('#stageLive');
  const specsEl = $('#specs');

  let current = 0;
  let busy = false;
  let queued = null;   // { next, dir }

  /** Applique une animation (ou un simple fondu si l'utilisateur préfère moins de mouvement). */
  function animate(el, frames, opts) {
    if (reduced()) {
      const first = frames[0].opacity ?? 1;
      const last = frames[frames.length - 1].opacity ?? 1;
      return el.animate([{ opacity: first }, { opacity: last }], { duration: 220, fill: 'forwards' });
    }
    return el.animate(frames, { fill: 'forwards', easing: EASE, ...opts });
  }

  const settle = (anim) => anim.finished.catch(() => {});

  function tilesFor(v) {
    if (v.sheet) {
      return [['i-gear', 'Boîte', v.gearbox], ['i-car', 'Moteur', v.engine], ['i-check', 'Places', v.seats], ['i-calendar', 'Disponibilité', v.availability]];
    }
    // Fiche non communiquée : on n'affiche que ce qui figure dans l'intitulé du véhicule
    return [['i-car', 'Version', v.versionName], ['i-gear', 'Moteur', v.engine], ['i-check', 'Fiche technique', 'Sur demande'], ['i-calendar', 'Disponibilité', 'Nous consulter']];
  }

  function fillInfo(v) {
    $$('[data-bind]').forEach((el) => {
      const key = el.dataset.bind;
      if (key in v) el.textContent = v[key];
    });
    specsEl.textContent = '';
    tilesFor(v).forEach(([icon, label, value]) => {
      const li = mk('li', 'spec', { 'data-info': '' });
      li.innerHTML = `<svg class="i"><use href="#${icon}"/></svg>`;
      const sm = mk('small'); sm.textContent = label;
      const st = mk('strong'); st.textContent = value;
      li.append(sm, st);
      specsEl.appendChild(li);
    });
  }

  function updateControls(index) {
    const num = String(index + 1).padStart(2, '0');
    stage.dataset.active = String(index);
    stage.dataset.glow = String(index % 2);
    thumbs.forEach((t, i) => {
      t.classList.toggle('is-active', i === index);
      if (i === index) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    });
    bars.forEach((b, i) => b.classList.toggle('is-active', i === index));
    counterCur.textContent = num;
    infoNum.textContent = num;
    live.textContent = `${VEHICLES[index].label} affiché.`;
    // Rail de vignettes (mobile / tablette) : garde la vignette active visible
    const t = thumbs[index];
    if (t && thumbsWrap.scrollWidth > thumbsWrap.clientWidth + 2) {
      thumbsWrap.scrollTo({ left: t.offsetLeft - (thumbsWrap.clientWidth - t.offsetWidth) / 2, behavior: reduced() ? 'auto' : 'smooth' });
    }
  }

  async function swapInfo(v, sign) {
    if (reduced()) { fillInfo(v); return; }
    const outs = infoEls().map((el, i) => el.animate(
      [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: `translateX(${-sign * 26}px)` }],
      { duration: 280, delay: i * 25, easing: 'ease-in', fill: 'forwards' }
    ));
    await Promise.all(outs.map(settle));
    fillInfo(v);
    const ins = infoEls().map((el, i) => el.animate(
      [{ opacity: 0, transform: `translateX(${sign * 40}px)` }, { opacity: 1, transform: 'translateX(0)' }],
      { duration: 760, delay: i * 70, easing: EASE, fill: 'forwards' }
    ));
    await Promise.all(ins.map(settle));
    outs.forEach((a) => a.cancel());
    ins.forEach((a) => a.cancel());
  }

  async function goTo(next, dir) {
    const n = VEHICLES.length;
    next = ((next % n) + n) % n;
    if (busy) { queued = { next, dir }; return; }
    if (next === current) return;
    busy = true;

    const prev = current;
    // Règle de direction : un véhicule d'index plus petit arrive par la GAUCHE, un plus grand par la DROITE
    // (le 01 entre par la gauche, le 02 par la droite). Les flèches imposent leur sens, même au bouclage.
    const from = dir || (next < prev ? 'left' : 'right');
    const sign = from === 'left' ? -1 : 1;

    const inCar = carEls[next], outCar = carEls[prev];
    const inGhost = ghostEls[next], outGhost = ghostEls[prev];
    inCar.classList.add('is-entering');
    inGhost.classList.add('is-entering');

    current = next;
    updateControls(next);

    const T = 1150;
    const anims = [];

    // Voiture entrante : glisse depuis le bord, se redresse, gagne en netteté
    anims.push(animate(inCar, [
      { transform: `translate3d(${sign * 125}%, 0, 0) scale(.78) skewX(${-sign * 9}deg)`, opacity: 0, filter: 'blur(10px)' },
      { transform: 'translate3d(0, 0, 0) scale(1) skewX(0deg)', opacity: 1, filter: 'blur(0px)' }
    ], { duration: T }));

    // Voiture sortante : part vers le côté opposé
    anims.push(animate(outCar, [
      { transform: 'translate3d(0, 0, 0) scale(1) skewX(0deg)', opacity: 1, filter: 'blur(0px)' },
      { transform: `translate3d(${-sign * 125}%, 0, 0) scale(.84) skewX(${sign * 9}deg)`, opacity: 0, filter: 'blur(9px)' }
    ], { duration: T * 0.82, easing: 'cubic-bezier(.65, 0, .35, 1)' }));

    // Grand nom en filigrane : parallaxe (plus lent que la voiture)
    anims.push(animate(inGhost, [
      { transform: `translate3d(${sign * 46}%, 0, 0)`, opacity: 0 },
      { transform: 'translate3d(0, 0, 0)', opacity: 1 }
    ], { duration: T + 350 }));
    anims.push(animate(outGhost, [
      { transform: 'translate3d(0, 0, 0)', opacity: 1 },
      { transform: `translate3d(${-sign * 46}%, 0, 0)`, opacity: 0 }
    ], { duration: T * 0.9, easing: 'cubic-bezier(.65, 0, .35, 1)' }));

    // Trait de lumière qui balaie la scène dans le sens du mouvement
    if (!reduced() && streak) {
      anims.push(streak.animate([
        { transform: `translate3d(${sign > 0 ? 190 : -110}%, 0, 0) skewX(-18deg)`, opacity: 0 },
        { opacity: 1, offset: 0.35 },
        { transform: `translate3d(${sign > 0 ? -110 : 190}%, 0, 0) skewX(-18deg)`, opacity: 0 }
      ], { duration: T, easing: 'cubic-bezier(.45, 0, .2, 1)', fill: 'forwards' }));
    }

    // Textes et spécifications
    const infoDone = swapInfo(VEHICLES[next], sign);

    await Promise.all([...anims.map(settle), infoDone]);

    // Validation de l'état final puis nettoyage des animations
    outCar.classList.remove('is-active');
    outGhost.classList.remove('is-active');
    inCar.classList.remove('is-entering');
    inCar.classList.add('is-active');
    inGhost.classList.remove('is-entering');
    inGhost.classList.add('is-active');
    anims.forEach((a) => a.cancel());

    busy = false;
    syncBookingPreview();
    if (queued) {
      const q = queued; queued = null;
      if (q.next !== current) goTo(q.next, q.dir);
    }
  }

  // Contrôles : flèches, vignettes, clavier, glissement tactile
  const base = () => (queued ? queued.next : current);
  const prevCar = () => goTo(base() - 1, 'left');
  const nextCar = () => goTo(base() + 1, 'right');
  $('#prevCar').addEventListener('click', prevCar);
  $('#nextCar').addEventListener('click', nextCar);
  thumbs.forEach((t) => t.addEventListener('click', () => goTo(Number(t.dataset.i))));

  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); prevCar(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); nextCar(); }
  });

  let startX = null, startY = null;
  stage.addEventListener('pointerdown', (e) => { if (e.target.closest('.stage-arrow')) return; startX = e.clientX; startY = e.clientY; });
  stage.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    startX = startY = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) (dx < 0 ? nextCar : prevCar)();
  });
  stage.addEventListener('pointercancel', () => { startX = startY = null; });

  // Parallaxe douce au survol (souris uniquement)
  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || reduced()) return;
    const r = stage.getBoundingClientRect();
    stage.style.setProperty('--px', (((e.clientX - r.left) / r.width) - 0.5).toFixed(3));
    stage.style.setProperty('--py', (((e.clientY - r.top) / r.height) - 0.5).toFixed(3));
  });
  stage.addEventListener('pointerleave', () => { stage.style.setProperty('--px', 0); stage.style.setProperty('--py', 0); });

  /* ==========================================================================
     6. Fiche véhicule (<dialog>)
     ========================================================================== */
  const dialog = $('#vehicleDialog');
  let lastFocus = null;

  const vdImg = $('#vd-img');
  const vdGallery = $('#vd-gallery');
  const vdSheet = $('#vd-sheet');

  function showDialogPhoto(v, k, animateIt) {
    const m = v.images[k];
    vdImg.src = m.src;
    vdImg.alt = m.alt;
    $$('button', vdGallery).forEach((b, j) => { b.classList.toggle('is-active', j === k); b.setAttribute('aria-pressed', String(j === k)); });
    if (animateIt && !reduced()) vdImg.animate([{ opacity: 0, transform: 'translateX(40px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: EASE });
  }

  function renderSheet(v) {
    vdSheet.textContent = '';
    if (!v.sheet) {
      const box = mk('div', 'sheet__ask');
      const t = mk('p'); t.innerHTML = '<strong>Fiche technique détaillée</strong> communiquée sur demande.';
      const a = mk('a', 'btn btn--ghost', { target: '_blank', rel: 'noopener', href: waUrl(`Bonjour, pouvez-vous m'envoyer la fiche technique de la ${v.label} ?`) });
      a.innerHTML = '<svg class="i"><use href="#i-whatsapp"/></svg><span>Demander la fiche technique</span>';
      box.append(t, a);
      vdSheet.appendChild(box);
      return;
    }
    const h = mk('h4', 'sheet__title'); h.textContent = 'Fiche technique';
    const grid = mk('div', 'sheet__grid');
    v.sheet.forEach((sec) => {
      const box = mk('section', 'sheet__sec');
      const t = mk('h5'); t.textContent = sec.title; box.appendChild(t);
      if (sec.rows) {
        const dl = mk('dl');
        sec.rows.forEach(([k, val]) => { const d = mk('div'); const dt = mk('dt'); dt.textContent = k; const dd = mk('dd'); dd.textContent = val; d.append(dt, dd); dl.appendChild(d); });
        box.appendChild(dl);
      } else {
        const ul = mk('ul');
        sec.items.forEach((it) => { const li = mk('li'); li.textContent = it; ul.appendChild(li); });
        box.appendChild(ul);
      }
      grid.appendChild(box);
    });
    vdSheet.append(h, grid);
    if (v.sheetNote) { const n = mk('p', 'sheet__note'); n.textContent = v.sheetNote; vdSheet.appendChild(n); }
  }

  function openDialog() {
    const v = VEHICLES[current];
    vdGallery.textContent = '';
    vdGallery.hidden = v.images.length < 2;
    if (v.images.length > 1) {
      v.images.forEach((m, k) => {
        const b = mk('button', '', { type: 'button', 'aria-label': `Photo ${k + 1} sur ${v.images.length}` });
        b.appendChild(mk('img', '', { src: m.thumb, alt: '', width: 480, height: 248 }));
        b.addEventListener('click', () => showDialogPhoto(v, k, true));
        vdGallery.appendChild(b);
      });
    }
    showDialogPhoto(v, 0, false);
    $('#vd-title').textContent = v.title;
    const dl = [['Version', v.trim]];
    if (v.gearbox) dl.push(['Boîte', v.gearbox]);
    if (v.year) dl.push(['Modèle', v.year]);
    dl.push(['Moteur', v.engine]);
    const dlEl = $('#vd-dl'); dlEl.textContent = '';
    dl.forEach(([k, val]) => { const d = mk('div'); const dt = mk('dt'); dt.textContent = k; const dd = mk('dd'); dd.textContent = val; d.append(dt, dd); dlEl.appendChild(d); });
    $('#vd-desc').textContent = v.desc;
    renderSheet(v);
    $('#vd-wa').href = waUrl(`Bonjour, je souhaite des informations sur la ${v.label}.`);
    lastFocus = document.activeElement;
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    $('.vdialog__inner', dialog).scrollTop = 0;
    document.body.classList.add('no-scroll');
  }
  function closeDialog() {
    if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
    document.body.classList.remove('no-scroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  dialog.addEventListener('close', () => document.body.classList.remove('no-scroll'));
  dialog.addEventListener('click', (e) => { if (e.target === dialog) closeDialog(); });
  $('#closeDialog').addEventListener('click', closeDialog);
  $('#openDetails').addEventListener('click', openDialog);

  function goToBooking(vehicleId) {
    const select = $('#b-vehicle');
    select.value = vehicleId;
    clearError(select);
    syncBookingPreview(true);
    const target = $('#reservation');
    target.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    setTimeout(() => select.focus({ preventScroll: true }), reduced() ? 0 : 700);
  }
  $('#askCar').addEventListener('click', () => goToBooking(VEHICLES[current].id));
  $('#vd-ask').addEventListener('click', () => { const id = VEHICLES[current].id; closeDialog(); goToBooking(id); });

  /* ==========================================================================
     7. Formulaire de réservation (→ WhatsApp)
     ========================================================================== */
  const bookingForm = $('#bookingForm');
  const bookingStatus = $('#bookingStatus');
  let bookingChannel = 'whatsapp';
  $$('button[type="submit"]', bookingForm).forEach((b) => b.addEventListener('click', () => { bookingChannel = b.dataset.channel; }));
  const preview = $('#bookingPreview');
  const startInput = $('#b-start');
  VEHICLES.forEach((v) => { const o = document.createElement('option'); o.value = v.id; o.textContent = v.label; $('#b-vehicle').appendChild(o); });
  const endInput = $('#b-end');

  // Dates minimales = aujourd'hui (heure locale)
  const pad = (n) => String(n).padStart(2, '0');
  const todayStr = (() => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; })();
  startInput.min = todayStr;
  endInput.min = todayStr;
  startInput.addEventListener('change', () => {
    endInput.min = startInput.value || todayStr;
    if (endInput.value && startInput.value && endInput.value < startInput.value) endInput.value = '';
  });

  function syncBookingPreview(force) {
    const id = $('#b-vehicle').value || VEHICLES[current].id;
    const v = VEHICLES.find((x) => x.id === id) || VEHICLES[0];
    if (!preview || (!force && preview.dataset.id === v.id)) return;
    const apply = () => { preview.src = v.images[0].src; preview.dataset.id = v.id; preview.classList.remove('is-swapping'); };
    if (reduced() || !preview.dataset.id) { apply(); return; }
    preview.classList.add('is-swapping');
    setTimeout(apply, 280);
  }
  $('#b-vehicle').addEventListener('change', () => syncBookingPreview(true));
  preview.dataset.id = 'picanto';

  // Gestion des erreurs
  function errEl(field) { return document.getElementById(`${field.id}-err`); }
  function setError(field, msg) {
    field.setAttribute('aria-invalid', 'true');
    const e = errEl(field);
    if (e) { e.textContent = msg; field.setAttribute('aria-describedby', e.id); }
  }
  function clearError(field) {
    field.removeAttribute('aria-invalid');
    const e = errEl(field);
    if (e) e.textContent = '';
  }
  $$('.field input, .field select, .field textarea').forEach((f) => {
    f.addEventListener('input', () => clearError(f));
    f.addEventListener('change', () => clearError(f));
  });

  const clearAllErrors = () => $$('[aria-invalid]', bookingForm).forEach(clearError);
  const phoneOk = (v) => {
    const digits = v.replace(/\D/g, '');
    return /^\+?[0-9\s().-]+$/.test(v.trim()) && digits.length >= 8 && digits.length <= 15;
  };
  const formatDate = (iso) => { const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; };
  const clean = (s) => s.replace(/\s+/g, ' ').trim();

  function showStatus(el, html, isError) {
    el.innerHTML = html;
    el.classList.toggle('is-error', !!isError);
  }

  function buildBookingMessage(data) {
    const lines = [
      'Bonjour,',
      '',
      'Je souhaite effectuer une demande de réservation :',
      '',
      `*Véhicule :* ${data.vehicle}`,
      `*Nom :* ${data.name}`,
      `*Téléphone :* ${data.phone}`,
      `*Prise en charge :* ${data.start}`,
      `*Retour :* ${data.end}`,
      `*Lieu de prise en charge :* ${data.place}`
    ];
    if (data.message) lines.push(`*Message :* ${data.message}`);
    lines.push('', 'Pouvez-vous me confirmer la disponibilité et le tarif ? Merci.');
    return lines.join('\n');
  }

  /* E-mail via Gmail (aucun serveur, aucun envoi automatique) :
     ouvre la fenêtre de rédaction Gmail dans un nouvel onglet, avec destinataire, objet et message pré-remplis.
     Le client relit puis clique lui-même sur « Envoyer » dans Gmail.
     Repli : si le navigateur bloque l'onglet, on bascule sur un lien standard mailto:. */
  const MISSING = '[à compléter]';
  const gmailUrl = (subject, body) =>
    'https://mail.google.com/mail/?view=cm&fs=1' +
    `&to=${encodeURIComponent(AGENCY_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailtoUrl = (subject, body) =>
    `mailto:${AGENCY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  /** Ouvre Gmail ; renvoie { gmail, mailto, opened }. */
  function openGmailCompose(subject, body) {
    const gmail = gmailUrl(subject, body);
    const mailto = mailtoUrl(subject, body);
    let w = null;
    try { w = window.open(gmail, '_blank'); } catch (_) { w = null; }
    if (w) { try { w.opener = null; } catch (_) { /* sécurité : coupe le lien avec cette page */ } }
    else { window.location.href = mailto; }   // onglet bloqué → application e-mail par défaut
    return { gmail, mailto, opened: !!w };
  }

  function emailStatus(res) {
    return (res.opened
      ? 'Gmail s\'ouvre dans un nouvel onglet avec votre message. <strong>Relisez-le puis cliquez sur « Envoyer » dans Gmail</strong> pour le transmettre. '
      : 'Votre application e-mail s\'ouvre avec votre message. ') +
      `Gmail ne s'ouvre pas ? <a href="${res.gmail}" target="_blank" rel="noopener">Ouvrir Gmail</a> ou <a href="${res.mailto}">utiliser votre application e-mail</a>.`;
  }

  function buildBookingEmail(d) {
    const subject = `Demande de location – ${d.vehicle.label}`;
    const body = [
      'Bonjour,',
      '',
      'Je souhaite effectuer une demande de location pour le véhicule suivant :',
      '',
      `Véhicule : ${d.vehicle.label}`,
      `Date de prise en charge : ${d.start ? formatDate(d.start) : MISSING}`,
      `Date de retour : ${d.end ? formatDate(d.end) : MISSING}`,
      `Lieu de prise en charge : ${d.place || MISSING}`,
      '',
      'Mes coordonnées :',
      `Nom complet : ${d.name || MISSING}`,
      `Téléphone : ${d.phone || MISSING}`,
      `E-mail : ${d.email || MISSING}`,
      '',
      `Message / demandes particulières : ${d.message || 'Aucun'}`,
      '',
      'Pouvez-vous me confirmer la disponibilité et le tarif ? Merci d\'avance.',
      '',
      'Cordialement,',
      d.name || MISSING
    ].join('\n');
    return { subject, body };
  }

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = bookingForm.elements;
    const errors = [];
    const fail = (field, msg) => { setError(field, msg); errors.push(field); };
    $$('.field [aria-invalid]', bookingForm).forEach(clearError);
    showStatus(bookingStatus, '', false);

    const name = clean(f.name.value), phone = clean(f.phone.value), place = clean(f.place.value);
    const vehicle = VEHICLES.find((v) => v.id === f.vehicle.value);
    const start = f.start.value, end = f.end.value;

    if (name.length < 2) fail(f.name, 'Veuillez indiquer votre nom complet.');
    if (!phone) fail(f.phone, 'Veuillez indiquer votre numéro de téléphone.');
    else if (!phoneOk(phone)) fail(f.phone, 'Numéro invalide : saisissez 8 à 15 chiffres (ex. +216 24 881 588).');
    const custEmail = clean(f.email.value);
    if (custEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(custEmail)) fail(f.email, 'Adresse e-mail invalide (ex. nom@exemple.com).');
    if (!vehicle) fail(f.vehicle, 'Veuillez choisir un véhicule.');
    if (!start) fail(f.start, 'Veuillez choisir la date de prise en charge.');
    else if (start < todayStr) fail(f.start, 'La date de prise en charge ne peut pas être passée.');
    if (!end) fail(f.end, 'Veuillez choisir la date de retour.');
    else if (start && end < start) fail(f.end, 'La date de retour doit être après la prise en charge.');
    if (place.length < 2) fail(f.place, 'Veuillez indiquer le lieu de prise en charge.');

    if (errors.length) {
      errors[0].focus();
      showStatus(bookingStatus, 'Merci de corriger les champs indiqués avant d\'envoyer votre demande.', true);
      return;
    }

    const message = buildBookingMessage({
      vehicle: vehicle.label, name, phone, place,
      start: formatDate(start), end: formatDate(end), message: clean(f.message.value)
    });
    if (bookingChannel === 'email') {
      const mail = buildBookingEmail({ vehicle, name, phone, email: clean(f.email.value), place, start, end, message: clean(f.message.value) });
      showStatus(bookingStatus, emailStatus(openGmailCompose(mail.subject, mail.body)), false);
      return;
    }
    const url = waUrl(message);
    const win = window.open(url, '_blank', 'noopener');
    if (!win) window.location.href = url;

    showStatus(bookingStatus,
      'Votre demande est prête : WhatsApp s\'ouvre avec votre message. Appuyez sur « Envoyer » dans WhatsApp pour la transmettre. ' +
      'Ce n\'est <strong>pas une réservation confirmée</strong> : l\'agence vous répondra. ' +
      `<a href="${url}" target="_blank" rel="noopener">WhatsApp ne s'ouvre pas ? Cliquez ici.</a>`, false);
  });

  /* ==========================================================================
     8. Formulaire de contact (→ WhatsApp ou e-mail)
     ========================================================================== */
  const contactForm = $('#contactForm');
  const contactStatus = $('#contactStatus');
  let contactChannel = 'whatsapp';
  $$('button[type="submit"]', contactForm).forEach((b) => b.addEventListener('click', () => { contactChannel = b.dataset.channel; }));

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = contactForm.elements;
    const errors = [];
    const fail = (field, msg) => { setError(field, msg); errors.push(field); };
    $$('.field [aria-invalid]', contactForm).forEach(clearError);
    showStatus(contactStatus, '', false);

    const name = clean(f.name.value), phone = clean(f.phone.value), msg = f.message.value.trim();
    if (name.length < 2) fail(f.name, 'Veuillez indiquer votre nom.');
    if (!phone) fail(f.phone, 'Veuillez indiquer votre numéro de téléphone.');
    else if (!phoneOk(phone)) fail(f.phone, 'Numéro invalide : saisissez 8 à 15 chiffres.');
    if (msg.length < 3) fail(f.message, 'Veuillez écrire votre message.');
    if (errors.length) { errors[0].focus(); return; }

    const text = `Bonjour,\n\n${msg}\n\n*Nom :* ${name}\n*Téléphone :* ${phone}`;
    if (contactChannel === 'email') {
      const plain = text.replace(/\*/g, '');
      showStatus(contactStatus, emailStatus(openGmailCompose('Demande d\'information – Location de voiture à Sousse', plain)), false);
    } else {
      const url = waUrl(text);
      const win = window.open(url, '_blank', 'noopener');
      if (!win) window.location.href = url;
      showStatus(contactStatus, `WhatsApp s'ouvre avec votre message. <a href="${url}" target="_blank" rel="noopener">WhatsApp ne s'ouvre pas ? Cliquez ici.</a>`, false);
    }
  });

  /* ==========================================================================
     9. Divers
     ========================================================================== */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // État initial cohérent
  fillInfo(VEHICLES[0]);
  updateControls(0);
  live.textContent = '';
})();
