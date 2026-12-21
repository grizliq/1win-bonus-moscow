const form = document.querySelector('#turnover');
const output = form.querySelector('output');
const currency = new Intl.NumberFormat('ru-RU', {style:'currency', currency:'RUB', maximumFractionDigits:2});
function calculate() {
  const values = [...form.querySelectorAll('input')];
  if (values.some(field => !field.validity.valid)) {
    output.textContent = 'Проверьте значения полей. Зачёт может составлять от 0 до 100%.';
    return;
  }
  const [amount, factor, rate, done] = values.map(field => field.valueAsNumber);
  const remaining = Math.max(0, amount * factor - done);
  if (!remaining) output.textContent = 'Требуемый оборот выполнен';
  else if (!rate) output.textContent = 'При нулевом зачёте оборот по этой игре не учитывается';
  else output.textContent = 'Осталось ставок на ' + currency.format(remaining * 100 / rate);
}
form.addEventListener('input', calculate);
form.addEventListener('reset', () => requestAnimationFrame(calculate));
form.addEventListener('submit', event => event.preventDefault());
calculate();
