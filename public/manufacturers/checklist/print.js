const printControl = document.getElementById('print');
printControl.hidden = false;
printControl.addEventListener('click', () => window.print());
document.querySelector('form').addEventListener('submit', event => event.preventDefault());
