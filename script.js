// Harlow & Verse — interactions
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Mobile menu */
const menuBtn = $('#menuBtn'), nav = $('#mainNav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
$$('#mainNav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
}));

/* Duplicate logo track for a seamless marquee loop */
const track = $('#logoTrack');
track.innerHTML += track.innerHTML;

/* Scroll reveal */
const io = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.setProperty('--rd', Math.min(i, 5) * 80 + 'ms');
    e.target.classList.add('visible'); io.unobserve(e.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$$('.reveal').forEach(el => io.observe(el));

/* Animated counters */
const animateCounter = el => {
  const target = +el.dataset.target;
  if (reducedMotion) { el.textContent = target; return; }
  const dur = 1600, start = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const cio = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { animateCounter(e.target); cio.unobserve(e.target); }
}), { threshold: 0.5 });
$$('.counter').forEach(el => cio.observe(el));

/* Case-study tabs */
const cases = [
  { cls: 'cv-0', visual: 'Novara Hotels', tag: 'Hospitality · Launch', title: 'A hotel opening the whole city queued for',
    body: 'Novara had twelve weeks to opening and no local profile. We built the story around the building’s past life as a printing house, seeded previews with culture editors first, and turned opening weekend into a three-day story arc instead of a single announcement.',
    results: [['142', 'placements in launch week'], ['3.1×', 'opening-month bookings vs forecast'], ['18', 'feature-length profiles']] },
  { cls: 'cv-1', visual: 'Bloomline', tag: 'Consumer · Campaign', title: 'From shelf product to weekend ritual',
    body: 'Bloomline’s home-fragrance line was well made and invisible. We repositioned it around slow Sunday mornings, paired it with independent bookshops for in-store moments, and gave creators a ritual to film rather than a product to unbox.',
    results: [['+64%', 'direct sales in one quarter'], ['2.4M', 'organic video views'], ['27', 'retail partners joined']] },
  { cls: 'cv-2', visual: 'Oriel° Biennale', tag: 'Culture · Season', title: 'Selling out a first-year arts biennale',
    body: 'A brand-new biennale with no track record needed credibility fast. We led with the artists’ own stories, placed long-form interviews ahead of listings, and kept a weekly drumbeat of smaller announcements so the season never went quiet.',
    results: [['Sold out', 'opening weekend'], ['91', 'pieces of coverage'], ['40%', 'of visitors under 30']] },
];
const panel = $('#casePanel');
function renderCase(i) {
  const c = cases[i];
  panel.classList.remove('switching'); void panel.offsetWidth; panel.classList.add('switching');
  panel.innerHTML = `
    <div class="case-visual ${c.cls}"><div class="rings"></div><h4>${c.visual}</h4></div>
    <div class="case-copy"><span class="tag">${c.tag}</span><h3>${c.title}</h3><p>${c.body}</p>
    <div class="case-results">${c.results.map(r => `<div><strong>${r[0]}</strong><span>${r[1]}</span></div>`).join('')}</div></div>`;
}
renderCase(0);
$$('.tab').forEach(tab => tab.addEventListener('click', () => {
  $$('.tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
  tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
  renderCase(+tab.dataset.tab);
}));

/* Testimonial slider */
const quotes = [
  ['“They didn’t just get us coverage — they gave us a story our whole team could tell. Bookings followed.”', 'Amira Nasser, General Manager, Novara Hotels'],
  ['“The calmest launch week we have ever had. Every editor already knew why we mattered before we opened.”', 'Jonas Lindqvist, Founder, Bloomline'],
  ['“Senior people, honest reporting, and ideas we would never have reached on our own. Our second season was an easy yes.”', 'Clara Osei, Director, Oriel° Biennale'],
];
let qi = 0, qTimer;
const qText = $('#quoteText'), qAuthor = $('#quoteAuthor'), qDots = $('#quoteDots');
quotes.forEach((_, i) => {
  const d = document.createElement('button');
  d.setAttribute('aria-label', 'Show testimonial ' + (i + 1));
  d.addEventListener('click', () => { showQuote(i); restartQuotes(); });
  qDots.appendChild(d);
});
const quoteFig = $('.quote');
let quoteBusy = false;
function applyQuote(i) {
  qi = (i + quotes.length) % quotes.length;
  qText.textContent = quotes[qi][0];
  qAuthor.textContent = quotes[qi][1];
  $$('#quoteDots button').forEach((d, j) => d.classList.toggle('active', j === qi));
}
function showQuote(i, instant) {
  if (instant || reducedMotion) { applyQuote(i); return; }
  if (quoteBusy) return;
  quoteBusy = true;
  quoteFig.classList.add('switching');
  setTimeout(() => { applyQuote(i); quoteFig.classList.remove('switching'); quoteBusy = false; }, 230);
}
function restartQuotes() {
  clearInterval(qTimer);
  if (!reducedMotion) qTimer = setInterval(() => showQuote(qi + 1), 6000);
}
$('#quotePrev').addEventListener('click', () => { showQuote(qi - 1); restartQuotes(); });
$('#quoteNext').addEventListener('click', () => { showQuote(qi + 1); restartQuotes(); });
showQuote(0, true); restartQuotes();

/* FAQ accordion */
$$('.acc').forEach(acc => {
  const btn = $('.acc-btn', acc), body = $('.acc-body', acc);
  btn.addEventListener('click', () => {
    const open = acc.classList.contains('open');
    $$('.acc.open').forEach(a => { a.classList.remove('open'); $('.acc-body', a).style.maxHeight = '0'; $('.acc-btn', a).setAttribute('aria-expanded', 'false'); });
    if (!open) { acc.classList.add('open'); body.style.maxHeight = body.scrollHeight + 'px'; btn.setAttribute('aria-expanded', 'true'); }
  });
});

/* Contact form (front-end validation + confirmation) */
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, msg = $('#formMsg');
  const name = f.name.value.trim(), email = f.email.value.trim(), message = f.message.value.trim();
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = 'Please add your name, a valid email and a few words about your story.';
    msg.className = 'form-msg err'; return;
  }
  msg.textContent = `Thank you, ${name.split(' ')[0]} — your enquiry is in. We reply within two working days.`;
  msg.className = 'form-msg ok';
  f.reset();
});

$('#year').textContent = new Date().getFullYear();
$('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));

/* Header shadow/shrink once scrolled */
const header = $('.site-header');
let headerTick = false;
window.addEventListener('scroll', () => {
  if (headerTick) return; headerTick = true;
  requestAnimationFrame(() => { header.classList.toggle('scrolled', window.scrollY > 12); headerTick = false; });
}, { passive: true });

/* Gentle hero parallax (fine pointers, motion allowed only) */
if (!reducedMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
  const hero = $('.hero'), layers = [[$('.arch'), 6], [$('.card-a'), 14], [$('.card-b'), -11], [$('.stamp'), -8]];
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    layers.forEach(([el, d]) => { el.style.translate = `${x * d}px ${y * d}px`; });
  });
  hero.addEventListener('mouseleave', () => layers.forEach(([el]) => { el.style.translate = ''; }));
}
