const celsiusInput  = document.getElementById("Celsius");
const btnFahrenheit = document.getElementById("Fahrenheit");
const btnKelvin     = document.getElementById("Kelvin");
const resultado   = document.getElementById("resultado");

btnFahrenheit.addEventListener("click", function () {
  const c = parseFloat(celsiusInput.value);
  if (isNaN(c)) { 
    resultado.textContent = "Ingresa un valor válido en °C"; 
    return; }
  const f = ((c * 1.8) + 32).toFixed(2); 
  resultado.textContent = c + " °C = " + f + " °F";
});

btnKelvin.addEventListener("click", function () {
  const c = parseFloat(celsiusInput.value);
  if (isNaN(c)) { 
    resultado.textContent = "Ingresa un valor válido en °C"; 
    return; }
  const k = (c + 273.15).toFixed(2);  
  resultado.textContent = c + " °C = "+ k + " K" ;
});









