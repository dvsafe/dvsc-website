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
  progress.querySelector('output').textContent = count + ' of ' + items.length + ' checked';
  progress.querySelector('progress').value = count;
}
printControl.hidden = false;
progress.hidden = false;
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('change', updateCount);
form.addEventListener('reset', event => {
  if (form.querySelector(':checked') || [...form.querySelectorAll('input:not([type=radio])')].some(input => input.value)) {
    if (!window.confirm('Clear all service entries?')) {
      event.preventDefault();
      return;
    }
  }
  requestAnimationFrame(updateCount);
});
window.addEventListener('pageshow', updateCount);
updateCount();

// Generate a local PDF synchronously so opening the preview stays part of the tap.
// Coordinates in points from the top of the matching Letter sheet.
const save = document.getElementById('save');
const link = save.querySelector('a');
function field(value, x, baseline, width) {
  if (!value) return '';
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  ctx.font = '44px Arial, sans-serif';
  canvas.width = Math.ceil(ctx.measureText(value).width) + 12;
  canvas.height = 56;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0,0,canvas.width,56);
  ctx.font = '44px Arial, sans-serif';
  ctx.fillStyle = '#102d40';
  ctx.fillText(value,6,43);
  const w = Math.min(width,canvas.width/4);
  // Inline image keeps international names intact and treats input solely as pixels.
  const jpg = atob(canvas.toDataURL('image/jpeg',.96).split(',')[1]);
  const hex = Array.from(jpg,c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join('');
  return 'q '+w+' 0 0 14 '+x+' '+(792-baseline-3)+' cm\nBI /W '+canvas.width+' /H 56 /CS /RGB /BPC 8 /F [/AHx /DCT] ID\n'+hex+'>\nEI\nQ\n';
}
function preview() {
  const [address,inspector,date] = form.querySelectorAll('.fields input');
  const [y,m,d] = date.value.split('-');
  let ink = field(address.value,121,159,333)+field(inspector.value,86,186,268)
    +field(document.getElementById('work').value,123,582,451)+field(document.getElementById('nextstep').value,123,617,451)
    +field(y ? [m,d,y].join('/') : '',447,186,128)
    +field(form.querySelectorAll('.reading input')[0].value,384,663,40)+field(form.querySelectorAll('.reading input')[1].value,484,663,40);
  ink += '0.02 0.18 0.26 rg\n';
  const rows = [266, 298, 330, 362, 416, 448, 480, 512];
  items.forEach((item,i) => {
    const j = [...item.querySelectorAll('input')].findIndex(box=>box.checked);
    if (j>=0) ink += [394.0, 451.0, 508.0, 555.0][j]+' '+(792-rows[i]-3.5)+' 7 7 re f\n';
  });
  form.querySelectorAll('.scale input').forEach((box,i)=>{
    if (box.checked) ink += [49.5,231.5,413.5][i]+' 84.5 7 7 re f\n';
  });
  const [head,xref] = checklistSheet.map(s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)));
  // The overlay is the last object, so only the table location changes.
  const stream = '<</Length '+ink.length+'>>\nstream\n'+ink+'endstream\nendobj\n\n';
  return URL.createObjectURL(new Blob([head,stream,xref,'startxref\n'+(head.length+stream.length)+'\n%%EOF\n'],{type:'application/pdf'}));
}
function hideSave() {
  save.hidden = true;
  link.removeAttribute('href');
}
form.addEventListener('input',hideSave);
form.addEventListener('reset', e=>{if (!e.defaultPrevented) hideSave()});
printControl.addEventListener('click', () => {
  if (!form.reportValidity()) return;
  try {
    const url = preview();
    link.href = url;
    save.hidden = false;
    const open = document.createElement('a');
    open.href = url;
    open.target = '_blank';
    open.rel = 'noopener';
    open.textContent = 'Inspection PDF';
    save.append(open);
    open.click();
    open.remove();
  } catch (error) {
    window.print();
  }
});
