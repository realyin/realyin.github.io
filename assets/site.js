// Interactions for the three demos. Text lives in the HTML so zh/en share this file.
(() => {
  // ---------- Scope Lineage: pick a target column, light up its path ----------
  const graph = document.querySelector('.graph');
  if (graph) {
    const lab = graph.closest('.lab');
    const svg = graph.querySelector('svg.edges');
    const edges = graph.dataset.edges.split(';').map(e => {
      const [pair, col] = e.split(':');
      const [from, to] = pair.split('>');
      return { from, to, col };
    });
    const node = id => graph.querySelector(`[data-id="${id}"]`);
    const paths = edges.map(() => {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      svg.appendChild(p);
      return p;
    });
    const draw = () => {
      const box = graph.getBoundingClientRect();
      edges.forEach((e, i) => {
        const a = node(e.from).getBoundingClientRect();
        const b = node(e.to).getBoundingClientRect();
        const x1 = a.right - box.left, y1 = a.top + a.height / 2 - box.top;
        const x2 = b.left - box.left, y2 = b.top + b.height / 2 - box.top;
        const dx = (x2 - x1) * 0.5;
        paths[i].setAttribute('d', `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`);
      });
    };
    const select = col => {
      lab.querySelectorAll('.pick button').forEach(b => b.setAttribute('aria-pressed', b.dataset.col === col));
      graph.querySelectorAll('.node').forEach(n => n.classList.toggle('on', n.dataset.cols.split(' ').includes(col)));
      edges.forEach((e, i) => paths[i].classList.toggle('on', e.col === col));
      lab.querySelectorAll('[data-for]').forEach(el => el.classList.toggle('show', el.dataset.for === col));
    };
    lab.querySelectorAll('.pick button').forEach(b => b.addEventListener('click', () => select(b.dataset.col)));
    select(lab.querySelector('.pick button').dataset.col);
    draw();
    new ResizeObserver(draw).observe(graph);
    document.fonts && document.fonts.ready.then(draw);
  }

  // ---------- generic tabs (ontology concept card) ----------
  document.querySelectorAll('[data-tabs]').forEach(box => {
    const show = name => {
      box.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === name));
      box.querySelectorAll('[data-pane]').forEach(p => p.hidden = p.dataset.pane !== name);
    };
    box.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => show(b.dataset.tab)));
    show(box.querySelector('[data-tab]').dataset.tab);
  });

  // ---------- 阅见: meaning / structure / ask ----------
  const reader = document.querySelector('.reader-stage');
  if (reader) {
    const setMode = mode => {
      reader.dataset.mode = mode;
      reader.querySelectorAll('.tools button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
      reader.querySelectorAll('.panel [data-for]').forEach(el => el.classList.toggle('show', el.dataset.for === mode));
    };
    reader.querySelectorAll('.tools button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
    reader.querySelectorAll('.cite').forEach(c => c.addEventListener('click', () => {
      const target = reader.querySelector(`[data-cite="${c.dataset.target}"]`);
      target.classList.remove('flash');
      void target.offsetWidth;
      target.classList.add('flash');
      if (window.matchMedia('(max-width: 960px)').matches) target.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }));
    setMode('read');
  }

  // ---------- 鲸醒: how long have you been scrolling? ----------
  const sim = document.querySelector('.sim');
  if (sim) {
    const range = sim.querySelector('input[type=range]');
    const night = sim.querySelector('.night input');
    const out = sim.querySelector('output .n');
    const bars = sim.querySelectorAll('.ladder i');
    const lines = sim.querySelectorAll('.her [data-level]');
    const update = () => {
      const m = +range.value;
      const start = night.checked ? 5 : 20;     // 23:00–6:00 only 5 minutes
      const level = m < start ? 0 : Math.min(4, 1 + Math.floor((m - start) / 5));
      out.textContent = m;
      bars.forEach((b, i) => b.classList.toggle('on', i < level));
      lines.forEach(l => l.hidden = +l.dataset.level !== level);
      range.setAttribute('aria-valuetext', `${m}`);
    };
    range.addEventListener('input', update);
    night.addEventListener('change', update);
    update();
  }
})();
