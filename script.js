async function getWeather() {

  const city =
  document.getElementById("city").value;

  const apiKey = "bf7ab9ec1b50e3d97098ff925de95b91";

  const url =
  `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`;

  const response = await fetch(url);

  const data = await response.json();

  document.getElementById("cityName").innerText =
  data.name;

  document.getElementById("temperature").innerText =
  `Temperature: ${data.main.temp}°C`;

  document.getElementById("description").innerText =
  `Weather: ${data.weather[0].description}`;
}