async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const apiKey = "7f09c983065aba84659b3259c42214b5";

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&units=metric&appid=${apiKey}`;
    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            alert("City not found");
            return;
        }

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temperature").innerText = 
            `🌡 Temperature: ${data.main.temp}°C`;
        document.getElementById("description").innerText = 
            `☁ ${data.weather[0].description}`;
        document.getElementById("humidity").innerText = 
            `💧 Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").innerText = 
            `🌬 Wind: ${data.wind.speed} m/s`;

        const icon = data.weather[0].icon;
        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${icon}@2x.png`;

    } catch (error) {
        alert("Error fetching weather data");
    }
}