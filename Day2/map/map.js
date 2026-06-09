function celsiusToFahrenheit(celsius) {
  return celsius.map(temp => (temp * 9) / 5 + 32);
}

module.exports = celsiusToFahrenheit;

const celsius = [25, 30,35];
const fahrenheit = celsiusToFahrenheit(celsius);
console.log("Celsius:   ", celsius);
console.log("Fahrenheit:", fahrenheit);
