const apiKey = "9f945964f8c6c9b1ca1eeb8121a4f063";
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherInfo = document.querySelector(".weather-info");

function searchCity() {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    } else {
        displayError("Please enter a city name.");
    }
}

async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
        displayError("City not found");
        return;
        }
        const data = await response.json();
        displayWeather(data);

        const lat = data.coord.lat;
        const lon = data.coord.lon;

        getAqi(lat,lon);

    } catch (error) {
            displayError(error.message);
        }
}

async function getAqi(lat,lon){
    const url2=`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`
    try{
        const response2 = await fetch(url2);
        if (!response2.ok) {
        displayError("Could not find AQI");
        return;
        }
        const data2 = await response2.json();
        displayAqi(data2);
    } catch (error){}
}

function displayWeather(data) {
    weatherInfo.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Weather: ${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind Speed: ${data.wind.speed} m/s</p>
    `;
}

function displayAqi(data2) {
    const aqi = data2.list[0].main.aqi;
    const comp = data2.list[0].components;

    const aqiMeaning = {
        1: "Good 😀",
        2: "Fair 🙂",
        3: "Moderate 😐",
        4: "Poor 😷",
        5: "Very Poor ☠️"
    };

    weatherInfo.innerHTML += `
        <h3>Air Quality</h3>
        <p><strong>AQI:</strong> ${aqi} (${aqiMeaning[aqi] || "Unknown"})</p>
        <p><strong>PM2.5:</strong> ${comp.pm2_5} µg/m³</p>
        <p><strong>PM10:</strong> ${comp.pm10} µg/m³</p>
    `;
}


function displayError(message) {
    weatherInfo.innerHTML = `<p class="error">${message}</p>`;
}