/* Meratoki site behaviour: page navigation and the phone menu, the menu section chips,
   the embedded map, and the dish strip on the home page. */
{
/* navigation state */
const views = ['home','menu','experience','location','about','team'];
const links = document.querySelectorAll('.nav a');
const burger = document.getElementById('burger');
const setNav = open => { document.body.classList.toggle('navopen', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); };
burger.addEventListener('click', () => setNav(!document.body.classList.contains('navopen')));
document.getElementById('nav').addEventListener('click', e => { if (e.target.closest('a')) setNav(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });
let last = null;
function sync(){
  const h = location.hash.slice(1);
  const el = h && document.getElementById(h);
  const v = el ? (el.closest('.view')?.id || 'home') : 'home';
  links.forEach(a => a.getAttribute('href') === '#'+v ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  if (views.includes(h) && last !== null && last !== v) window.scrollTo(0,0);
  last = v; setNav(false);
}
addEventListener('hashchange', sync); sync();

/* menu chips follow the section on screen */
const chips = [...document.querySelectorAll('#chips a')];
const secs = chips.map(a => document.getElementById(a.getAttribute('href').slice(1)));
const chipObs = new IntersectionObserver(entries => {
  for (const en of entries) if (en.isIntersecting) {
    const i = secs.indexOf(en.target);
    chips.forEach((c,j) => c.classList.toggle('on', j === i));
    const bar = chips[i].parentElement; bar.scrollTo({left: chips[i].offsetLeft - 20, behavior:'smooth'});
  }
}, {rootMargin:'-140px 0px -60% 0px'});
secs.forEach(s => chipObs.observe(s));

/* embedded map: the Claude preview blocks other sites, so only embed elsewhere (GitHub Pages, local files) */
if (!/claude/i.test(location.hostname)) {
  const box = document.getElementById('mapbox');
  box.classList.add('live');
  box.innerHTML = '<iframe title="Map with a pin on Leof. Vasilissis Amalias, by Syntagma Square, Athens" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.openstreetmap.org/export/embed.html?bbox=23.7304%2C37.9717%2C23.7404%2C37.9771&amp;layer=mapnik&amp;marker=37.9744%2C23.73535"></iframe>';
}

/* dish strip on the home page */
const strip = document.getElementById('strip');
const step = dir => { const card = strip.querySelector('a'); strip.scrollBy({left: dir * (card.offsetWidth + 16), behavior:'smooth'}); };
document.querySelectorAll('.arrows button').forEach(b => b.addEventListener('click', () => step(+b.dataset.dir)));
strip.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
}
