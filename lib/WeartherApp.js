const API_KEY = "71c67b1d57a746e1966be40115b0b43b"
const BASE_URL = "https://api.openweathermap.org/data/2.5/"

export async function getWeatherByCity(city) {
  const res = await fetch(
    `${BASE_URL}weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  return await res.json();
}

export async function getForecastByCity(city) {
  const res = await fetch(
    `${BASE_URL}forecast?q=${city}&appid=${API_KEY}&units=metric`
  );
    return await res.json();
}

export async function getWeatherByCoords(lat, lon) {
  const res = await fetch(
    `${BASE_URL}weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
  return await res.json();
}