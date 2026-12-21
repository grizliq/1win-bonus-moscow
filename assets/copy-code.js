for (const button of document.querySelectorAll('[data-copy]')) {
  const code = document.getElementById(button.dataset.copy);
  const output = button.closest('.offer-tile').querySelector('.copy-status');
  if (!code) continue;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      button.setAttribute('aria-label', 'Скопировать код ещё раз');
      output.textContent = 'Промокод скопирован.';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(code);
      output.textContent = 'Код выделен. Скопируйте его вручную.';
    }
  });
}
