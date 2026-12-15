let celsius = Number(prompt("Enter temperature in Celsius: "));
let fahrenheit = (celsius * 9 / 5) + 32;
console.log(celsius + "°C = " + fahrenheit + "°F");
function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}
let temperature = Number(prompt("Enter temperature in Fahrenheit: "));
console.log(temperature + "°F = " + fahrenheitToCelsius(temperature) + "°C");
