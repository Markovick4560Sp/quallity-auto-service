/* Quallity Auto Service | v3 */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  /* ---------- título: palavras de blur para nítido ---------- */
  const h = $('#heroTitle');
  const wrapWords = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
          const s = document.createElement('span'); s.className = 'w'; s.textContent = p; frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) wrapWords(n);
    });
  };
  wrapWords(h);
  $$('.w', h).forEach((w, i) => (w.style.transitionDelay = 0.2 + i * 0.08 + 's'));
  // fotos do fundo: duplica cada fileira para o loop infinito
  $$('.hb-track').forEach((t) => [...t.children].forEach((c) => t.appendChild(c.cloneNode())));

  /* ---------- loader ---------- */
  const startHero = () => { $('.hero').classList.add('ready'); h.classList.add('in'); };
  const loader = $('#loader'), bar = $('#ldBar'), pct = $('#ldPct');
  if (reduce || !loader) { if (loader) loader.remove(); startHero(); }
  else {
    document.body.classList.add('loading');
    let shown = 0, loaded = false; const t0 = performance.now();
    addEventListener('load', () => (loaded = true));
    setTimeout(() => (loaded = true), 4500);
    const tick = (t) => {
      const target = loaded ? 100 : Math.min(90, ((t - t0) / 1400) * 90);
      shown += (target - shown) * 0.12; if (target - shown < 0.5) shown = target;
      bar.style.width = shown + '%'; pct.textContent = Math.round(shown) + '%';
      if (shown >= 100 && t - t0 > 1300) {
        loader.classList.add('done'); document.body.classList.remove('loading');
        setTimeout(startHero, 350); setTimeout(() => loader.remove(), 1300);
      } else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- header, progresso, menu ---------- */
  const header = $('#header'), prog = $('#progress');
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('scrolled', y > 50);
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });
  $$('a', nav).forEach((a) => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));

  // link ativo
  const secs = $$('main section[id]');
  const navObs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) $$('a', nav).forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => navObs.observe(s));

  /* ---------- smooth scroll nas âncoras ---------- */
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href'); const t = id === '#inicio' ? document.body : $(id);
    if (!t) return; e.preventDefault();
    const top = id === '#inicio' ? 0 : t.getBoundingClientRect().top + scrollY - 70;
    scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- aberto agora (fuso de São Luís) ---------- */
  const TZ = 'America/Fortaleza';
  const hours = { 0: null, 1: [8, 17], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: null };
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: TZ }));
  const day = now.getDay(), hr = now.getHours() + now.getMinutes() / 60, today = hours[day];
  const st = $('#openStatus'), sub = $('#openSub');
  if (today && hr >= today[0] && hr < today[1]) {
    st.classList.add('open'); st.lastElementChild.textContent = 'Aberto agora';
    sub.textContent = `Hoje até as ${today[1]}h`;
  } else {
    st.classList.add('closed'); st.lastElementChild.textContent = 'Fechado agora';
    let d = day, n = 0; do { d = (d + 1) % 7; n++; } while (!hours[d] && n < 7);
    const names = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
    sub.textContent = today && hr < today[0] ? `Abre hoje às ${today[0]}h` : `Abre ${n === 1 ? 'amanhã' : names[d]} às ${hours[d][0]}h`;
  }
  const li = $(`#hoursList li[data-day="${day}"]`); if (li) li.classList.add('today');
  $('#year').textContent = now.getFullYear();

  /* ---------- spotlight no grid ---------- */
  $$('.hero, .cta-tile').forEach((el) => {
    if (!fine) return;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      el.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    });
  });

  /* ---------- botões magnéticos ---------- */
  if (fine && !reduce) $$('.magnetic').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener('pointerleave', () => (b.style.transform = ''));
  });

  /* ---------- reveal + contadores ---------- */
  const fmt = (n, f) => (f ? n.toLocaleString('pt-BR') : String(n));
  const count = (el) => {
    const to = +el.dataset.to, f = el.dataset.format, t0 = performance.now(), dur = 1600;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(Math.round(to * e), f);
      if (p < 1) requestAnimationFrame(tick);
    };
    reduce ? (el.textContent = fmt(to, f)) : requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('.count', e.target).forEach(count);
    io.unobserve(e.target);
  }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------- parallax nas fotos ---------- */
  const par = $$('.parallax');
  if (!reduce && par.length) {
    let ticking = false;
    const run = () => {
      par.forEach((img) => {
        const r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const c = r.top + r.height / 2 - innerHeight / 2;
        img.style.transform = `translateY(${(-c * (+img.dataset.speed || 0.05)).toFixed(1)}px)`;
      });
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }

  /* ---------- acordeão de serviços ---------- */
  const items = $$('.acc-item'), svcImg = $('#svcImg'), svcCap = $('#svcCap');
  items.forEach((it) => {
    const img = document.createElement('img');
    img.className = 'acc-img'; img.src = it.dataset.img; img.alt = it.dataset.alt; img.loading = 'lazy';
    $('.acc-inner', it).prepend(img);
    $('.acc-btn', it).addEventListener('click', () => {
      const wasOpen = it.classList.contains('open');
      items.forEach((o) => { o.classList.remove('open'); $('.acc-btn', o).setAttribute('aria-expanded', 'false'); });
      if (wasOpen) return;
      it.classList.add('open'); $('.acc-btn', it).setAttribute('aria-expanded', 'true');
      if (svcImg.getAttribute('src') !== it.dataset.img) {
        svcImg.classList.add('swap');
        setTimeout(() => {
          svcImg.src = it.dataset.img; svcImg.alt = it.dataset.alt;
          svcCap.textContent = `${$('.acc-n', it).textContent} · ${$('.acc-t', it).textContent}`;
          const show = () => svcImg.classList.remove('swap');
          svcImg.complete ? requestAnimationFrame(show) : (svcImg.onload = show);
        }, 280);
      }
    });
  });

  /* ---------- lightbox FLIP ---------- */
  const lb = $('#lb'), cap = $('#lbCap'), gItems = $$('.ig-item');
  let cur = -1, clone = null;
  const target = (img) => {
    const ar = img.naturalWidth / img.naturalHeight || 0.64;
    const mw = innerWidth * 0.88, mh = innerHeight * 0.8;
    let w = mw, hh = w / ar; if (hh > mh) { hh = mh; w = hh * ar; }
    return { left: (innerWidth - w) / 2, top: (innerHeight - hh) / 2, width: w, height: hh };
  };
  const place = (el, r) => Object.assign(el.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  const openLb = (i) => {
    cur = i; const src = $('img', gItems[i]);
    clone = src.cloneNode(); clone.className = 'lb-img'; clone.removeAttribute('loading');
    clone.style.transition = 'none'; place(clone, src.getBoundingClientRect());
    lb.appendChild(clone); src.style.visibility = 'hidden';
    lb.classList.add('on'); lb.setAttribute('aria-hidden', 'false'); cap.textContent = src.alt;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => requestAnimationFrame(() => { clone.style.transition = ''; clone.style.objectFit = 'contain'; place(clone, target(src)); }));
  };
  const closeLb = () => {
    if (!clone) return;
    const src = $('img', gItems[cur]), c = clone; clone = null;
    c.style.objectFit = 'cover'; place(c, src.getBoundingClientRect());
    lb.classList.remove('on'); lb.setAttribute('aria-hidden', 'true');
    setTimeout(() => { c.remove(); src.style.visibility = ''; document.body.style.overflow = ''; }, 600);
  };
  const go = (d) => {
    if (!clone) return;
    $('img', gItems[cur]).style.visibility = '';
    cur = (cur + d + gItems.length) % gItems.length;
    const src = $('img', gItems[cur]); src.style.visibility = 'hidden';
    clone.style.opacity = 0;
    setTimeout(() => { clone.src = src.src; clone.alt = src.alt; cap.textContent = src.alt; place(clone, target(src)); clone.style.opacity = 1; }, 220);
  };
  gItems.forEach((b, i) => b.addEventListener('click', () => openLb(i)));
  $('.lb-close').addEventListener('click', closeLb);
  $('.lb-prev').addEventListener('click', () => go(-1));
  $('.lb-next').addEventListener('click', () => go(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  addEventListener('resize', () => { if (clone) place(clone, target($('img', gItems[cur]))); });

  /* ---------- stories ---------- */
  const stories = [
    { t: 'Funilaria', imgs: ['funilaria.jpg', 'sw4-antes-depois.jpg', 'pintura-preparo.jpg'] },
    { t: 'Pintura', imgs: ['pintura-preparo.jpg', 'corolla-traseira.jpg', 'jeep-renegade.jpg'] },
    { t: 'Faróis', imgs: ['farol-revitalizacao.jpg', 'hilux-branca.jpg'] },
    { t: 'Entregas', imgs: ['mercedes-classe-a.jpg', 'ram-preta.jpg', 'virtus.jpg', 'corolla.jpg'] },
  ];
  const story = $('#story'), sImg = $('#storyImg'), bars = $('#storyBars'), sTitle = $('#storyTitle');
  let sI = 0, fI = 0, sT0 = 0, sRaf = 0, paused = false, pausedAt = 0;
  const DUR = 4000;
  const showFrame = () => {
    const s = stories[sI];
    sImg.src = 'assets/img/' + s.imgs[fI]; sImg.alt = s.t; sTitle.textContent = s.t;
    bars.innerHTML = s.imgs.map((_, i) => `<span><i style="width:${i < fI ? 100 : 0}%"></i></span>`).join('');
    sT0 = performance.now();
  };
  const stepStory = (d) => {
    fI += d;
    if (fI >= stories[sI].imgs.length) { sI++; fI = 0; if (sI >= stories.length) return closeStory(); }
    if (fI < 0) { if (sI > 0) { sI--; fI = stories[sI].imgs.length - 1; } else fI = 0; }
    showFrame();
  };
  const loop = (t) => {
    if (!paused) {
      const p = Math.min(1, (t - sT0) / DUR);
      const bar = bars.children[fI]; if (bar) bar.firstChild.style.width = p * 100 + '%';
      if (p >= 1) stepStory(1);
    }
    if (story.classList.contains('on')) sRaf = requestAnimationFrame(loop);
  };
  const openStory = (i) => {
    sI = i; fI = 0; showFrame(); story.classList.add('on'); story.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; cancelAnimationFrame(sRaf); sRaf = requestAnimationFrame(loop);
  };
  function closeStory() { story.classList.remove('on'); story.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; cancelAnimationFrame(sRaf); }
  $$('.hl').forEach((b) => b.addEventListener('click', () => openStory(+b.dataset.story)));
  $('.story-close').addEventListener('click', closeStory);
  $('.story-tap.next').addEventListener('click', () => stepStory(1));
  $('.story-tap.prev').addEventListener('click', () => stepStory(-1));
  const box = $('.story-box');
  box.addEventListener('pointerdown', (e) => { if (e.target.closest('.story-close')) return; paused = true; pausedAt = performance.now(); });
  const resume = () => { if (paused) { sT0 += performance.now() - pausedAt; paused = false; } };
  box.addEventListener('pointerup', resume); box.addEventListener('pointerleave', resume);
  story.addEventListener('click', (e) => { if (e.target === story) closeStory(); });

  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeLb(); if (story.classList.contains('on')) closeStory(); }
    if (clone && e.key === 'ArrowRight') go(1);
    if (clone && e.key === 'ArrowLeft') go(-1);
  });

  /* ---------- avaliações: duplica para loop infinito ---------- */
  const track = $('#revTrack');
  [...track.children].forEach((c) => { const d = c.cloneNode(true); d.setAttribute('aria-hidden', 'true'); track.appendChild(d); });

  /* ---------- formulário para WhatsApp ---------- */
  const form = $('#form'), btn = $('#fBtn');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    $$('[required]', form).forEach((f) => {
      const bad = !f.value.trim(); f.parentElement.classList.toggle('err', bad);
      if (bad) { ok = false; f.parentElement.classList.remove('shake'); void f.offsetWidth; f.parentElement.classList.add('shake'); }
    });
    if (!ok) return;
    const msg = `Olá, Quallity! Vim pelo site.\n\n*Nome:* ${form.nome.value}\n*Veículo:* ${form.carro.value}\n*Serviço:* ${form.servico.value}` + (form.msg.value.trim() ? `\n*Detalhes:* ${form.msg.value}` : '');
    btn.classList.add('done');
    setTimeout(() => { window.open('https://wa.me/5598987238933?text=' + encodeURIComponent(msg), '_blank', 'noopener'); }, 500);
    setTimeout(() => { btn.classList.remove('done'); form.reset(); }, 2600);
  });
  $$('[required]', form).forEach((f) => f.addEventListener('input', () => f.parentElement.classList.remove('err')));
})();
