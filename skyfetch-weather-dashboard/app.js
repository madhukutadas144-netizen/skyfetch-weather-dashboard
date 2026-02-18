let apiKey = "YOUR_API_KEY_HERE";

// WeatherApp Constructor Function
function WeatherApp() {
    // Store DOM references for better performance
    this.cityEl = document.getElementById('city');
    this.tempEl = document.getElementById('temperature');
    this.descEl = document.getElementById('description');
    this.iconEl = document.getElementById('icon');
    this.errorEl = document.getElementById('error');
    this.apiKeyInput = document.getElementById('apiKeyInput');
    this.cityInput = document.getElementById('cityInput');
    this.fetchBtn = document.getElementById('fetchBtn');
    this.forecastContainer = document.getElementById('forecast-container');
}

// Initialize the app
WeatherApp.prototype.init = function() {
    // Populate apiKeyInput with stored key if available
    const savedKey = localStorage.getItem('owm_api_key');
    if (this.apiKeyInput && savedKey) this.apiKeyInput.value = savedKey;

    // Bind event listeners
    if (this.fetchBtn) {
        this.fetchBtn.addEventListener('click', this.handleSearch.bind(this));
    }

    if (this.cityInput) {
        this.cityInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.handleSearch();
            }
        });
    }

    // Initial load
    this.getWeather('London');
};

// Handle search button click
WeatherApp.prototype.handleSearch = function() {
    const city = (this.cityInput && this.cityInput.value) ? this.cityInput.value.trim() : 'London';
    this.getWeather(city || 'London');
};

// Show welcome message
WeatherApp.prototype.showWelcome = function() {
    this.cityEl.innerText = 'Welcome to SkyFetch!';
    this.tempEl.innerText = 'Enter a city and click Fetch to get weather';
    this.descEl.innerText = '';
    this.iconEl.src = '';
    this.errorEl.innerText = '';
    this.forecastContainer.innerHTML = '';
};

// Show loading state
WeatherApp.prototype.showLoading = function() {
    this.cityEl.innerText = 'Loading...';
    this.tempEl.innerText = '';
    this.descEl.innerText = '';
    this.iconEl.src = '';
    this.errorEl.innerText = '';
    this.forecastContainer.innerHTML = '<p>Loading forecast...</p>';
};

// Show error message
WeatherApp.prototype.showError = function(message) {
    this.cityEl.innerText = 'Error';
    this.tempEl.innerText = '';
    this.descEl.innerText = message;
    this.iconEl.src = '';
    this.errorEl.innerText = message;
    this.forecastContainer.innerHTML = '';
};

// Display current weather
WeatherApp.prototype.displayWeather = function(data) {
    if (!data || !data.main) {
        this.showError('Invalid data received');
        return;
    }

    this.cityEl.innerText = data.name || 'Unknown';
    this.tempEl.innerText = 'Temperature: ' + Math.round(data.main.temp) + '°C';
    const desc = data.weather && data.weather[0] && data.weather[0].description ? data.weather[0].description : '';
    this.descEl.innerText = 'Condition: ' + desc;

    const iconCode = data.weather && data.weather[0] && data.weather[0].icon ? data.weather[0].icon : '';
    if (iconCode) {
        this.iconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        this.iconEl.alt = desc || 'weather icon';
    } else {
        this.iconEl.src = '';
    }
};

// Fetch forecast data
WeatherApp.prototype.getForecast = async function(city, apiKey) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${encodeURIComponent(apiKey)}&units=metric`;
    const response = await axios.get(url);
    return response.data;
};

// Process forecast data to get 5 days at noon
WeatherApp.prototype.processForecastData = function(forecastData) {
    if (!forecastData || !forecastData.list) return [];

    // Filter for noon forecasts (12:00:00) and take first 5
    const dailyForecasts = forecastData.list
        .filter(item => item.dt_txt.includes('12:00:00'))
        .slice(0, 5);

    return dailyForecasts.map(item => ({
        date: new Date(item.dt),
        temp: Math.round(item.main.temp),
        description: item.weather[0].description,
        icon: item.weather[0].icon
    }));
};

// Display forecast
WeatherApp.prototype.displayForecast = function(forecasts) {
    if (!forecasts || forecasts.length === 0) {
        this.forecastContainer.innerHTML = '<p>No forecast data available</p>';
        return;
    }

    const forecastHTML = forecasts.map(forecast => {
        const dayName = forecast.date.toLocaleDateString('en-US', { weekday: 'short' });
        return `
            <div class="forecast-card">
                <h4>${dayName}</h4>
                <img src="https://openweathermap.org/img/wn/${forecast.icon}@2x.png" alt="${forecast.description}" />
                <p class="temp">${forecast.temp}°C</p>
                <p class="desc">${forecast.description}</p>
            </div>
        `;
    }).join('');

    this.forecastContainer.innerHTML = forecastHTML;
};

// Main weather fetching function with Promise.all
WeatherApp.prototype.getWeather = async function(city) {
    // Determine API key priority: input -> stored -> file
    const keyFromInput = this.apiKeyInput && this.apiKeyInput.value ? this.apiKeyInput.value.trim() : null;
    const stored = localStorage.getItem('owm_api_key');
    const effectiveKey = keyFromInput || stored || apiKey;

    if (!effectiveKey || effectiveKey === 'YOUR_API_KEY_HERE') {
        this.showError('Set your OpenWeatherMap API key (either in the input or in app.js)');
        console.warn('OpenWeatherMap API key is missing');
        return;
    }

    // Save key if provided in input
    if (keyFromInput) localStorage.setItem('owm_api_key', keyFromInput);

    this.showLoading();

    try {
        // Fetch both current weather and forecast simultaneously
        const [currentWeather, forecastData] = await Promise.all([
            axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${encodeURIComponent(effectiveKey)}&units=metric`),
            this.getForecast(city, effectiveKey)
        ]);

        // Display current weather
        this.displayWeather(currentWeather.data);

        // Process and display forecast
        const processedForecast = this.processForecastData(forecastData);
        this.displayForecast(processedForecast);

        console.log('Weather Data:', currentWeather.data);
        console.log('Forecast Data:', forecastData);

    } catch (error) {
        console.error('Error fetching weather:', error);
        if (error.response && error.response.data && error.response.data.message) {
            this.showError(error.response.data.message);
        } else {
            this.showError('Unable to fetch weather. Check console for details.');
        }
    }
};

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new WeatherApp();
    app.init();
});
