const stages = Array.from(document.querySelectorAll('.pack-steps button'));
const formatted = new Intl.NumberFormat('ru-RU');

function spinRange(items) {
  const minimum = items.reduce((sum, item) => sum + Number(item.dataset.spins), 0);
  const maximum = items.reduce((sum, item) => sum + Number(item.dataset.max), 0);
  return (minimum === maximum ? minimum : minimum + '–' + maximum) + ' FS';
}

function selectStage(selected) {
  const button = stages[selected];
  stages.forEach((stage, index) => stage.setAttribute('aria-pressed', String(index === selected)));
  document.querySelector('[data-credit]').textContent = '+' + formatted.format(1000 * Number(button.dataset.rate) / 100) + ' ₽';
  document.querySelector('[data-spin]').textContent = spinRange([button]);
  document.querySelector('[data-total]').textContent = 'Всего ' + spinRange(stages.slice(0, selected + 1));
}

stages.forEach((button, index) => {
  button.addEventListener('click', () => selectStage(index));
});
