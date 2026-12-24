/** Header, mobile menu, slide-out contact panel, entrance animations, counters and progress bar. */
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Header: full at the top; hides after 300px; on wide screens a compact version returns when scrolling up. */
const header = document.querySelector<HTMLElement>('[data-header]');
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const setMenu = (open: boolean) => {
  toggle?.setAttribute('aria-expanded', String(open));
  toggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  header?.classList.toggle('is-open', open);
};
if (header) {
  let last = scrollY;
  const update = () => {
    const y = scrollY;
    if (y <= 300) {
      header.classList.remove('is-hidden', 'is-compact');
    } else if (y > last) {
      if (!header.classList.contains('is-open')) header.classList.add('is-hidden');
    } else if (y < last) {
      header.classList.add('is-compact');
      header.classList.remove('is-hidden');
    }
    last = y;
  };
  addEventListener('scroll', update, { passive: true });
  if (scrollY > 300) header.classList.add('is-hidden');
  // Keep the header reachable for keyboard users.
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

/* Slide-out contact panel. Without JavaScript (or on phones) the link goes to the contact page. */
const panel = document.querySelector<HTMLDialogElement>('[data-slideout]');
document.querySelectorAll<HTMLAnchorElement>('[data-open-slideout]').forEach((link) =>
  link.addEventListener('click', (e) => {
    if (!panel || matchMedia('(max-width: 767px)').matches) return;
    e.preventDefault();
    panel.showModal();
  }),
);
panel?.addEventListener('click', (e) => {
  if (e.target === panel || (e.target as Element).closest('[data-close-slideout]')) panel.close();
});

/* Run a callback once, when an element scrolls into view. */
function onView(selector: string, callback: (el: HTMLElement) => void) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        callback(entry.target as HTMLElement);
      }),
    { threshold: 0.1 },
  );
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => observer.observe(el));
}

onView('[data-reveal]', (el) => el.classList.add('is-visible'));
onView('[data-progress]', (el) => el.classList.add('is-visible'));

/* Counters: the final number is in the HTML; it counts up from 0 over 2 seconds. */
if (!reducedMotion) {
  onView('[data-count]', (el) => {
    const end = Number(el.dataset.count);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / 2000, 1);
      el.textContent = Math.round(end * (1 - (1 - t) ** 3)).toLocaleString('en-US');
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
