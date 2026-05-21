
const cityInput = document.getElementById("cityInput");
const suggestions = document.getElementById("suggestions");

/* Loader */

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    },1000);

});

/* Theme Toggle */

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

});

/* Dynamic Weather Effects */

const rain = document.getElementById("rain");

function clearEffects(){

    rain.innerHTML = "";

}

/* Rain Effect */

function createRain(){

    clearEffects();

    for(let i=0;i<80;i++){

        const drop = document.createElement("div");

        drop.classList.add("drop");

        drop.style.left =
        Math.random() * 100 + "%";

        drop.style.animationDuration =
        0.5 + Math.random() + "s";

        drop.style.opacity =
        Math.random();

        rain.appendChild(drop);

    }

}

/* Snow Effect */

function createSnow(){

    clearEffects();

    for(let i=0;i<50;i++){

        const snow = document.createElement("div");

        snow.classList.add("snow");

        snow.style.left =
        Math.random() * 100 + "%";

        snow.style.animationDuration =
        3 + Math.random() * 5 + "s";

        snow.style.opacity =
        Math.random();

        snow.style.width =
        snow.style.height =
        5 + Math.random() * 10 + "px";

        rain.appendChild(snow);

    }

}

/* Clear Effect */

function createSunny(){

    clearEffects();

}

/* Suggestions */

cityInput.addEventListener("input", async () => {

    const query = cityInput.value;

    if(query.length < 2){

        suggestions.innerHTML = "";

        return;

    }

    const response = await fetch(
        `https://your-backend.onrender.com/forecast/${city}`
    );

    const data = await response.json();

    suggestions.innerHTML = "";

    data.forEach(city => {

        const div = document.createElement("div");

        div.innerHTML = `${city.name}, ${city.country}`;

        div.onclick = () => {

            cityInput.value = city.name;

            suggestions.innerHTML = "";

            getWeather();

        };

        suggestions.appendChild(div);

    });

});

/* AI Message */

function generateMessage(weather){

    if(weather.includes("cloud")){

        return "Cloudy vibes with cozy mood ☁😌";

    }

    if(weather.includes("rain")){

        return "Take umbrella with you ☔";

    }

    if(weather.includes("clear")){

        return "Perfect weather for selfies 📸☀";

    }

    if(weather.includes("snow")){

        return "Frozen aesthetic unlocked ❄";

    }

    return "Weather feels amazing today ✨";

}

/* Current Location */

function getLocationWeather(){

    navigator.geolocation.getCurrentPosition(async position => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

       const weatherResponse = await fetch(
          `http://localhost:3000/weather/${city}`);
        

        const data = await weatherResponse.json();

        cityInput.value = data.name;

        getWeather();

    });

}

/* Weather */

async function getWeather(){

    const city = cityInput.value || "Mumbai";

    try{

        /* Current Weather */

        const weatherResponse = await fetch(
        `https://your-backend.onrender.com/weather/${city}`
       );

        const weatherData = await weatherResponse.json();

        document.getElementById("temp").innerHTML =
        Math.round(weatherData.main.temp) + "°C";

        document.getElementById("city").innerHTML =
        weatherData.name;

        document.getElementById("description").innerHTML =
        weatherData.weather[0].description;

        document.getElementById("humidity").innerHTML =
        weatherData.main.humidity + "%";

        document.getElementById("wind").innerHTML =
        weatherData.wind.speed + " km/h";

        document.getElementById("feels").innerHTML =
        Math.round(weatherData.main.feels_like) + "°C";

        document.getElementById("visibility").innerHTML =
        (weatherData.visibility / 1000).toFixed(1) + " km";

        document.getElementById("date").innerHTML =
        new Date().toDateString();

       document.getElementById("aiMessage").innerHTML =
generateMessage(
    weatherData.weather[0].main.toLowerCase()
);

/* Weather Based Effects */

const weatherType =
weatherData.weather[0].main.toLowerCase();

if(weatherType.includes("rain")){

    createRain();

}

else if(weatherType.includes("snow")){

    createSnow();

}

else{

    createSunny();

}

        const icon = weatherData.weather[0].icon;

        document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${icon}@4x.png`;

        /* Forecast */

        const forecastResponse = await fetch(
            `https://your-backend.onrender.com/weather/${city}`
        );

        const forecastData = await forecastResponse.json();

        const forecastContainer =
        document.getElementById("forecastContainer");

        forecastContainer.innerHTML = "";

        const dailyForecast =
        forecastData.list.filter(item =>
            item.dt_txt.includes("12:00:00")
        );

        dailyForecast.forEach(day => {

            const div = document.createElement("div");

            div.classList.add("forecast-card");

            div.innerHTML = `
                <h3>
                    ${new Date(day.dt_txt)
                    .toLocaleDateString("en-US",{weekday:"short"})}
                </h3>

                <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">

                <p>${Math.round(day.main.temp)}°C</p>

                <small>${day.weather[0].main}</small>
            `;

            forecastContainer.appendChild(div);

        });

    }

    catch(error){

        alert("City not found 😭");

    }

}

getWeather();