const contrastButton = document.querySelector('.contrast-toggle');
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

if (contrastButton) {
  contrastButton.addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
    const isHighContrast = document.body.classList.contains('high-contrast');
    contrastButton.setAttribute('aria-pressed', String(isHighContrast));
    contrastButton.textContent = isHighContrast
      ? 'Desativar alto contraste'
      : 'Ativar alto contraste';
  });
}

if (form && status) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    status.textContent = `Obrigado, ${name || 'usuário'}! Sua mensagem foi recebida.`;
    form.reset();
  });
}