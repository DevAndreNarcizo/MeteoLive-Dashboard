const apiKey = '85fec21e27bdfa3ca2cffc131e25cbd1';
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&lang=pt_br&q=';
const forecastUrl = 'https://api.openweathermap.org/data/2.5/forecast?units=metric&lang=pt_br&q=';
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const currentWeather = document.getElementById('current-weather');
const forecast = document.getElementById('forecast');

// Mapeamento de ícones personalizados
const iconMap = {
    '01d': 'fas fa-sun', // Sol
    '01n': 'fas fa-moon', // Lua
    '02d': 'fas fa-cloud-sun', // Sol entre nuvens
    '02n': 'fas fa-cloud-moon', // Lua entre nuvens
    '03d': 'fas fa-cloud', // Nuvens dispersas
    '03n': 'fas fa-cloud', // Nuvens dispersas
    '04d': 'fas fa-cloud-meatball', // Nuvens carregadas
    '04n': 'fas fa-cloud-meatball', // Nuvens carregadas
    '09d': 'fas fa-cloud-showers-heavy', // Chuva moderada
    '09n': 'fas fa-cloud-showers-heavy', // Chuva moderada
    '10d': 'fas fa-cloud-sun-rain', // Sol com chuva
    '10n': 'fas fa-cloud-moon-rain', // Lua com chuva
    '11d': 'fas fa-bolt', // Tempestade
    '11n': 'fas fa-bolt', // Tempestade
    '13d': 'fas fa-snowflake', // Neve
    '13n': 'fas fa-snowflake', // Neve
    '50d': 'fas fa-smog', // Névoa
    '50n': 'fas fa-smog', // Névoa
};

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
        getForecast(city);
    } else {
        currentWeather.innerHTML = '<p>Por favor, insira o nome de uma cidade.</p>';
        forecast.innerHTML = '';
    }
});

async function getWeather(city) {
    currentWeather.innerHTML = '<p>Carregando...</p>';
    try {
        const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);
        if (!response.ok) throw new Error('Cidade não encontrada');
        const data = await response.json();
        displayCurrentWeather(data);
    } catch (error) {
        currentWeather.innerHTML = `<p>${error.message}</p>`;
    }
}

async function getForecast(city) {
    forecast.innerHTML = '<p>Carregando previsão...</p>';
    try {
        const response = await fetch(`${forecastUrl}${city}&appid=${apiKey}`);
        if (!response.ok) throw new Error('Previsão não encontrada');
        const data = await response.json();
        displayForecast(data);
    } catch (error) {
        forecast.innerHTML = `<p>${error.message}</p>`;
    }
}

function displayCurrentWeather(data) {
    const iconClass = iconMap[data.weather[0].icon] || 'fas fa-question-circle'; // Ícone padrão caso não encontrado
    currentWeather.innerHTML = `
        <h2>Clima Atual</h2>
        <div class="details">
            <div>
                <i class="${iconClass}" style="font-size: 50px;"></i>
                <p>${data.weather[0].description}</p>
            </div>
            <div>
                <p>Temperatura: ${data.main.temp}°C</p>
                <p>Sensação: ${data.main.feels_like}°C</p>
            </div>
            <div>
                <p>Umidade: ${data.main.humidity}%</p>
                <p>Vento: ${data.wind.speed} m/s</p>
            </div>
        </div>
    `;
}

function displayForecast(data) {
    const forecastDays = data.list.filter((_, index) => index % 8 === 0); // Pegar previsão a cada 24h
    forecast.innerHTML = `
        <h2>Previsão de 5 Dias</h2>
        <div class="details">
            ${forecastDays.map(day => {
                const iconClass = iconMap[day.weather[0].icon] || 'fas fa-question-circle'; // Ícone padrão caso não encontrado
                return `
                    <div>
                        <p>${new Date(day.dt_txt).toLocaleDateString('pt-BR')}</p>
                        <i class="${iconClass}" style="font-size: 40px;"></i>
                        <p>${day.weather[0].description}</p>
                        <p>Temp: ${day.main.temp}°C</p>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}
