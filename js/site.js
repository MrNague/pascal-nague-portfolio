(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const tpl = $('#socials');
  $$('[data-socials]').forEach(el => el.append(tpl.content.cloneNode(true)));

  // header border once scrolled
  const header = $('.header');
  const onScroll = () => header.classList.toggle('is-stuck', scrollY > 8);
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // mobile menu with focus trap
  const menu = $('#menu'), openBtn = $('.header .burger');
  const setMenu = open => {
    menu.hidden = !open; openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  openBtn.addEventListener('click', () => { setMenu(true); $('ol a', menu).focus(); });
  $('[data-close]', menu).addEventListener('click', () => { setMenu(false); openBtn.focus(); });
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  menu.addEventListener('keydown', e => {
    if (e.key === 'Escape') { setMenu(false); openBtn.focus(); return; }
    if (e.key !== 'Tab') return;
    const f = $$('a,button', menu).filter(x => x.offsetParent);
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  });

  // project filters
  const fbtns = $$('.filters button');
  fbtns.forEach(b => b.addEventListener('click', () => {
    fbtns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const f = b.dataset.f;
    $$('#portfolio [data-cat]').forEach(p => { p.hidden = f !== 'all' && !p.dataset.cat.split(' ').includes(f); });
  }));

  // Keep the existing artwork until each original project slide is available.
  $('img[data-project-image]').forEach(img => {
    const candidate = new Image();
    candidate.onload = () => { img.src = candidate.src; };
    candidate.src = img.dataset.projectImage;
  });

  // active nav link
  const links = $$('.nav a');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(l => l.getAttribute('href') === '#' + e.target.id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
  }), {rootMargin:'-45% 0px -50% 0px'});
  $$('main section[id]').forEach(s => io.observe(s));

  // experience tabs
  const tabs = $$('.xp__tab');
  const select = t => {
    tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const k = {ArrowDown:1, ArrowRight:1, ArrowUp:-1, ArrowLeft:-1}[e.key];
      if (!k) return; e.preventDefault();
      const n = tabs[(i + k + tabs.length) % tabs.length]; select(n); n.focus();
    });
  });

  // Skills: native horizontal scrolling, with optional automatic motion.
  const scroller = $('#skills-scroll'), controls = $('.skill-controls');
  if (scroller && controls) {
    const prev = $('[data-skill-prev]', controls), next = $('[data-skill-next]', controls);
    const toggle = $('[data-skill-auto]', controls);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let auto = !reduced.matches, visible = false, hovered = false, direction = 1;
    let raf = 0, last = 0, position = scroller.scrollLeft, drag = null;
    const max = () => Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    const updateButtons = () => {
      prev.disabled = scroller.scrollLeft <= 1;
      next.disabled = scroller.scrollLeft >= max() - 1;
      toggle.disabled = max() <= 1;
      toggle.setAttribute('aria-pressed', String(auto && max() > 1));
    };
    const stopFrame = () => { if (raf) cancelAnimationFrame(raf); raf = 0; last = 0; };
    const tick = time => {
      raf = 0;
      if (!auto || !visible || hovered || document.hidden || max() <= 1) return;
      if (!last) { last = time; position = scroller.scrollLeft; }
      const elapsed = Math.min(time - last, 50); last = time;
      const limit = max();
      position += direction * elapsed * 0.035;
      if (position >= limit) { position = limit; direction = -1; }
      else if (position <= 0) { position = 0; direction = 1; }
      scroller.scrollLeft = position;
      raf = requestAnimationFrame(tick);
    };
    const sync = () => {
      updateButtons();
      if (auto && visible && !hovered && !document.hidden && max() > 1) {
        if (!raf) raf = requestAnimationFrame(tick);
      } else stopFrame();
    };
    const setAuto = value => { auto = value; stopFrame(); sync(); };
    const move = sign => {
      setAuto(false);
      scroller.scrollBy({left:sign * Math.max(112, Math.floor(scroller.clientWidth * .65)), behavior:reduced.matches ? 'instant' : 'smooth'});
    };
    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    toggle.addEventListener('click', () => setAuto(!auto));
    scroller.addEventListener('scroll', updateButtons, {passive:true});
    scroller.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hovered = true; sync(); } });
    scroller.addEventListener('pointerleave', () => { hovered = false; sync(); });
    scroller.addEventListener('focusin', () => setAuto(false));
    scroller.addEventListener('wheel', e => { if (e.deltaX || e.shiftKey) setAuto(false); }, {passive:true});
    scroller.addEventListener('keydown', e => {
      if (!['ArrowLeft','ArrowRight','Home','End','PageUp','PageDown'].includes(e.key)) return;
      e.preventDefault(); setAuto(false);
      if (e.key === 'Home' || e.key === 'End') scroller.scrollTo({left:e.key === 'Home' ? 0 : max(), behavior:reduced.matches ? 'instant' : 'smooth'});
      else move(['ArrowLeft','PageUp'].includes(e.key) ? -1 : 1);
    });
    scroller.addEventListener('pointerdown', e => {
      setAuto(false);
      if (e.pointerType !== 'mouse' || e.button !== 0 || max() <= 1) return;
      drag = {id:e.pointerId, x:e.clientX, left:scroller.scrollLeft};
      scroller.classList.add('is-dragging');
      scroller.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    scroller.addEventListener('pointermove', e => {
      if (drag && drag.id === e.pointerId) scroller.scrollLeft = drag.left - (e.clientX - drag.x);
    });
    const finishDrag = e => {
      if (!drag || drag.id !== e.pointerId) return;
      drag = null; scroller.classList.remove('is-dragging');
      if (scroller.hasPointerCapture(e.pointerId)) scroller.releasePointerCapture(e.pointerId);
    };
    ['pointerup','pointercancel','lostpointercapture'].forEach(event => scroller.addEventListener(event, finishDrag));
    scroller.addEventListener('dragstart', e => e.preventDefault());
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }).observe(scroller);
    if ('ResizeObserver' in window) new ResizeObserver(sync).observe(scroller);
    else addEventListener('resize', sync);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', e => { if (e.matches) setAuto(false); });
    controls.hidden = false; sync();
  }

  // skills: tiles push away from the cursor
  const zone = $('[data-repel]');
  if (zone && matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    const items = $$('.tile__in', zone), R = 140, MAX = 34;
    let px = 0, py = 0, raf = 0;
    const frame = () => {
      raf = 0;
      items.forEach(el => {
        if (el.matches(':hover')) { el.style.transform = ''; return; }
        const r = el.getBoundingClientRect();
        if (r.right < 0 || r.left > innerWidth) return;
        const dx = r.left + r.width / 2 - px, dy = r.top + r.height / 2 - py, d = Math.hypot(dx, dy);
        if (d < R) { const k = (1 - d / R) * MAX / (d || 1); el.style.transform = `translate(${dx * k}px, ${dy * k}px)`; }
        else if (el.style.transform) el.style.transform = '';
      });
    };
    zone.addEventListener('pointermove', e => { if (zone.classList.contains('is-dragging')) { items.forEach(el => el.style.transform = ''); return; } px = e.clientX; py = e.clientY; raf ||= requestAnimationFrame(frame); });
    zone.addEventListener('pointerleave', () => items.forEach(el => el.style.transform = ''));
  }
})();

// Language switcher: English is in the HTML, js/i18n.js holds German and French.
(() => {
  const dict = window.I18N || {};
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const texts = [], blocks = [], attrs = [];
  const ATTRS = ['aria-label', 'alt', 'placeholder'];

  // Remember the English source once.
  document.querySelectorAll('[data-t]').forEach(el => blocks.push([el, norm(el.innerHTML)]));
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.parentElement.closest('script,style,template,svg,[data-t]') || !norm(n.nodeValue)
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  for (let n; (n = walker.nextNode());) {
    const v = n.nodeValue, m = v.match(/^(\s*)([\s\S]*?)(\s*)$/);
    texts.push([n, norm(v), m[1], m[3]]);
  }
  document.querySelectorAll(ATTRS.map(a => `[${a}]`).join(',')).forEach(el => {
    if (el.closest('.lang')) return; // language names stay in their own language
    ATTRS.forEach(a => el.hasAttribute(a) && attrs.push([el, a, el.getAttribute(a)]));
  });
  const metas = [...document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]')];
  const metaEn = metas.map(m => m.content);
  const LOCALE = {en: 'en_US', de: 'de_DE', fr: 'fr_FR'};

  const apply = lang => {
    if (!LOCALE[lang]) lang = 'en';
    const d = dict[lang] || {}, t = s => d[s] ?? s;
    document.documentElement.lang = lang;
    blocks.forEach(([el, en]) => { el.innerHTML = t(en); });
    texts.forEach(([n, en, a, b]) => { n.nodeValue = a + t(en) + b; });
    attrs.forEach(([el, a, en]) => el.setAttribute(a, t(en)));
    metas.forEach((m, i) => { m.content = lang === 'en' ? metaEn[i] : (d['meta.description'] || metaEn[i]); });
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', LOCALE[lang]);
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    // Propagate the language only through internal page URLs; no browser storage.
    document.querySelectorAll('a[href^="./"]').forEach(a => {
      const url = new URL(a.getAttribute('href'), location.href);
      if (url.origin !== location.origin || !url.pathname.endsWith('.html')) return;
      url.searchParams.set('lang', lang);
      a.href = url.href;
    });
    document.querySelectorAll('a[data-page-link]').forEach(a => {
      const url = new URL(a.href); url.searchParams.set('lang', lang); a.href = url.href;
    });
  };

  document.querySelectorAll('a[href^="./"]').forEach(a => { if (new URL(a.getAttribute('href'), location.href).pathname.endsWith('.html')) a.dataset.pageLink = ''; });
  let start = new URLSearchParams(location.search).get('lang');
  if (!LOCALE[start]) start = (navigator.language || 'en').slice(0, 2).toLowerCase();
  apply(start);
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
    const lang = b.dataset.lang;
    const url = new URL(location.href); url.searchParams.set('lang', lang);
    history.replaceState(null, '', url.href); apply(lang);
  }));
})();
