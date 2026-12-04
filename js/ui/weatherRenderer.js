import { getWeatherByCity } from "../api/weatherApi.js";

const weatherForm = document.getElementById("weather-form");
const citySelect = document.getElementById("city-select");
const weatherLoader = document.getElementById("weather-loader");
const weatherError = document.getElementById("weather-error");
const weatherResult = document.getElementById("weather-result");

const weatherCity = document.getElementById("w-city");
const weatherTemperature = document.getElementById("w-temp");
const weatherWind = document.getElementById("w-wind");
const weatherAdvice = document.getElementById("w-advice");

weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = citySelect.value;

  if (city === "") {
    weatherError.textContent = "Please choose a city";
    weatherError.classList.remove("hidden");
    return;
  }

  weatherLoader.classList.remove("hidden");
  weatherResult.classList.add("hidden");
  weatherError.classList.add("hidden");

  try {
    const results = await getWeatherByCity(city);
    if (results.precipitation > 0) {
      weatherAdvice.textContent = "reducing outdoor watering";
    } else if (results.temperature_2m >= 30) {
      weatherAdvice.textContent = "monitor plant hydration";
    } else {
      weatherAdvice.textContent = "normal care";
    }
    weatherCity.textContent = city;
    weatherTemperature.textContent = `${results.temperature_2m} °C`;
    weatherWind.textContent = `${results.wind_speed_10m} km/h | ${results.precipitation} mm`;
    weatherResult.classList.remove("hidden");
  } catch (error) {
    weatherError.textContent = error.message;
    weatherError.classList.remove("hidden");
  } finally {
    weatherLoader.classList.add("hidden");
  }
});
