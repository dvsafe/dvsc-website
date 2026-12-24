(() => {
  const form = document.getElementById('rough-form');
  const checks = [...form.querySelectorAll('input[type="checkbox"]')];
  const count = form.querySelector('[role="status"]');
  function update() {
    count.textContent = checks.filter(box => box.checked).length + ' of ' + checks.length + ' checked';
  }
  form.addEventListener('change', update);
  form.addEventListener('reset', () => setTimeout(update, 0));
  const printButton = document.getElementById('print-list');
  printButton.hidden = false;
  let position;
  function restorePosition() {
    if (!position) return;
    const saved = position;
    position = null;
    requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(saved)));
  }
  window.addEventListener('afterprint', restorePosition);
  const printing = window.matchMedia('print');
  printing.addEventListener?.('change', event => {
    if (!event.matches) restorePosition();
  });
  printButton.addEventListener('click', () => {
    position = {left: window.scrollX, top: window.scrollY, behavior: 'instant'};
    window.print();
  });
  update();
})();
