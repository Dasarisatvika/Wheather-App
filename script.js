const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherContainer = document.getElementById("weatherContainer");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) return alert("Enter a city");
  fetchWeather(city);
});

async function fetchWeather(city) {
  weatherContainer.innerHTML = "Loading...";
  try {
    // Default country = IN
    const res = await fetch(`http://localhost:5000/weather/${city}`);
    const data = await res.json();

    if (data.error) {
      weatherContainer.innerHTML = `<p>${data.error}</p>`;
      return;
    }

    // Current weather
    const current = data.current;
    let html = `
      <div class="weather-card">
        <h2>Current Weather in ${current.name}, ${current.sys.country}</h2>
        <p>Temp: ${current.main.temp}°C</p>
        <p>Humidity: ${current.main.humidity}%</p>
        <p>Wind: ${current.wind.speed} m/s</p>
        <p>${current.weather[0].description}</p>
        <img src="https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png" alt="icon">
      </div>
    `;

    // 5-day forecast (12:00 each day)
    const forecast = data.forecast.list.filter(item => item.dt_txt.includes("12:00:00"));
    html += `<h2>5-Day Forecast</h2>`;
    forecast.forEach(day => {
      html += `
        <div class="weather-card">
          <h3>${new Date(day.dt_txt).toDateString()}</h3>
          <p>Temp: ${day.main.temp}°C</p>
          <p>Humidity: ${day.main.humidity}%</p>
          <p>Wind: ${day.wind.speed} m/s</p>
          <p>${day.weather[0].description}</p>
          <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" alt="icon">
        </div>
      `;
    });

    weatherContainer.innerHTML = html;

  } catch (error) {
    console.error(error);
    weatherContainer.innerHTML = "<p>Error fetching weather data</p>";
  }
}
