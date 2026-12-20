// Farbfeld: Abschnitte mit data-hue färben die Flecken in ihren Projektton um,
// Abschnitte nur mit data-tint setzen das Feld zurück auf den neutralen Grundton.
// Gestaffelte Übergänge (im CSS) lassen die Farben organisch ineinanderfliessen;
// ein Fleck nimmt schon den Ton des nächsten Projekts auf (data-hue-next).
const field = document.querySelector('.field');

const neutral = { '--fieldc': '#E6EAE4', '--c1': 'hsl(46 70% 84%)', '--c2': 'hsl(214 65% 86%)', '--c3': 'hsl(334 60% 87%)', '--c4': 'hsl(150 55% 86%)', accent: '#22302F' };
const projectColors = (h, n) => ({
  '--fieldc': `hsl(${h} 45% 87%)`, '--c1': `hsl(${h} 72% 74%)`, '--c2': `hsl(${h + 22} 68% 78%)`,
  '--c3': `hsl(${n} 60% 80%)`, '--c4': `hsl(${h - 18} 75% 82%)`, accent: `hsl(${h} 55% 27%)`,
});
const colorsFor = (el) => {
  if (!el.dataset.hue) return neutral;
  const h = Number(el.dataset.hue);
  return projectColors(h, Number(el.dataset.hueNext ?? h + 40));
};
const set = (c) => {
  for (const k in c) if (k.startsWith('--')) field.style.setProperty(k, c[k]);
  document.body.style.setProperty('--accent', c.accent);
};

if (field) {
  const sections = [...document.querySelectorAll('[data-tint], [data-hue]')];
  // Startfarbe: erster Abschnitt der Seite (Startseite neutral, Detailseite im Projektton)
  set(sections.length ? colorsFor(sections[0]) : neutral);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) set(colorsFor(en.target)); });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach((s) => io.observe(s));

  // Weiches Licht folgt der Maus, mit Verzögerung (nur mit Maus, nicht bei reduzierter Bewegung)
  const light = document.querySelector('.cursor-light');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (light && !calm && matchMedia('(pointer: fine)').matches) {
    let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty;
    addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; light.style.opacity = 1; });
    (function loop() { x += (tx - x) * .06; y += (ty - y) * .06; light.style.transform = `translate(${x}px, ${y}px)`; requestAnimationFrame(loop); })();
  }
}
