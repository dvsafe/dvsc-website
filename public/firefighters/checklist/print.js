const form = document.querySelector('form');
const printControl = document.getElementById('print');
const progress = form.querySelector('.progress');
function updateCount() {
  const count = form.querySelectorAll('.item input:checked').length;
  progress.querySelector('output').textContent = count + ' of 10 checked';
  progress.querySelector('progress').value = count;
}
printControl.hidden = false;
progress.hidden = false;
printControl.addEventListener('click', () => window.print());
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('change', updateCount);
form.addEventListener('reset', event => {
  if (form.querySelector(':checked') || [...form.querySelectorAll('input:not([type=radio])')].some(input => input.value)) {
    if (!window.confirm('Clear all inspection entries?')) {
      event.preventDefault();
      return;
    }
  }
  requestAnimationFrame(updateCount);
});
window.addEventListener('pageshow', updateCount);
updateCount();
