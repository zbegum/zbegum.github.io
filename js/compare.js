// Before/after slider: drag anywhere on the image, or use the arrow keys.
// Optional [data-edit] buttons choose which version is shown on the right.
(function () {
  const box = document.querySelector('.compare');
  const range = box.querySelector('input');
  const show = () => {
    box.style.setProperty('--pos', range.value + '%');
    box.dataset.side = range.value >= 50 ? 'l' : 'r';   // names the half you are mostly seeing
  };
  const move = e => {
    const r = box.getBoundingClientRect();
    range.value = (e.clientX - r.left) / r.width * 100;
    show();
  };
  box.addEventListener('pointerdown', e => { box.setPointerCapture(e.pointerId); move(e); });
  box.addEventListener('pointermove', e => { if (box.hasPointerCapture(e.pointerId)) move(e); });
  range.addEventListener('input', show);
  show();

  const picks = document.querySelectorAll('[data-edit]');
  const edits = box.querySelectorAll('.compare-edit');
  picks.forEach((pick, i) => pick.addEventListener('click', () => {
    picks.forEach((p, j) => p.setAttribute('aria-pressed', i === j));
    edits.forEach((img, j) => img.classList.toggle('is-on', i === j));
  }));
})();
