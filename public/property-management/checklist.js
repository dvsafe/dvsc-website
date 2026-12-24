(() => {
  const find = id => document.getElementById(id)
  const checklist = find('checklist')
  const choices = checklist.querySelectorAll('input[name=fuel]')
  const rows = [...checklist.querySelectorAll('.pm-row')]
  const bar = find('pm-progress')
  const print = find('pm-print')
  const next = find('pm-next')
  function pending() { return rows.find(row => !row.querySelector(':checked')) }
  function refresh() {
    const count = rows.filter(row => row.querySelector(':checked')).length
    bar.querySelector('progress').value = count
    bar.querySelector('output').textContent = count + ' of 6 recorded'
    next.textContent = count < 6 ? 'Next check' : checklist.querySelector('[name=fuel]:checked') ? 'Go to print' : 'Dryer type'
    const selected = checklist.querySelector('input[name=fuel]:checked')?.value || 'default'
    for (const option of ['default','electric','gas','unknown']) find(option+'-note').hidden = selected !== option
  }
  const form = find('pm-form')
  const tools = find('pm-tools')
  if (tools) {
    const toggle = document.createElement('button')
    toggle.type = 'button'
    toggle.className = 'btn btn--primary'
    toggle.setAttribute('aria-controls',form.id)
    function syncToggle() {
      toggle.setAttribute('aria-expanded',String(form.open))
      toggle.textContent = form.open ? 'Close checklist' : 'Complete the checklist online'
    }
    toggle.onclick = () => { form.open = !form.open }
    form.addEventListener('toggle',syncToggle)
    syncToggle()
    tools.prepend(toggle)
    form.querySelector('summary').style.display = 'none'
  }
  document.querySelectorAll('a[href="#checklist"]').forEach(link => {
    link.addEventListener('click', () => { form.open = true })
  })
  function jump() {
    if(location.hash === '#checklist') form.open = true
    if(location.hash === '#comparison') find('comparison').open = true
    if(location.hash === '#resident-guide') find('resident-guide').focus()
  }
  window.addEventListener('hashchange',jump)
  window.addEventListener('pageshow',refresh)
  jump()
  checklist.addEventListener('change',refresh)
  bar.hidden = print.hidden = false
  next.onclick = () => {
    const row = pending()
    const target = row ? row.querySelector('input') : checklist.querySelector('[name=fuel]:checked') ? print : choices[0]
    target.focus({preventScroll:true})
    ;(row || target.closest('fieldset') || print).scrollIntoView({block:'center'})
  }
  const address = find('pm-address')
  const printAddress = () => { find('pm-print-address').textContent = address.value }
  address.addEventListener('input',printAddress)
  window.addEventListener('beforeprint',printAddress)
  print.onclick = () => {
    printAddress()
    const invalid = readings.find(field=>!field.validity.valid)
    if(invalid){ meter.open=true; invalid.focus(); invalid.reportValidity(); return }
    const y = window.scrollY
    const wasOpen = meter.open
    if(readings.some(field=>field.value)) meter.open=true
    document.body.classList.add('pm-printing')
    window.addEventListener('afterprint', () => {
      meter.open=wasOpen
      document.body.classList.remove('pm-printing')
      requestAnimationFrame(() => window.scrollTo(0,y))
    }, {once:true})
    window.print()
  }
  refresh()
  const reset = find('clear-checks')
  reset.hidden = false
  reset.onclick = () => {
    if ((checklist.querySelector(':checked') || [...checklist.querySelectorAll('.pm-meta input')].some(el=>el.value)) && !confirm('Clear all checklist entries?')) return
    checklist.querySelectorAll('input').forEach(input => {if(input.type==='radio') input.checked=false; else input.value=''})
    classify()
    meter.open=false
    printAddress()
    refresh()
    checklist.querySelector('h2').tabIndex=-1
    checklist.querySelector('h2').focus()
  }
  const meter = find('staff-meter')
  const readings = [...meter.querySelectorAll('input')]
  function classify() {
    for(const field of readings){
      const output = field.nextElementSibling
      const v = field.value
      const grade = !v ? '' : !/^[0-9]+$/.test(v) ? 'Enter whole pascals without a sign' : +v <= 12 ? 'Restricted' : +v <= 24 ? 'Marginal' : 'Adequate'
      output.textContent = grade
      field.setAttribute('aria-invalid', String(grade.startsWith('Enter')))
    }
  }
  meter.addEventListener('input',classify)
  window.addEventListener('pageshow',classify)
  classify()
})()
