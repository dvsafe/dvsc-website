const form = document.querySelector('form');
const printControl = document.getElementById('print');
const progress = form.querySelector('.progress');
const nextButton = document.getElementById('next');
const items = [...form.querySelectorAll('.item')];
nextButton.addEventListener('click', () => {
  const pending = items.find(row => !row.querySelector(':checked'));
  const target = pending ? pending.querySelector('input') : printControl;
  target.focus({preventScroll:true});
  (pending || printControl).scrollIntoView({block:'center'});
});
function updateCount() {
  const count = form.querySelectorAll('.item input:checked').length;
  nextButton.textContent = count === items.length ? 'Go to print' : 'Next unchecked';
  progress.querySelector('output').textContent = count + ' of 10 checked';
  progress.querySelector('progress').value = count;
}
printControl.hidden = false;
progress.hidden = false;
printControl.addEventListener('click', () => {
  const position = window.scrollY;
  window.addEventListener('afterprint', () => requestAnimationFrame(() => window.scrollTo(0,position)), {once:true});
  window.print();
});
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

