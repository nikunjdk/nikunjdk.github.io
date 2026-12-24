// Each underlined figure opens the source beneath it. Without JavaScript, every source stays visible.
const figs = [...document.querySelectorAll('.fig')];
const all = document.querySelector('.all');

function set(fig, open) {
  fig.setAttribute('aria-expanded', open);
  document.getElementById(fig.dataset.src).classList.toggle('shut', !open);
}
function sync() {
  const every = figs.every(f => f.getAttribute('aria-expanded') === 'true');
  all.textContent = every ? 'Close every source' : 'Open every source';
}
figs.forEach(f => {
  // A span rather than a button, because buttons can't wrap across lines like text.
  f.setAttribute('role', 'button');
  f.setAttribute('tabindex', '0');
  f.setAttribute('aria-controls', f.dataset.src);
  set(f, false);
  const toggle = () => { set(f, f.getAttribute('aria-expanded') !== 'true'); sync(); };
  f.addEventListener('click', toggle);
  f.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  });
});
all.addEventListener('click', () => {
  const open = !figs.every(f => f.getAttribute('aria-expanded') === 'true');
  figs.forEach(f => set(f, open));
  sync();
});
