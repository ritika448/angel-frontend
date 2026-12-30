// Visual celebration helpers: petal bursts, click sparkles, cover motes, and .ics calendar invites.

const FLOWER_SHAPES = ['✿', '❀', '✾', '✦', '♥'];
const FLOWER_COLORS = ['#d8789a', '#b28a48', '#c96f8b', '#dca7a3', '#b97675'];

/**
 * Drops a cascade of soft flowers & golden sparkles across the viewport.
 */
export function launchPetalRain(reduceMotion = false, count = 36) {
  const flowerRain = document.createElement('div');
  flowerRain.className = 'petal-rain';
  flowerRain.setAttribute('aria-hidden', 'true');

  const total = reduceMotion ? Math.min(10, count) : count;
  for (let index = 0; index < total; index += 1) {
    const flower = document.createElement('span');
    flower.className = 'petal-rain__flower';
    flower.textContent = FLOWER_SHAPES[index % FLOWER_SHAPES.length];
    flower.style.color = FLOWER_COLORS[index % FLOWER_COLORS.length];
    flower.style.setProperty('--left', `${Math.random() * 100}%`);
    flower.style.setProperty('--size', `${13 + Math.random() * 18}px`);
    flower.style.setProperty('--delay', `${Math.random() * (reduceMotion ? 0.2 : 1.1)}s`);
    flower.style.setProperty('--duration', `${reduceMotion ? 1.1 : 2.3 + Math.random() * 2}s`);
    flower.style.setProperty('--drift', `${-95 + Math.random() * 190}px`);
    flower.style.setProperty('--spin', `${-260 + Math.random() * 520}deg`);
    flowerRain.append(flower);
  }

  document.body.append(flowerRain);
  window.setTimeout(() => flowerRain.remove(), reduceMotion ? 1600 : 5200);
}

/**
 * Emits a tiny poetic sparkle burst at pointer coordinates.
 */
export function burstSparklesAt(x, y, reduceMotion = false) {
  if (reduceMotion) return;
  const glyphs = ['✦', '✧', '♥', '✿'];
  const container = document.createElement('div');
  container.className = 'sparkle-burst';
  container.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < 7; i += 1) {
    const mote = document.createElement('span');
    const angle = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.5;
    const distance = 22 + Math.random() * 34;
    mote.className = 'sparkle-burst__mote';
    mote.textContent = glyphs[i % glyphs.length];
    mote.style.left = `${x}px`;
    mote.style.top = `${y}px`;
    mote.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
    mote.style.setProperty('--ty', `${Math.sin(angle) * distance - 12}px`);
    mote.style.color = i % 2 === 0 ? '#b28a48' : '#d94f7d';
    container.append(mote);
  }

  document.body.append(container);
  window.setTimeout(() => container.remove(), 800);
}

/**
 * Populates subtle floating golden dust motes on the welcome cover.
 */
export function populateWelcomeMotes(container, reduceMotion = false) {
  if (!container || reduceMotion) return;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 22; i += 1) {
    const mote = document.createElement('span');
    mote.className = 'welcome-cover__mote';
    mote.style.left = `${Math.random() * 100}%`;
    mote.style.top = `${Math.random() * 100}%`;
    mote.style.setProperty('--mote-size', `${2 + Math.random() * 4}px`);
    mote.style.setProperty('--mote-duration', `${5 + Math.random() * 6}s`);
    mote.style.setProperty('--mote-delay', `${-Math.random() * 6}s`);
    fragment.append(mote);
  }
  container.append(fragment);
}

/**
 * Generates and downloads an .ics calendar event file for 17 June 2027.
 */
export function downloadEngagementIcs() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Akshay and Vanshika//Engagement Celebration//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:akshay-vanshika-20270617@celebration',
    'DTSTAMP:20260418T000000Z',
    'DTSTART;VALUE=DATE:20270617',
    'DTEND;VALUE=DATE:20270618',
    'SUMMARY:Akshay & Vanshika — Engagement Day',
    'DESCRIPTION:Celebrating the engagement of Akshay and Vanshika on Vanshika\'s birthday. Venue & timing details shared personally with your invitation.',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Akshay-Vanshika-Engagement-17June2027.ics';
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Adds smooth 3D perspective tilt + specular sheen (--mx, --my) on pointer-fine devices.
 */
export function attach3DTilt(selector, { maxTilt = 6, lift = 4, reduceMotion = false } = {}) {
  if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return;

  document.querySelectorAll(selector).forEach((el) => {
    el.classList.add('has-3d-tilt');
    el.addEventListener('pointermove', (event) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * maxTilt * 2;
      const ry = (px - 0.5) * maxTilt * 2;
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      el.style.transform = `perspective(950px) translate3d(0, ${-lift}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });

    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

/**
 * Lightweight 3D-depth drifting rose petals & champagne stardust canvas for .celebration.
 */
export function startAmbientCelebrationCanvas(container, reduceMotion = false) {
  if (!container || reduceMotion) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'celebration__ambient';
  canvas.setAttribute('aria-hidden', 'true');
  container.prepend(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const count = window.innerWidth < 620 ? 22 : 36;

  const motes = Array.from({ length: count }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    z: 0.4 + Math.random() * 0.9,
    size: i % 3 === 0 ? 5 + Math.random() * 5 : 2 + Math.random() * 3,
    isPetal: i % 3 === 0,
    speedY: -(0.00018 + Math.random() * 0.00032),
    swayAmp: 0.012 + Math.random() * 0.02,
    swaySpeed: 0.6 + Math.random() * 1.1,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.02,
    alpha: 0.22 + Math.random() * 0.38,
  }));

  const resize = () => {
    const rect = container.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  let rafId = 0;
  let start = performance.now();

  const draw = (now) => {
    rafId = requestAnimationFrame(draw);
    const t = (now - start) * 0.001;
    ctx.clearRect(0, 0, width, height);

    for (const m of motes) {
      m.y += m.speedY * m.z;
      m.rot += m.rotSpeed;
      if (m.y < -0.05) {
        m.y = 1.05;
        m.x = Math.random();
      }
      const px = (m.x + Math.sin(t * m.swaySpeed + m.phase) * m.swayAmp) * width;
      const py = m.y * height;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(m.rot);
      ctx.globalAlpha = m.alpha;

      if (m.isPetal) {
        ctx.scale(1, 0.72 + Math.sin(t * 1.5 + m.phase) * 0.28);
        ctx.fillStyle = '#dca7a3';
        ctx.beginPath();
        ctx.ellipse(0, 0, m.size, m.size * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, m.size * 2.2);
        grad.addColorStop(0, 'rgba(198, 161, 91, 0.85)');
        grad.addColorStop(1, 'rgba(198, 161, 91, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, m.size * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  };

  rafId = requestAnimationFrame(draw);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(rafId);
    else {
      start = performance.now();
      rafId = requestAnimationFrame(draw);
    }
  });
}
