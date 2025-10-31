const rates = {
  USD: 1,
  EUR: 0.95,
  GBP: 0.82,
  JPY: 149.3,
  CNY: 7.2,
  CAD: 1.38,
  AUD: 1.55,
  CHF: 0.91,
  MXN: 18.2,
  BRL: 5.1,
  KRW: 1375,
  INR: 83.1,
  RUB: 92.3,
  ARS: 975,
  CLP: 950,
  COP: 4120,
  SEK: 10.9,
  NOK: 10.8,
  ZAR: 18.9,
  TRY: 34.5
};

// Llenar los menús desplegables
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

Object.keys(rates).forEach(currency => {
  const option1 = document.createElement("option");
  const option2 = document.createElement("option");
  option1.value = option2.value = currency;
  option1.textContent = option2.textContent = currency;
  fromCurrency.appendChild(option1);
  toCurrency.appendChild(option2);
});

fromCurrency.value = "USD";
toCurrency.value = "EUR";

document.getElementById("convertBtn").addEventListener("click", () => {
  const amount = parseFloat(document.getElementById("amount").value);
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const resultDiv = document.getElementById("result");
  const timeDiv = document.getElementById("timestamp");

  if (isNaN(amount) || amount <= 0) {
    resultDiv.textContent = "Por favor ingrese un monto válido.";
    timeDiv.textContent = "";
    return;
  }

  const result = (amount / rates[from]) * rates[to];
  resultDiv.textContent = `${amount} ${from} = ${result.toFixed(2)} ${to}`;
  
  const now = new Date();
  timeDiv.textContent = `Última conversión: ${now.toLocaleString()}`;
});