function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const errorMessage = document.getElementById("errorMessage");
  const weatherCard = document.getElementById("weatherCard");

  if (!city) {
    errorMessage.textContent = "⚠️ Please enter a city or district name.";
    return;
  }

  errorMessage.textContent = "";

  document.getElementById("location").textContent = city;
  document.getElementById("temperature").textContent = "32 °C";
  document.getElementById("humidity").textContent = "65 %";
  document.getElementById("wind").textContent = "12 km/h";
  document.getElementById("condition").textContent = "Clear Sky";
  document.getElementById("advisory").textContent =
    "✅ Suitable weather for irrigation and field work.";

  weatherCard.style.display = "block";
}
