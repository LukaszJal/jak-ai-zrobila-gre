(function () {
  const stage = document.getElementById('stage');
  const slides = [...document.querySelectorAll('.slide')];
  const $count = document.getElementById('count');
  const $bar = document.querySelector('#progress i');
  let cur = -1;

  // skalowanie sceny 1920x1080 do okna
  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  }
  addEventListener('resize', fit); fit();

  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === cur) return;
    if (cur >= 0) slides[cur].classList.remove('active');
    cur = i;
    const el = slides[cur];
    // restart animacji przy ponownym wejściu
    void el.offsetWidth;
    el.classList.add('active');
    $count.textContent = `${cur + 1} / ${slides.length}`;
    $bar.style.width = `${((cur + 1) / slides.length) * 100}%`;
    history.replaceState(null, '', '#' + (cur + 1));
    onEnter(el);
  }

  function onEnter(el) {
    el.querySelectorAll('[data-count]').forEach(countUp);
    const term = el.querySelector('#term');
    if (term) typeTerm(term);
  }

  // liczniki
  function countUp(node) {
    const to = +node.dataset.count, t0 = performance.now(), dur = 1400, delay = 700;
    node.textContent = '0';
    const fmt = (n) => n.toLocaleString('pl-PL');
    function tick(t) {
      const p = Math.min(1, Math.max(0, (t - t0 - delay) / dur));
      node.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // terminal, który sam się „pisze”
  let termRun = 0;
  function typeTerm(pre) {
    const lines = JSON.parse(pre.dataset.lines);
    const run = ++termRun;
    pre.innerHTML = '';
    let li = 0;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await wait(700);
      for (const [text, cls] of lines) {
        if (run !== termRun) return;
        const span = document.createElement('span');
        span.className = cls; pre.appendChild(span);
        const cursor = document.createElement('span'); cursor.className = 'cur';
        if (cls === 'cmd') {
          for (let k = 0; k <= text.length; k++) {
            if (run !== termRun) return;
            span.textContent = text.slice(0, k); span.after(cursor);
            await wait(38 + Math.random() * 40);
          }
          await wait(380);
        } else {
          span.textContent = text; await wait(cls === 'ok' ? 420 : 260);
        }
        cursor.remove();
        pre.appendChild(document.createTextNode('\n'));
        li++;
      }
      const c = document.createElement('span'); c.className = 'cur'; pre.appendChild(c);
    })();
  }

  // prompty
  const tabs = document.getElementById('ptabs');
  const ptext = document.getElementById('ptext');
  const pstep = document.getElementById('pstep');
  const pcopy = document.getElementById('pcopy');
  let pi = 0;
  function showPrompt(i) {
    pi = i;
    [...tabs.children].forEach((b, k) => b.classList.toggle('on', k === i));
    ptext.textContent = PROMPTS[i].text;
    pstep.textContent = PROMPTS[i].step;
    ptext.classList.remove('swap'); void ptext.offsetWidth; ptext.classList.add('swap');
    ptext.scrollTop = 0;
  }
  PROMPTS.forEach((p, i) => {
    const b = document.createElement('button');
    b.textContent = p.tab;
    b.addEventListener('click', (e) => { e.stopPropagation(); showPrompt(i); });
    tabs.appendChild(b);
  });
  showPrompt(0);
  pcopy.addEventListener('click', async (e) => {
    e.stopPropagation();
    try { await navigator.clipboard.writeText(PROMPTS[pi].text); }
    catch { const r = document.createRange(); r.selectNodeContents(ptext); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand('copy'); s.removeAllRanges(); }
    pcopy.textContent = '✔ Skopiowano'; pcopy.classList.add('ok');
    setTimeout(() => { pcopy.textContent = '📋 Kopiuj'; pcopy.classList.remove('ok'); }, 1600);
  });

  // nawigacja
  const promptSlide = tabs.closest('.slide');
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    // na slajdzie z promptami strzałki góra/dół przełączają zakładki
    if (slides[cur] === promptSlide && (k === 'ArrowDown' || k === 'ArrowUp')) {
      e.preventDefault(); showPrompt((pi + (k === 'ArrowDown' ? 1 : PROMPTS.length - 1)) % PROMPTS.length); return;
    }
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); go(cur - 1); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1);
    else if (k === 'f' || k === 'F') toggleFs();
  });
  document.getElementById('next').onclick = () => go(cur + 1);
  document.getElementById('prev').onclick = () => go(cur - 1);
  document.getElementById('fs').onclick = toggleFs;
  function toggleFs() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }

  let tx = null;
  addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', (e) => {
    if (tx == null) return;
    const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
  });

  go(Math.max(0, (parseInt(location.hash.slice(1), 10) || 1) - 1));

  // śnieg
  const cv = document.getElementById('snow'), ctx = cv.getContext('2d');
  let W, H, flakes = [];
  function size() {
    W = cv.width = innerWidth * devicePixelRatio; H = cv.height = innerHeight * devicePixelRatio;
    const n = Math.round(innerWidth * innerHeight / 14000);
    flakes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 2.2 + .6) * devicePixelRatio, s: Math.random() * .6 + .25, w: Math.random() * Math.PI * 2 }));
  }
  addEventListener('resize', size); size();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    for (const f of flakes) {
      if (!still) { f.y += f.s * devicePixelRatio; f.w += .01; f.x += Math.sin(f.w) * .4 * devicePixelRatio; }
      if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
})();
