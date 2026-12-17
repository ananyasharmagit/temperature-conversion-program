const form = document.getElementById("converter-form");
const tempInput = document.getElementById("temp-input");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");
const swapBtn = document.getElementById("swap-btn");
const resultEl = document.getElementById("result");

const unitSymbols = {
  C: "°C",
  F: "°F",
  K: "K"
};

function toCelsius(value, unit) {
  if (unit === "F") return (value - 32) * (5 / 9);
  if (unit === "K") return value - 273.15;
  return value;
}

function fromCelsius(celsius, unit) {
  if (unit === "F") return (celsius * 9) / 5 + 32;
  if (unit === "K") return celsius + 273.15;
  return celsius;
}

function formatNumber(num) {
  const rounded = Number.parseFloat(num.toFixed(2));
  return Object.is(rounded, -0) ? 0 : rounded;
}

function convertTemperature() {
  const raw = tempInput.value.trim();

  if (raw === "") {
    resultEl.textContent = "Please enter a temperature value.";
    resultEl.classList.add("error");
    return;
  }

  const value = Number(raw);

  if (Number.isNaN(value) || !Number.isFinite(value)) {
    resultEl.textContent = "Please enter a valid number.";
    resultEl.classList.add("error");
    return;
  }

  const from = fromUnit.value;
  const to = toUnit.value;
  const celsius = toCelsius(value, from);

  if (celsius < -273.15 - 1e-9) {
    resultEl.textContent = "Temperature cannot be below absolute zero (-273.15°C / 0 K).";
    resultEl.classList.add("error");
    return;
  }

  const converted = from === to ? value : fromCelsius(celsius, to);

  resultEl.classList.remove("error");
  resultEl.textContent = `${formatNumber(value)}${unitSymbols[from]} = ${formatNumber(converted)}${unitSymbols[to]}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  convertTemperature();
});

swapBtn.addEventListener("click", () => {
  const temp = fromUnit.value;
  fromUnit.value = toUnit.value;
  toUnit.value = temp;

  if (tempInput.value.trim() !== "") {
    convertTemperature();
  }
});