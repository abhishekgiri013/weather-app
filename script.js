const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

const API_KEY = "a357ec4ccef1463482b172433260201";

searchBtn.addEventListener("click", () => {
  const city = cityInput.value;
  if (city === "") return;
  getWeather(city);
});

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
    );

    const data = await response.json();
   
    

    if (data.error) {
      weatherResult.textContent = "❌ City not found";
      return;
    }

    weatherResult.innerHTML = `
      <p>📍 City: ${data.location.name}</p>
      <p>🌡️ Temperature: ${data.current.temp_c} °C</p>
      <p>☁️ Condition: ${data.current.condition.text}</p>
    `;
  } catch (error) {
    weatherResult.textContent = "⚠️ Something went wrong";
  }
   
}
