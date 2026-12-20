// Farbfeld: jedes Projekt färbt die Flecken nacheinander um (gestaffelt = organischer Übergang).
// Ein Fleck nimmt schon den Ton des nächsten Projekts auf, so fliessen die Farben ineinander.
// Die Farbtöne kommen aus den Projektdateien (data-hue an jedem Projekt).
const field = document.querySelector('.field');
const projects = [...document.querySelectorAll('.project')];
const hues = projects.map(p => Number(p.dataset.hue));

const set = c => {
  for (const k in c) if (k.startsWith('--')) field.style.setProperty(k, c[k]);
  document.body.style.setProperty('--accent', c.accent);
};
const neutral = { '--fieldc': '#E6EAE4', '--c1': 'hsl(46 70% 84%)', '--c2': 'hsl(214 65% 86%)', '--c3': 'hsl(334 60% 87%)', '--c4': 'hsl(150 55% 86%)', accent: '#22302F' };
function projectColors(i) {
  const h = hues[i], n = hues[(i + 1) % hues.length];
  return { '--fieldc': `hsl(${h} 45% 87%)`, '--c1': `hsl(${h} 72% 74%)`, '--c2': `hsl(${h + 22} 68% 78%)`,
           '--c3': `hsl(${n} 60% 80%)`, '--c4': `hsl(${h - 18} 75% 82%)`, accent: `hsl(${h} 55% 27%)` };
}

if (field) {
  set(neutral);
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const i = projects.indexOf(en.target);
      set(i >= 0 && hues.length ? projectColors(i) : neutral);
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('[data-tint]').forEach(s => io.observe(s));

  // Weiches Licht folgt der Maus, mit Verzögerung (nur mit Maus, nicht bei reduzierter Bewegung)
  const light = document.querySelector('.cursor-light');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (light && !calm && matchMedia('(pointer: fine)').matches) {
    let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty;
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; light.style.opacity = 1; });
    (function loop() { x += (tx - x) * .06; y += (ty - y) * .06; light.style.transform = `translate(${x}px, ${y}px)`; requestAnimationFrame(loop); })();
  }
}
