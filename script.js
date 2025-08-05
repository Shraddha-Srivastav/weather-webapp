const API_KEY = 'your key'; 

const userLocation = document.getElementById("userLocation");
const converter = document.getElementById("converter");
const weatherIcon = document.querySelector(".weatherIcon");
const temperature = document.querySelector(".temperature");
const feelsLike = document.querySelector(".feelsLike");
const description = document.querySelector(".description");
const date = document.querySelector(".date");
const city = document.querySelector(".city");
const HValue = document.getElementById("HValue");
const WValue = document.getElementById("WValue");
const SRValue = document.getElementById("SRVal");
const SSValue = document.getElementById("SSVal");
const CValue = document.getElementById("CValue");
const PValue = document.getElementById("PValue");
const Forecast = document.querySelector(".Forecast");
const UVValue = document.getElementById("UVValue"); 

converter.addEventListener('change', () => {
  if (userLocation.value) findUserLocation();
});

function findUserLocation() {
  const query = userLocation.value.trim();
  if (!query) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (data.cod !== 200) return alert(data.message);

      updateCurrentWeather(data);

      fetchForecast(data.coord.lat, data.coord.lon);
    });
}

function updateCurrentWeather(data) {
  const tempC = data.main.temp;
  const tempF = (tempC * 9/5) + 32;
  const isC = converter.value === "°C";

  temperature.innerHTML = isC ? `${Math.round(tempC)} °C` : `${Math.round(tempF)} °F`;
  feelsLike.innerHTML = `Feels like: ${Math.round(data.main.feels_like)} °C`;
  description.innerHTML = data.weather[0].description;
  city.innerHTML = `${data.name}, ${data.sys.country}`;
  date.innerHTML = new Date(data.dt * 1000).toLocaleString();
   
  weatherIcon.style.backgroundImage = `url(https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png)`;
  HValue.innerHTML = data.main.humidity + '%';
  WValue.innerHTML = data.wind.speed + ' m/s';
  CValue.innerHTML = data.clouds.all + '%';
  PValue.innerHTML = data.main.pressure + ' hPa';
  SRValue.innerHTML =  formatUnixTime(data.sys.sunrise);
  UVValue.innerHTML = "";
  SSValue.innerHTML =  formatUnixTime(data.sys.sunset);
}

function fetchForecast(lat, lon) {
  const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

  fetch(forecastURL)
    .then(res => res.json())
    .then(data => {
      Forecast.innerHTML = '';

      // Filter one forecast per day at 12:00:00
      const daily = data.list.filter(item => item.dt_txt.includes("12:00:00"));

      daily.forEach(item => {
        const div = document.createElement("div");
        const tempC = item.main.temp;
        const tempF = (tempC * 9/5) + 32;
        const temp = converter.value === "°C" ? `${Math.round(tempC)} °C` : `${Math.round(tempF)} °F`;

        div.innerHTML = `
          <p><strong>${new Date(item.dt_txt).toDateString()}</strong></p>
          <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png" />
          <p>${item.weather[0].description}</p>
          <p>${temp}</p>
        `;
        Forecast.appendChild(div);
      });
    });

}
function formatUnixTime(unix) {
  return new Date(unix * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}











