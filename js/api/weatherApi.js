export async function getCityCoordinates(cityName) {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&countryCode=MA`,
  );
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error(`City not found`);
  }
  return data.results[0];
}

export async function getCurrentWeather(latitude, longitude) {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`,
  );
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  const data = await response.json();
  return data.current;
}

export async function getWeatherByCity(cityName) {
  const coordinates = await getCityCoordinates(cityName);
  const latitude = coordinates.latitude;
  const longitude = coordinates.longitude;

  const results = await getCurrentWeather(latitude, longitude);
  return results;
}
