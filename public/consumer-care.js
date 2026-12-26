(() => {
  const find = id => document.getElementById(id)
  const checklist = find('checklist')
  const choices = checklist.querySelectorAll('input[name=fuel]')
  const rows = [...checklist.querySelectorAll('.pm-row')]
  const bar = find('pm-progress')
  const print = find('pm-print')
  const next = find('pm-next')
  function pending() { return rows.find(row => !row.querySelector(':checked')) }
  function advice(count) {
    const result = find('next-step')
    result.hidden = count !== rows.length
    if (result.hidden) return
    const answers = rows.map(row => row.querySelector(':checked').value)
    const tips = []
    if (answers.slice(4).includes('1')) tips.push('Turn off the dryer. Correct any blockage or damage before using it again.')
    if (answers[4] === '1') tips.push('Straighten any kink you can safely reach without moving the dryer. Replace a crushed or torn duct.')
    if (answers[5] === '1') tips.push('If you can safely reach the outside vent from the ground, clear lint and remove any screen. Keep the flap in place and check that it moves freely.')
    if (answers.slice(4).includes('1')) tips.push('If you can’t safely reach or fix the problem, call a dryer vent professional.')
    if (answers[0] === '1') tips.push('Check the washer’s spin cycle. Clothes that are still soaking wet take longer to dry.')
    if (answers[1] === '1') tips.push('Split the load so the clothes can tumble freely.')
    if (answers[2] === '1') tips.push('Clean and reinstall the lint screen before using the dryer.')
    if (answers[3] === '1') tips.push('Check the cycle setting. If the dryer stays cold on a heated cycle, arrange appliance service.')
    if (answers.includes('2')) tips.push('Leave hard-to-reach areas to a professional. An unchecked item may still be causing the problem.')
    if (!tips.length) tips.push('These checks can’t rule out a hidden blockage. If drying still takes too long, ask a professional to test airflow.')
    result.querySelector('ul').replaceChildren(...tips.map(tip => {
      const item = document.createElement('li')
      item.textContent = tip
      return item
    }))
  }
  function refresh() {
    const count = rows.filter(row => row.querySelector(':checked')).length
    advice(count)
    updateReport()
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
  // Keep the report available throughout print preview, even after Safari fires afterprint.
  const report = document.createElement('section')
  report.id = 'dryer-report'
  document.body.append(report)
  function updateReport() {
    report.replaceChildren()
    function add(tag, text, parent = report) {
      const node = document.createElement(tag)
      node.textContent = text
      parent.append(node)
      return node
    }
    function answer(group) {
      return group.querySelector(':checked')?.closest('label').textContent.trim() || 'Not answered'
    }
    add('b', 'Dryer Vent Safety Council™')
    add('h2', 'Long Drying Times Troubleshooting Checklist')
    add('p', 'Dryer type: ' + answer(choices[0].closest('fieldset')))
    const table = add('table', '')
    rows.forEach((row, index) => {
      const tr = table.insertRow()
      add('th', (index + 1) + '. ' + row.querySelector('div span').textContent, tr).scope = 'row'
      add('td', answer(row), tr)
    })
    add('p', checklist.querySelector('.pm-stop').textContent + ' ' + checklist.querySelector('.warning').textContent).className = 'safety'
    if (!find('next-step').hidden) {
      add('h3', 'What to do next')
      report.append(find('next-step').querySelector('ul').cloneNode(true))
    }
    add('b', 'DVSafe.org/find-a-professional')
    document.body.classList.toggle('print-checklist', form.open)
  }
  form.addEventListener('toggle', updateReport)
  window.addEventListener('beforeprint', updateReport)
  print.onclick = () => {
    refresh()
    window.print()
  }
  refresh()
  const reset = find('clear-checks')
  reset.hidden = false
  reset.onclick = () => {
    if ((checklist.querySelector(':checked')) && !confirm('Clear all checklist entries?')) return
    checklist.querySelectorAll('input').forEach(input => {if(input.type==='radio') input.checked=false; else input.value=''})
    refresh()
    checklist.querySelector('h2').tabIndex=-1
    checklist.querySelector('h2').focus()
  }
})()
