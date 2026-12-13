// Builds enough marquee rows and repeats to cover any screen with no gaps.
(() => {
  const marquee = document.querySelector('.marquee');
  const PHRASE = '<span>Let Kings Doom</span><span>LKD</span>';
  const SPEED = 32; // pixels per second

  function build() {
    marquee.innerHTML = '<div class="row"><div class="track"><div class="group"></div></div></div>';
    const row = marquee.firstElementChild;
    const group = row.querySelector('.group');
    group.innerHTML = PHRASE;

    const unit = group.getBoundingClientRect().width || 400;
    // Each half of the track must be wider than the screen for a seamless loop.
    const repeats = Math.ceil(window.innerWidth / unit) + 1;
    group.innerHTML = PHRASE.repeat(repeats);
    const width = group.getBoundingClientRect().width;

    const track = row.firstElementChild;
    track.appendChild(group.cloneNode(true));

    const height = Math.max(window.innerHeight, window.screen.height);
    const count = Math.ceil(height / row.offsetHeight) + 1;

    for (let i = 0; i < count; i++) {
      const copy = i ? marquee.appendChild(row.cloneNode(true)) : row;
      const duration = width / (SPEED * (1 + (i % 3) * 0.15));
      const t = copy.firstElementChild;
      t.style.setProperty('--duration', `${duration}s`);
      t.style.animationDelay = `${-((i * 7.3) % duration)}s`; // stagger the rows
    }
  }

  // Rebuild only on width changes, so mobile toolbars don't restart the motion.
  let lastWidth = window.innerWidth;
  let timer;
  window.addEventListener('resize', () => {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(build, 200);
  });

  build();
  document.fonts?.ready.then(build);
})();
