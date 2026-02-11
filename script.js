async function getWeather() {

  const city = document.getElementById("cityInput").value;
  const apiKey = "dbb3f11be8f7508a3ed9e21b8147a7b6";

  if(city === ""){
    alert("Please enter city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if(data.cod === "404"){
      document.getElementById("weatherResult").innerHTML = "City not found ❌";
      return;
    }

    document.getElementById("weatherResult").innerHTML = `
      <h3>${data.name}</h3>
      <p>🌡 Temperature: ${data.main.temp}°C</p>
      <p>🌥 Condition: ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
    `;

  } catch(error){
    document.getElementById("weatherResult").innerHTML = "Error fetching data ❌";
  }
}
