import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './styles/enhancements.css';
import { enhanceCuteSelect } from './utils/cuteSelect.js';
import {
  applyLanguage,
  DEFAULT_WISHES_BY_LANG,
  PHOTO_CAPTIONS,
  TRANSLATIONS,
} from './utils/i18n.js';
import {
  isAmbientChimePlaying,
  playCelebrationChord,
  startAmbientChime,
  stopAmbientChime,
} from './utils/ambientAudio.js';
import {
  attach3DTilt,
  burstSparklesAt,
  downloadEngagementIcs,
  launchPetalRain,
  populateWelcomeMotes,
  startAmbientCelebrationCanvas,
} from './utils/effects.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

const scrollToTopImmediate = () => {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  window.__engagementLenis?.scrollTo(0, { immediate: true });
};

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in private browsing modes.
  }
}

let currentLang = readStorage('av-lang', 'en') === 'hi' ? 'hi' : 'en';

/* 1. Welcome cover & wax seal opening */
const welcomeCover = document.querySelector('.welcome-cover');
const welcomeFrame = document.querySelector('.welcome-cover__frame');
if (welcomeCover) {
  document.documentElement.classList.add('welcome-locked');
  if (window.location.hash) {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }
  scrollToTopImmediate();
  window.addEventListener('load', scrollToTopImmediate, { once: true });
}
populateWelcomeMotes(document.querySelector('.welcome-cover__motes'), reduceMotion);

if (welcomeCover && welcomeFrame && finePointer && !reduceMotion) {
  welcomeCover.addEventListener('pointermove', (event) => {
    const rect = welcomeCover.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    welcomeFrame.style.transform = `perspective(1100px) rotateY(${nx * 4.5}deg) rotateX(${-ny * 4.5}deg)`;
  });
  welcomeCover.addEventListener('pointerleave', () => {
    welcomeFrame.style.transform = '';
  });
}

welcomeCover?.querySelector('.welcome-cover__open')?.addEventListener('click', () => {
  welcomeCover.classList.add('is-opening');
  launchPetalRain(reduceMotion, 40);
  playCelebrationChord();
  if (startAmbientChime()) syncAudioButton(true);
  document.body.classList.remove('welcome-locked');
  document.documentElement.classList.remove('welcome-locked');
  scrollToTopImmediate();
  window.setTimeout(() => welcomeCover.remove(), reduceMotion ? 0 : 950);
});

/* 2. Ambient chime toggle */
const audioToggle = document.querySelector('.audio-toggle');
const audioLabel = audioToggle?.querySelector('.audio-toggle__label');
const syncAudioButton = (playing) => {
  if (!audioToggle || !audioLabel) return;
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  audioToggle.classList.toggle('is-playing', playing);
  audioToggle.setAttribute('aria-pressed', String(playing));
  audioLabel.textContent = playing ? t.chimeOn : t.chimeOff;
};
audioToggle?.addEventListener('click', () => {
  if (isAmbientChimePlaying()) {
    stopAmbientChime();
    syncAudioButton(false);
  } else {
    const started = startAmbientChime();
    syncAudioButton(started);
  }
});

/* 3. Scroll progress bar & smooth scroll */
const scrollProgressBar = document.querySelector('.scroll-progress__bar');
const updateScrollProgress = () => {
  if (!scrollProgressBar) return;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  scrollProgressBar.style.transform = `scaleX(${progress})`;
};
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

if (!reduceMotion) {
  const lenis = new Lenis({
    autoRaf: true,
    duration: 1.15,
    smoothWheel: true,
    wheelMultiplier: 0.85,
    anchors: true,
  });
  window.__engagementLenis = lenis;
}

/* 4. Gentle click sparkle bloom */
document.addEventListener('pointerdown', (event) => {
  if (reduceMotion) return;
  if (event.target.closest('input, textarea, select')) return;
  burstSparklesAt(event.clientX, event.clientY, reduceMotion);
});

/* 5. Mobile navigation toggle */
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  nav?.classList.toggle('is-open', !open);
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('is-open');
}));

/* 6. Hanging photo garland + Polaroid lightbox */
const playfulEmojis = ['😜', '🤭', '🥰', '😉', '🧸', '🌹', '😎', '💌', '🎂', '😏', '🫶', '💃', '🤗'];
const photoCaptions = [
  'A little sparkle, a lot of us',
  'Our quiet kind of magic',
  'Birthday wishes, side by side',
  'Together is our favorite place',
  'A moment wrapped in gold',
  'Flowers, just because',
  'A little Akshay moment',
  'The evening we will remember',
  'A little birthday sweetness',
  'Close to my favorite person',
  'One more memory under the lights',
  'Our favorite kind of dance',
  'When the night felt like ours',
];

const garlandPhotos = Array.from(document.querySelectorAll('.garland-photo'));
const revealedCountEl = document.querySelector('[data-revealed-count]');
const garlandCountLabel = document.querySelector('[data-garland-count-label]');
const garlandToggleBtn = document.querySelector('[data-garland-toggle]');
const garlandSlideshowBtn = document.querySelector('[data-garland-slideshow]');

const updateGarlandControls = () => {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const revealedTotal = garlandPhotos.filter((item) => item.classList.contains('is-revealed')).length;
  if (revealedCountEl) revealedCountEl.textContent = String(revealedTotal);
  if (garlandCountLabel) garlandCountLabel.textContent = t.garlandCountSuffix;
  if (garlandToggleBtn) {
    const allOpen = revealedTotal === garlandPhotos.length && garlandPhotos.length > 0;
    garlandToggleBtn.innerHTML = allOpen ? t.garlandFoldAll : t.garlandRevealAll;
  }
};

const setPhotoRevealed = (photo, revealed) => {
  const front = photo.querySelector('.garland-photo__front');
  const description = photo.dataset.description || '';
  photo.classList.toggle('is-revealed', revealed);
  photo.setAttribute('aria-pressed', String(revealed));
  photo.setAttribute('aria-label', `${revealed ? 'Zoom' : 'Reveal'} photo: ${description}`);
  front?.setAttribute('aria-hidden', String(!revealed));
};

/* Lightbox setup */
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox?.querySelector('.lightbox__img');
const lightboxCaption = lightbox?.querySelector('.lightbox__caption');
const lightboxIndex = lightbox?.querySelector('.lightbox__index');
const lightboxHeartBtn = lightbox?.querySelector('[data-lightbox-heart]');
const lightboxHeartCount = lightboxHeartBtn?.querySelector('span');
const memoryHearts = readStorage('av-memory-hearts', {});
let activePhotoIndex = 0;

const renderLightboxSlide = (index) => {
  if (!lightbox || !garlandPhotos.length) return;
  const captions = PHOTO_CAPTIONS[currentLang] || PHOTO_CAPTIONS.en;
  activePhotoIndex = (index + garlandPhotos.length) % garlandPhotos.length;
  const photo = garlandPhotos[activePhotoIndex];
  const imgSrc = photo.querySelector('.garland-photo__front img')?.getAttribute('src') || '';
  const caption = captions[activePhotoIndex % captions.length];
  const description = photo.dataset.description || caption;

  if (lightboxImg) {
    lightboxImg.src = imgSrc;
    lightboxImg.alt = description;
  }
  if (lightboxCaption) lightboxCaption.textContent = caption;
  if (lightboxIndex) {
    lightboxIndex.textContent = `${String(activePhotoIndex + 1).padStart(2, '0')} / ${String(garlandPhotos.length).padStart(2, '0')}`;
  }
  if (lightboxHeartCount) {
    lightboxHeartCount.textContent = String(memoryHearts[activePhotoIndex] || 0);
  }
  if (!photo.classList.contains('is-revealed')) {
    setPhotoRevealed(photo, true);
    updateGarlandControls();
  }
};

const openLightbox = (index) => {
  if (!lightbox) return;
  renderLightboxSlide(index);
  lightbox.hidden = false;
  document.body.classList.add('lightbox-open');
};

const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.classList.remove('lightbox-open');
};

lightbox?.querySelectorAll('[data-lightbox-close]').forEach((el) => el.addEventListener('click', closeLightbox));
lightbox?.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => renderLightboxSlide(activePhotoIndex - 1));
lightbox?.querySelector('[data-lightbox-next]')?.addEventListener('click', () => renderLightboxSlide(activePhotoIndex + 1));
lightboxHeartBtn?.addEventListener('click', () => {
  memoryHearts[activePhotoIndex] = (memoryHearts[activePhotoIndex] || 0) + 1;
  writeStorage('av-memory-hearts', memoryHearts);
  if (lightboxHeartCount) lightboxHeartCount.textContent = String(memoryHearts[activePhotoIndex]);
  lightboxHeartBtn.classList.remove('is-popped');
  void lightboxHeartBtn.offsetWidth;
  lightboxHeartBtn.classList.add('is-popped');
});

document.addEventListener('keydown', (event) => {
  if (!lightbox || lightbox.hidden) return;
  if (event.key === 'Escape') closeLightbox();
  else if (event.key === 'ArrowLeft') renderLightboxSlide(activePhotoIndex - 1);
  else if (event.key === 'ArrowRight') renderLightboxSlide(activePhotoIndex + 1);
});

garlandPhotos.forEach((photo, index) => {
  photo.style.setProperty('--photo-index', index);
  photo.style.setProperty('--sway-delay', `${-(index % 5) * 0.7}s`);
  photo.dataset.description = (photo.getAttribute('aria-label') || '').replace(/^Reveal photo: /, '');

  const emoji = document.createElement('span');
  emoji.className = 'garland-photo__emoji';
  emoji.textContent = playfulEmojis[index % playfulEmojis.length];
  photo.querySelector('.garland-photo__back')?.prepend(emoji);

  const front = photo.querySelector('.garland-photo__front');
  const caption = document.createElement('span');
  caption.className = 'garland-photo__caption';
  caption.textContent = photoCaptions[index % photoCaptions.length];
  front?.append(caption);

  const zoomBadge = document.createElement('span');
  zoomBadge.className = 'garland-photo__zoom';
  zoomBadge.setAttribute('aria-hidden', 'true');
  zoomBadge.textContent = '⤢';
  front?.append(zoomBadge);

  photo.addEventListener('click', () => {
    const alreadyRevealed = photo.classList.contains('is-revealed');
    if (alreadyRevealed) {
      openLightbox(index);
      return;
    }
    setPhotoRevealed(photo, true);
    updateGarlandControls();
  });
});

garlandToggleBtn?.addEventListener('click', () => {
  const allOpen = garlandPhotos.every((item) => item.classList.contains('is-revealed'));
  garlandPhotos.forEach((photo) => setPhotoRevealed(photo, !allOpen));
  updateGarlandControls();
  if (!allOpen) launchPetalRain(reduceMotion, 18);
});

garlandSlideshowBtn?.addEventListener('click', () => openLightbox(0));
updateGarlandControls();

/* 7. Countdown & journey progress bar */
let updateMomentCounter = () => {};
const momentCounter = document.querySelector('.moment-counter');
if (momentCounter) {
  const startTime = Date.parse(momentCounter.dataset.startDate || '2026-04-18T00:00:00+05:30');
  const eventTime = Date.parse(momentCounter.dataset.eventDate);
  const counterLabel = momentCounter.querySelector('.moment-counter__label');
  const counterParts = {
    days: momentCounter.querySelector('[data-counter-days]'),
    hours: momentCounter.querySelector('[data-counter-hours]'),
    minutes: momentCounter.querySelector('[data-counter-minutes]'),
    seconds: momentCounter.querySelector('[data-counter-seconds]'),
  };
  const journeyFill = momentCounter.querySelector('[data-journey-fill]');
  const journeyPercent = momentCounter.querySelector('[data-journey-percent]');

  updateMomentCounter = () => {
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const now = Date.now();
    const isCountingDown = eventTime > now;
    let seconds = Math.floor(Math.abs(eventTime - now) / 1000);
    const days = Math.floor(seconds / 86400);
    seconds %= 86400;
    const hours = Math.floor(seconds / 3600);
    seconds %= 3600;
    const minutes = Math.floor(seconds / 60);
    seconds %= 60;

    if (counterLabel) counterLabel.textContent = isCountingDown ? t.counterCounting : t.counterSince;
    if (counterParts.days) counterParts.days.textContent = String(days).padStart(3, '0');
    if (counterParts.hours) counterParts.hours.textContent = String(hours).padStart(2, '0');
    if (counterParts.minutes) counterParts.minutes.textContent = String(minutes).padStart(2, '0');
    if (counterParts.seconds) counterParts.seconds.textContent = String(seconds).padStart(2, '0');

    const totalSpan = Math.max(1, eventTime - startTime);
    const pct = Math.min(100, Math.max(0, ((now - startTime) / totalSpan) * 100));
    if (journeyFill) journeyFill.style.width = `${pct.toFixed(1)}%`;
    if (journeyPercent) journeyPercent.textContent = `${Math.round(pct)}${t.journeyMidSuffix}`;
  };
  updateMomentCounter();
  window.setInterval(updateMomentCounter, 1000);
}

/* 8. Interactive Promise Cards */
document.querySelectorAll('.promise-card').forEach((card) => {
  card.addEventListener('click', () => {
    const isOpen = card.classList.toggle('is-open');
    card.setAttribute('aria-pressed', String(isOpen));
  });
});

/* 9. Download .ics invite */
document.querySelector('[data-download-ics]')?.addEventListener('click', () => {
  downloadEngagementIcs();
});

/* 10. Blessings & Wishes Wall */
const wishesWall = document.querySelector('.wishes-wall');
const wishForm = document.querySelector('.wish-form');
let customWishes = readStorage('av-custom-wishes', []);
if (!Array.isArray(customWishes)) customWishes = [];

const renderWishes = () => {
  if (!wishesWall) return;
  wishesWall.innerHTML = '';
  const defaults = DEFAULT_WISHES_BY_LANG[currentLang] || DEFAULT_WISHES_BY_LANG.en;
  const combined = [...customWishes, ...defaults];
  const tilts = ['-1.4deg', '1.1deg', '-0.9deg'];
  combined.slice(0, 9).forEach((wish, index) => {
    const card = document.createElement('article');
    card.className = 'wish-card';
    card.style.setProperty('--wish-tilt', tilts[index % tilts.length]);

    const pin = document.createElement('span');
    pin.className = 'wish-card__pin';
    pin.setAttribute('aria-hidden', 'true');
    pin.textContent = index % 2 === 0 ? '♥' : '✦';

    const badge = document.createElement('span');
    badge.className = 'wish-card__vibe';
    badge.textContent = wish.vibe;

    const text = document.createElement('p');
    text.className = 'wish-card__text';
    text.textContent = `“${wish.text}”`;

    const author = document.createElement('strong');
    author.className = 'wish-card__author';
    author.textContent = `— ${wish.name}`;

    card.append(pin, badge, text, author);
    wishesWall.append(card);
  });
};
renderWishes();

wishForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(wishForm);
  const name = String(formData.get('wishName') || '').trim();
  const vibe = String(formData.get('wishVibe') || '♥ Endless Joy');
  const text = String(formData.get('wishText') || '').trim();
  if (!name || !text) return;

  customWishes = [{ name, vibe, text }, ...customWishes].slice(0, 9);
  writeStorage('av-custom-wishes', customWishes);
  renderWishes();
  wishForm.reset();
  launchPetalRain(reduceMotion, 22);
});

/* 11. Enhanced RSVP form + keepsake pass */
const rsvpForm = document.querySelector('.rsvp-form');
const attendanceSelect = rsvpForm?.querySelector('select[name="attendance"]');
const guestsField = rsvpForm?.querySelector('.rsvp-form__guests');
const guestsSelect = guestsField?.querySelector('select');
const rsvpPass = document.querySelector('.rsvp-pass');

attendanceSelect?.addEventListener('change', () => {
  const declining = attendanceSelect.value.startsWith('Sorry');
  if (guestsField) guestsField.classList.toggle('is-muted', declining);
  if (guestsSelect) guestsSelect.disabled = declining;
});

rsvpForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const formData = new FormData(rsvpForm);
  const name = String(formData.get('name') || '').trim();
  const attendanceVal = String(formData.get('attendance') || '');
  const isYes = attendanceVal.startsWith('Yes');
  const guests = isYes ? String(formData.get('guests') || '1') : '0';
  const note = String(formData.get('note') || '').trim();

  const noteSegment = note ? (currentLang === 'hi' ? ` नोट: ${note}.` : ` Note: ${note}.`) : '';
  const attendanceLabel = isYes ? t.rsvpAttendOpts[1] : t.rsvpAttendOpts[2];
  const message = currentLang === 'hi'
    ? `हाय अक्षय और वंशिका! मैं ${name} बोल रहा/रही हूँ। ${attendanceLabel}। गेस्ट्स: ${guests}।${noteSegment} 17 जून 2027 को आपकी सगाई के लिए मेरा RSVP!`
    : `Hi Akshay & Vanshika! This is ${name}. ${attendanceVal}. Guests: ${guests}.${noteSegment} Sending my RSVP for your engagement on 17 June 2027.`;
  const phone = (rsvpForm.dataset.whatsappNumber || '').replace(/\D/g, '');
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');

  const status = document.querySelector('.rsvp-status');
  if (status) status.textContent = t.rsvpSentStatus;

  if (rsvpPass) {
    const passName = rsvpPass.querySelector('.rsvp-pass__name');
    const passMeta = rsvpPass.querySelector('.rsvp-pass__meta');
    if (passName) passName.textContent = `${name} · ${isYes ? `${guests} ${t.passGuestsSuffix}` : t.passWishes}`;
    if (passMeta) passMeta.innerHTML = t.passMeta;
    rsvpPass.hidden = false;
  }
  launchPetalRain(reduceMotion, 28);
});

document.querySelectorAll('.wish-form select, .rsvp-form select').forEach((selectEl) => {
  enhanceCuteSelect(selectEl);
});

/* Language switcher wiring */
const setLanguage = (lang) => {
  currentLang = lang === 'hi' ? 'hi' : 'en';
  writeStorage('av-lang', currentLang);
  applyLanguage(currentLang);
  updateGarlandControls();
  updateMomentCounter();
  renderWishes();
  syncAudioButton(isAmbientChimePlaying());
  if (lightbox && !lightbox.hidden) renderLightboxSlide(activePhotoIndex);
};

document.querySelectorAll('[data-lang-option]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setLanguage(btn.dataset.langOption);
  });
});

setLanguage(currentLang);

/* 12. Scroll reveal observer */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

/* 13. Hero 3D parallax + Interactive 3D Card Tilts + Ambient Petals + Three.js 3D Rings */
const heroSection = document.querySelector('.hero');
const heroArt = document.querySelector('.hero-art');
const celebrationSection = document.querySelector('.celebration');
const pointerOffset = { x: 0, y: 0 };

if (heroSection && heroArt && finePointer && !reduceMotion) {
  heroSection.addEventListener('pointermove', (event) => {
    const rect = heroSection.getBoundingClientRect();
    pointerOffset.x = (event.clientX - rect.left) / rect.width - 0.5;
    pointerOffset.y = (event.clientY - rect.top) / rect.height - 0.5;
    heroArt.style.transform = `perspective(1100px) translate3d(${pointerOffset.x * -16}px, ${pointerOffset.y * -12}px, 0) rotateY(${pointerOffset.x * 5}deg) rotateX(${-pointerOffset.y * 4}deg)`;
  });
  heroSection.addEventListener('pointerleave', () => {
    pointerOffset.x = 0;
    pointerOffset.y = 0;
    heroArt.style.transform = '';
  });
}

attach3DTilt('.timeline-stop__story', { maxTilt: 4.5, lift: 5, reduceMotion });
attach3DTilt('.wish-card', { maxTilt: 5.5, lift: 6, reduceMotion });
attach3DTilt('.moment-counter', { maxTilt: 3, lift: 3, reduceMotion });
attach3DTilt('.event-details__items > div', { maxTilt: 5, lift: 5, reduceMotion });
startAmbientCelebrationCanvas(celebrationSection, reduceMotion);

const canvas = document.querySelector('.hero__scene');
if (canvas && !reduceMotion) {
  import('three').then((THREE) => {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 18;

    /* Warm studio lighting for 3D metallic rings & diamond */
    const ambientLight = new THREE.AmbientLight(0xfff3e6, 1.35);
    scene.add(ambientLight);
    const keyLight = new THREE.DirectionalLight(0xffe7b8, 2.8);
    keyLight.position.set(6, 9, 10);
    scene.add(keyLight);
    const roseRimLight = new THREE.PointLight(0xe2a8a4, 2.4, 28);
    roseRimLight.position.set(-5, -2, 8);
    scene.add(roseRimLight);

    const ornament = new THREE.Group();
    ornament.position.set(4.7, 0.15, -1.3);
    scene.add(ornament);

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.012, 8, 180),
      new THREE.MeshBasicMaterial({ color: 0xc6a15b, transparent: true, opacity: 0.34, side: THREE.DoubleSide }),
    );
    halo.rotation.set(0.22, -0.24, -0.22);
    ornament.add(halo);

    const innerHalo = new THREE.Mesh(
      new THREE.TorusGeometry(2.85, 0.007, 6, 180),
      new THREE.MeshBasicMaterial({ color: 0xe4c994, transparent: true, opacity: 0.4 }),
    );
    innerHalo.rotation.set(-0.12, 0.28, 0.2);
    ornament.add(innerHalo);

    const roseHalo = new THREE.Mesh(
      new THREE.TorusGeometry(3.2, 0.005, 6, 160),
      new THREE.MeshBasicMaterial({ color: 0xdca7a3, transparent: true, opacity: 0.26 }),
    );
    roseHalo.rotation.set(0.35, 0.15, -0.1);
    ornament.add(roseHalo);

    /* 3D Interlocking Engagement Rings + Solitaire Diamond */
    const ringsCluster = new THREE.Group();
    scene.add(ringsCluster);

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xdcb670,
      metalness: 0.88,
      roughness: 0.18,
    });
    const roseGoldMaterial = new THREE.MeshStandardMaterial({
      color: 0xdca296,
      metalness: 0.86,
      roughness: 0.2,
    });
    const diamondMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffe9c7,
      emissiveIntensity: 0.35,
      metalness: 0.25,
      roughness: 0.05,
    });

    const ringOneGroup = new THREE.Group();
    const ringOneMesh = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.058, 24, 90), goldMaterial);
    ringOneGroup.add(ringOneMesh);

    const prong = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.04, 0.1, 12), goldMaterial);
    prong.position.set(0, 0.62, 0);
    ringOneGroup.add(prong);

    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.145, 0), diamondMaterial);
    diamond.position.set(0, 0.72, 0);
    diamond.scale.set(1, 0.86, 1);
    ringOneGroup.add(diamond);
    ringOneGroup.rotation.set(0.36, -0.25, 0.18);
    ringOneGroup.position.set(-0.26, 0.08, 0.06);
    ringsCluster.add(ringOneGroup);

    const ringTwoMesh = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.052, 24, 90), roseGoldMaterial);
    ringTwoMesh.rotation.set(-0.35, 0.78, -0.26);
    ringTwoMesh.position.set(0.28, -0.1, -0.06);
    ringsCluster.add(ringTwoMesh);

    const particleCount = 175;
    const positions = new Float32Array(particleCount * 3);
    const baseY = new Float32Array(particleCount);
    const seeds = [];
    for (let i = 0; i < particleCount; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.5 + Math.random() * 2.1;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 1.18;
      baseY[i] = positions[i * 3 + 1];
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
      seeds.push({ phase: Math.random() * Math.PI * 2, speed: 0.35 + Math.random() * 0.65 });
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({
      color: 0xc6a15b,
      size: 0.042,
      transparent: true,
      opacity: 0.68,
      sizeAttenuation: true,
    }));
    ornament.add(particles);

    let width = 0;
    let height = 0;
    let frame = 0;
    let baseRingsY = 2.35;
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 620 ? 21 : 18;
      camera.updateProjectionMatrix();
      ornament.position.x = width < 620 ? 0.0 : width < 900 ? 3.1 : 4.7;
      ornament.position.y = width < 620 ? -2.2 : 0.15;

      if (width < 1024) {
        ringsCluster.visible = false;
      } else {
        ringsCluster.visible = true;
        ringsCluster.position.set(6.15, 2.5, 0.8);
        ringsCluster.scale.setScalar(0.76);
        baseRingsY = 2.5;
      }
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      const scrollFactor = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));

      ornament.rotation.y += (Math.sin(time * 0.22) * 0.14 + pointerOffset.x * 0.34 - ornament.rotation.y) * 0.06;
      ornament.rotation.x += (-pointerOffset.y * 0.24 - ornament.rotation.x) * 0.06;
      ornament.rotation.z = Math.sin(time * 0.17) * 0.04;
      halo.rotation.z += 0.00055;
      innerHalo.rotation.z -= 0.00034;
      roseHalo.rotation.z += 0.00028;

      /* Float & spin 3D interlocking rings gently with mouse + scroll depth */
      if (ringsCluster.visible) {
        ringsCluster.position.y = baseRingsY + Math.sin(time * 1.15) * 0.12 + scrollFactor * 1.2;
        ringsCluster.rotation.y = Math.sin(time * 0.48) * 0.38 + pointerOffset.x * 0.55 + scrollFactor * 0.9;
        ringsCluster.rotation.x = Math.cos(time * 0.35) * 0.12 - pointerOffset.y * 0.35;
        diamond.rotation.y += 0.015;
      }

      particles.material.opacity = 0.52 + Math.sin(time * 1.1) * 0.18;
      const pointPositions = particleGeometry.attributes.position.array;
      for (let i = 0; i < particleCount; i += 1) {
        pointPositions[i * 3 + 1] = baseY[i] + Math.sin(time * seeds[i].speed + seeds[i].phase) * 0.12;
      }
      particleGeometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else if (!reduceMotion) animate();
    });
  });
}
