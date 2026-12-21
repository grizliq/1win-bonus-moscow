const stages = Array.from(document.querySelectorAll('.pack-steps button'));
const formatted = new Intl.NumberFormat('ru-RU');
const total = stages.reduce((sum, stage) => sum + Number(stage.dataset.spins), 0);
function selectStage(selected) {
  const button = stages[selected];
  const cumulative = stages.slice(0, selected + 1).reduce((sum, stage) => sum + Number(stage.dataset.spins), 0);
  stages.forEach((stage, index) => stage.setAttribute('aria-pressed', String(index === selected)));
  document.querySelector('[data-credit]').textContent = '+' + formatted.format(1000 * Number(button.dataset.rate) / 100) + ' ₽';
  document.querySelector('[data-spin]').textContent = button.dataset.spins + ' FS';
  document.querySelector('[data-total]').textContent = cumulative + ' из ' + total + ' FS суммарно';
}
stages.forEach((button, index) => {
  button.addEventListener('click', () => selectStage(index));
});
