// Loaded with defer; never animate an offscreen or stationary background.
(() => {
  const section = document.querySelector('#process[data-parallax-section]');
  const layer = section?.querySelector('[data-parallax-layer]');
  if (!layer) return;

  const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const maxX = Number(layer.dataset.parallaxX);
  const maxY = Number(layer.dataset.parallaxY);
  let visible = false, frame = 0;
  let x = 0, y = 0, targetX = 0, targetY = 0;

  function reset() {
    cancelAnimationFrame(frame);
    frame = x = y = targetX = targetY = 0;
    layer.style.removeProperty('transform');
  }

  function render() {
    frame = 0;
    x += (targetX - x) * 0.08;
    y += (targetY - y) * 0.08;
    if (Math.max(Math.abs(targetX - x), Math.abs(targetY - y)) > 0.05) {
      frame = requestAnimationFrame(render);
    } else {
      x = targetX;
      y = targetY;
    }
    layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(1.08)`;
  }

  function move(dx, dy) {
    targetX = dx;
    targetY = dy;
    if (!frame) frame = requestAnimationFrame(render);
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) reset();
  }).observe(section);
  motion.addEventListener('change', reset);
  section.addEventListener('pointermove', event => {
    if (!visible || !motion.matches || event.pointerType !== 'mouse') return;
    const box = section.getBoundingClientRect();
    const offset = value => Math.max(-1, Math.min(1, 1 - 2 * value));
    move(maxX * offset((event.clientX - box.left) / box.width),
         maxY * offset((event.clientY - box.top) / box.height));
  }, {passive:true});
  section.addEventListener('pointerleave', () => {
    if (visible && motion.matches) move(0, 0);
  });
})();
