(() => {
  const find = id => document.getElementById(id)
  const checklist = find('checklist')
  const choices = checklist.querySelectorAll('input[name=fuel]')
  function refresh() {
    const selected = checklist.querySelector('input[name=fuel]:checked')?.value || 'default'
    for (const option of ['default','electric','gas','unknown']) find(option+'-note').hidden = selected !== option
  }
  function jump() {
    if(location.hash === '#comparison') find('comparison').open = true
    if(location.hash === '#resident-guide') find('resident-guide').focus()
  }
  window.addEventListener('hashchange',jump)
  window.addEventListener('pageshow',refresh)
  jump()
  choices.forEach(choice => choice.addEventListener('change',refresh))
  const reset = find('clear-checks')
  reset.hidden = false
  reset.onclick = () => {
    checklist.querySelectorAll('input').forEach(input => {input.checked=false})
    refresh()
    checklist.querySelector('input').focus()
  }
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.hidden=false
    button.onclick=async () => {
      const url = new URL('/property-management/#'+button.dataset.copy,location.origin).href
      const status = find('share-status')
      try {
        await navigator.clipboard.writeText(url)
        status.textContent = button.dataset.copy === 'resident-guide' ? 'Resident link copied. Paste it into your message.' : 'Checklist link copied. Answers are not included.'
      } catch {
        const input=document.createElement('input')
        input.readOnly=true
        input.value=url
        input.setAttribute('aria-label','Link to copy')
        status.replaceChildren('Copy this link ',input)
        input.select()
      }
    }
  })
})()
