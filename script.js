// Builds just enough marquee rows to cover the viewport. Motion is pure CSS (transform on the
// compositor): no requestAnimationFrame, no scroll/resize-driven animation.
(() => {
  const root = document.documentElement;
  const marquee = document.querySelector('.marquee');
  const UNIT = 'Let Kings Doom\u2002LKD\u2002';
  const SPEED = 32; // px per second
  let built = { width: 0, rows: 0 };

  function build() {
    const width = window.innerWidth;
    marquee.textContent = '';

    // Measure once: one row, one unit of text.
    const first = document.createElement('div');
    first.className = 'row';
    const probe = document.createElement('div');
    probe.className = 'track';
    probe.textContent = UNIT;
    first.appendChild(probe);
    marquee.appendChild(first);
    const unitW = probe.getBoundingClientRect().width || 400;
    const rowH = first.offsetHeight || 80;

    // Half of a track is at least one viewport wide; -50% then loops with no gap.
    const repeats = Math.ceil(width / unitW) + 1;
    const half = repeats * unitW;
    const text = UNIT.repeat(repeats * 2);
    const rows = Math.ceil(window.innerHeight / rowH) + 1;

    const frag = document.createDocumentFragment();
    for (let i = 0; i < rows; i++) {
      const row = i ? first.cloneNode(true) : first;
      const track = row.firstChild;
      const d = half / (SPEED * (1 + (i % 3) * 0.15));
      track.textContent = text;
      track.style.setProperty('--d', d.toFixed(2) + 's');
      track.style.setProperty('--o', '-' + ((i * 7.3) % d).toFixed(2) + 's'); // stagger rows
      if (i) frag.appendChild(row);
    }
    marquee.appendChild(frag);
    built = { width, rows };
  }

  // Rebuild only when the screen grew past what is built; shrinking or mobile toolbar changes do nothing.
  let timer;
  window.addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const rowH = marquee.firstChild.offsetHeight || 80;
      if (window.innerWidth > built.width || Math.ceil(window.innerHeight / rowH) + 1 > built.rows) build();
    }, 250);
  }, { passive: true });

  // Stop animating while the tab is hidden.
  document.addEventListener('visibilitychange', () => {
    root.classList.toggle('is-hidden', document.hidden);
  });

  build();
})();
