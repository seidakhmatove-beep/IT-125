const amountInput = document.querySelector('#currency-amount');
const fromSelect = document.querySelector('#currency-from');
const toSelect = document.querySelector('#currency-to');
const result = document.querySelector('#currency-result');
const message = document.querySelector('#currency-message');
const convertButton = document.querySelector('#convert-currency');
let currencies = [];

function fillCurrencyOptions() {
  const options = currencies.map((currency) => {
    const option = document.createElement('option');
    option.value = currency.id;
    option.textContent = currency.name;
    return option;
  });
  fromSelect.replaceChildren(...options.map((option) => option.cloneNode(true)));
  toSelect.replaceChildren(...options.map((option) => option.cloneNode(true)));
  fromSelect.value = currencies[0].id;
  toSelect.value = currencies[1].id;
}

function convertCurrency() {
  const amount = Number(amountInput.value);
  const fromCurrency = currencies.find((currency) => currency.id === fromSelect.value);
  const toCurrency = currencies.find((currency) => currency.id === toSelect.value);

  if (!Number.isFinite(amount) || amount <= 0 || !fromCurrency || !toCurrency) {
    message.textContent = 'Введите число больше нуля.';
    result.textContent = '—';
    return;
  }

  const convertedAmount = amount * fromCurrency.rate / toCurrency.rate;
  result.textContent = `${new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 4 }).format(convertedAmount)} ${toCurrency.symbol}`;
  message.textContent = `${new Intl.NumberFormat('ru-RU').format(amount)} ${fromCurrency.symbol} =`;
}

convertButton.addEventListener('click', convertCurrency);
amountInput.addEventListener('input', () => {
  if (amountInput.value) convertCurrency();
});
fromSelect.addEventListener('change', convertCurrency);
toSelect.addEventListener('change', convertCurrency);

fetch('js/currencies.json')
  .then((response) => {
    if (!response.ok) throw new Error('Не удалось загрузить список валют');
    return response.json();
  })
  .then((data) => {
    if (!Array.isArray(data) || data.length < 5) throw new Error('В JSON должно быть не менее пяти валют');
    currencies = data;
    fillCurrencyOptions();
    convertCurrency();
  })
  .catch(() => {
    message.textContent = 'Не удалось загрузить валюты. Откройте страницу через Live Server.';
    convertButton.disabled = true;
  });
