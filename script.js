

const weatherForm = document.querySelector(".weatherform");
const cityInput = document.querySelector(".cityinput");
const card = document.querySelector(".card");

const apiKey = "c12d14c77fdb5f1a4aff1c051594bfec"

weatherForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city) {
        try {
            const weatherData = await getWeatherData(city);
            const forecastData = await getForecastData(city);
            displayWeather(weatherData, forecastData);
        } catch (error) {
            displayError("Could not fetch weather data.");
        }
    }
});

async function getWeatherData(city) {
    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not fetch weather");
    }

    return await response.json();
}

async function getForecastData(city) {
    const url =
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not fetch forecast");
    }

    return await response.json();
}

function displayWeather(weatherData, forecastData) {
    card.classList.remove("hidden");

    const {
        name,
        main: { temp, humidity },
        weather
    } = weatherData;

    let forecastHTML = "";


const dailyForecasts = forecastData.list.filter(item =>
    item.dt_txt.includes("12:00:00")
);


dailyForecasts.slice(1, 6).forEach(day => {

    const date = new Date(day.dt_txt).toLocaleDateString("en-US", {
        weekday: "short"
    });

    forecastHTML += `
        <div class="border-t py-2">
            <p class="font-medium">${date}</p>
            <p>${Math.round(day.main.temp)}°C</p>
        </div>
    `;
});




    card.innerHTML = `
        <h1 class="text-2xl font-bold">${name}</h1>

        <p class="text-4xl mt-2">
            ${Math.round(temp)}°C
        </p>

        <p class="capitalize text-lg">
            ${weather[0].description}
        </p>

        <p class="mt-2">
            Humidity: ${humidity}%
        </p>

        <button class="toggleBtn border p-2 rounded mt-3 bg-[#BBDCE5]">
            Show °F
        </button>

        <div class="forecast mt-4">
            <h2 class="font-bold">Next Days</h2>
            ${forecastHTML}
        </div>
    `;

    let isCelsius = true;

    document.querySelector(".toggleBtn").addEventListener("click", () => {
        const tempElement = card.querySelector("p.text-4xl");

        if (isCelsius) {
            const fahrenheit = (temp * 9 / 5) + 32;
            tempElement.textContent = `${Math.round(fahrenheit)}°F`;
            document.querySelector(".toggleBtn").textContent = "Show °C";
        } else {
            tempElement.textContent = `${Math.round(temp)}°C`;
            document.querySelector(".toggleBtn").textContent = "Show °F";
        }

        isCelsius = !isCelsius;
    });
}

function displayError(message) {
    card.classList.remove("hidden");

    card.innerHTML = `
        <p class="text-red-600 text-xl">
            ${message}
        </p>
    `;
}