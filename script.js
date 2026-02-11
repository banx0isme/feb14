document.addEventListener('DOMContentLoaded', () => {
  const killBtn = document.getElementById('kill-btn');
  const agreeBtn = document.getElementById('agree-btn');
  const container = document.querySelector('.container');
  const successScreen = document.getElementById('success-screen');

  let reparented = false;

  function moveButton() {
    /* ── Step 1: reparent to <body> on first move ──
       This guarantees position:fixed is relative to the viewport,
       not to any parent with a CSS transform. */
    if (!reparented) {
      document.body.appendChild(killBtn);
      reparented = true;
    }

    /* ── Step 2: measure ACTUAL viewport (excludes scrollbars) ── */
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;

    /* ── Step 3: measure button size ── */
    const btnW = killBtn.offsetWidth || 200;
    const btnH = killBtn.offsetHeight || 50;

    /* ── Step 4: safe zone with 30px padding from every edge ── */
    const pad = 30;
    const minX = pad;
    const minY = pad;
    const maxX = Math.max(pad, vw - btnW - pad);
    const maxY = Math.max(pad, vh - btnH - pad);

    /* ── Step 5: random position, clamped ── */
    let x = Math.floor(Math.random() * (maxX - minX)) + minX;
    let y = Math.floor(Math.random() * (maxY - minY)) + minY;

    /* Double-safety clamp */
    x = Math.max(pad, Math.min(x, vw - btnW - pad));
    y = Math.max(pad, Math.min(y, vh - btnH - pad));

    /* ── Step 6: apply ── */
    killBtn.style.position = 'fixed';
    killBtn.style.left = x + 'px';
    killBtn.style.top = y + 'px';
    killBtn.style.zIndex = '9999';
    killBtn.style.margin = '0';
  }

  /* Instant jump on hover / touch / accidental click */
  killBtn.addEventListener('mouseover', moveButton);
  killBtn.addEventListener('touchstart', (e) => { e.preventDefault(); moveButton(); });
  killBtn.addEventListener('click', (e) => { e.preventDefault(); moveButton(); });

  /* ═══════ "Я согласна" → celebration ═══════ */
  agreeBtn.addEventListener('click', () => {
    container.style.display = 'none';
    killBtn.style.display = 'none';
    successScreen.classList.remove('hidden');
    launchConfetti();
  });

  function launchConfetti() {
    const duration = 5000;
    const end = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 200 };
    const rr = (a, b) => Math.random() * (b - a) + a;

    const iv = setInterval(() => {
      const left = end - Date.now();
      if (left <= 0) return clearInterval(iv);
      const n = 50 * (left / duration);
      confetti({ ...defaults, particleCount: n, origin: { x: rr(0.1, 0.3), y: rr(0.9, 1) } });
      confetti({ ...defaults, particleCount: n, origin: { x: rr(0.7, 0.9), y: rr(0.9, 1) } });
    }, 250);
  }
});
