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
  printButton.addEventListener('click', () => window.print());
  update();
})();
