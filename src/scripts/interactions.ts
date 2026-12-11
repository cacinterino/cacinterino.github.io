import Lenis from 'lenis';

// === Lenis smooth scroll — re-created per page navigation ===
let lenis: Lenis | null = null;
let rafId: number | null = null;

const reduceMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function startLenis() {
  if (reduceMotion()) return;
  lenis = new Lenis({ duration: 1.0, smoothWheel: true });
  const raf = (time: number) => {
    lenis?.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);
}

function stopLenis() {
  if (rafId !== null) cancelAnimationFrame(rafId);
  rafId = null;
  lenis?.destroy();
  lenis = null;
}

// === Smooth anchor scrolling through Lenis (delegated, bound once) ===
function onAnchorClick(e: MouseEvent) {
  const a = (e.target as HTMLElement).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
  if (!a) return;
  const href = a.getAttribute('href') || '';
  const hashIdx = href.indexOf('#');
  if (hashIdx === -1) return;
  const path = href.slice(0, hashIdx);
  const hash = href.slice(hashIdx + 1);
  if (!hash) return;
  if (path !== '' && path !== window.location.pathname) return; // cross-page nav, let it navigate normally

  const target = document.getElementById(hash);
  if (!target) return;
  e.preventDefault();
  if (lenis) lenis.scrollTo(target, { offset: -90 });
  else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.pushState(null, '', `#${hash}`);
}

// === Cursor spotlight on glass cards (delegated, bound once) ===
function initSpotlight() {
  document.addEventListener('pointermove', (e) => {
    const card = (e.target as HTMLElement).closest?.('.glass-card') as HTMLElement | null;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  });
}

// === Magnetic buttons (delegated, bound once) ===
function initMagnetic() {
  let current: HTMLElement | null = null;
  document.addEventListener('pointermove', (e) => {
    const el = (e.target as HTMLElement).closest?.('.btn, .topnav-cta') as HTMLElement | null;
    if (el) {
      current = el;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`;
    } else if (current) {
      current.style.transform = '';
      current = null;
    }
  });
  window.addEventListener('blur', () => {
    if (current) {
      current.style.transform = '';
      current = null;
    }
  });
}

// === Per-page re-init (runs on first load and every view transition) ===
let revealObserver: IntersectionObserver | null = null;
function initReveal() {
  revealObserver?.disconnect();
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver!.observe(el));
}

let navObserver: IntersectionObserver | null = null;
function initNavActive() {
  navObserver?.disconnect();
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.topnav-link'));
  const map = new Map<string, HTMLAnchorElement>();
  links.forEach((a) => {
    const href = a.getAttribute('href') || '';
    const hash = href.split('#')[1];
    if (hash) map.set(hash, a);
  });
  if (!map.size) return;

  navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = map.get(entry.target.id);
        if (!link || !entry.isIntersecting) return;
        links.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      });
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );
  map.forEach((_link, id) => {
    const el = document.getElementById(id);
    if (el) navObserver!.observe(el);
  });
}

function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = String(new Date().getFullYear());
}

function initPage() {
  initReveal();
  initNavActive();
  initYear();
  stopLenis();
  startLenis();
}

function updateScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  const h = document.documentElement;
  const scrollable = h.scrollHeight - h.clientHeight;
  bar.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
}

// Bound once — these don't depend on which page's DOM is currently mounted.
initSpotlight();
initMagnetic();
document.addEventListener('click', onAnchorClick);
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);

// Re-bound per page (first load + every Astro view transition).
document.addEventListener('astro:page-load', () => {
  initPage();
  updateScrollProgress();
});
