document.addEventListener('DOMContentLoaded', () => {
    // Configuration and constants
    const config = {
        apiBaseUrl: 'https://wttr.in',
        dom: {
            cityInput: document.getElementById('city-input'),
            searchButton: document.getElementById('search-button'),
            cityName: document.getElementById('city-name'),
            temperature: document.getElementById('temperature'),
            feelsLike: document.getElementById('feels-like'),
            dateTime: document.getElementById('date-time'),
            description: document.getElementById('description'),
            humidity: document.getElementById('humidity'),
            windSpeed: document.getElementById('wind-speed'),
            weatherIcon: document.getElementById('weather-icon'),
            loadingIndicator: document.getElementById('loading-indicator'),
            errorMessage: document.getElementById('error-message'),
            weatherCard: document.getElementById('weather-card'),
            sunriseTime: document.getElementById('sunrise-time'),
            sunsetTime: document.getElementById('sunset-time'),
            themeToggle: document.getElementById('theme-toggle'),
        }
    };

    // Mapping wttr.in weather codes (World Weather Online) to Font Awesome icons
    // Full list of codes: https://www.worldweatheronline.com/developer/api/docs/weather-codes.aspx
    const weatherIconMap = {
        113: 'fa-sun', // Clear/Sunny
        116: 'fa-cloud-sun', // Partly Cloudy
        119: 'fa-cloud', // Cloudy
        122: 'fa-cloud', // Overcast
        143: 'fa-smog', // Mist
        248: 'fa-smog', // Fog
        260: 'fa-smog', // Freezing Fog
        176: 'fa-cloud-showers-heavy', // Patchy rain possible
        185: 'fa-cloud-showers-heavy', // Patchy light drizzle
        263: 'fa-cloud-drizzle', // Patchy light drizzle
        266: 'fa-cloud-drizzle', // Light drizzle
        293: 'fa-cloud-rain', // Patchy light rain
        296: 'fa-cloud-rain', // Light rain
        299: 'fa-cloud-showers-heavy', // Moderate rain at times
        302: 'fa-cloud-showers-heavy', // Moderate rain
        305: 'fa-cloud-showers-heavy', // Heavy rain at times
        308: 'fa-cloud-showers-heavy', // Heavy rain
        356: 'fa-cloud-showers-heavy', // Moderate or heavy rain shower
        359: 'fa-cloud-showers-heavy', // Torrential rain shower
        281: 'fa-cloud-meatball', // Freezing drizzle
        284: 'fa-cloud-meatball', // Heavy freezing drizzle
        311: 'fa-cloud-meatball', // Light freezing rain
        314: 'fa-cloud-meatball', // Moderate or heavy freezing rain
        317: 'fa-cloud-sleet', // Light sleet
        320: 'fa-cloud-sleet', // Moderate or heavy sleet
        350: 'fa-cloud-meatball', // Ice pellets
        362: 'fa-cloud-sleet', // Light sleet showers
        365: 'fa-cloud-sleet', // Moderate or heavy sleet showers
        374: 'fa-cloud-meatball', // Light showers of ice pellets
        377: 'fa-cloud-meatball', // Moderate or heavy showers of ice pellets
        227: 'fa-snowflake', // Blowing snow
        230: 'fa-snowflake', // Blizzard
        323: 'fa-snowflake', // Patchy light snow
        326: 'fa-snowflake', // Light snow
        332: 'fa-snowflake', // Moderate snow
        335: 'fa-snowflake', // Patchy heavy snow
        338: 'fa-snowflake', // Heavy snow
        368: 'fa-snowflake', // Light snow showers
        371: 'fa-snowflake', // Moderate or heavy snow showers
        200: 'fa-cloud-bolt', // Thundery outbreaks possible
        386: 'fa-cloud-bolt', // Patchy light rain with thunder
        389: 'fa-cloud-bolt', // Moderate or heavy rain with thunder
        392: 'fa-cloud-bolt', // Patchy light snow with thunder
        395: 'fa-cloud-bolt', // Moderate or heavy snow with thunder
        'default': 'fa-question-circle' // Default icon for unknown conditions
    };

    // Function to get the appropriate Font Awesome icon class
    const getIconClass = (weatherCode) => {
        return weatherIconMap[weatherCode] || weatherIconMap['default'];
    };

    // Function to format and display the current date and time
    const updateDateTime = () => {
        const now = new Date();
        const options = {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
        };
        config.dom.dateTime.textContent = now.toLocaleDateString('en-US', options);
    };


    // UI state management functions
    const showLoading = () => {
        config.dom.loadingIndicator.classList.remove('hidden');
        config.dom.errorMessage.classList.add('hidden');
        config.dom.weatherCard.classList.add('hidden');
    };

    const hideLoading = () => {
        config.dom.loadingIndicator.classList.add('hidden');
    };

    const showError = (message) => {
        config.dom.errorMessage.textContent = message;
        config.dom.errorMessage.classList.remove('hidden');
        config.dom.weatherCard.classList.add('hidden'); // Hide weather card on error
        hideLoading();
    };

    const hideError = () => {
        config.dom.errorMessage.classList.add('hidden');
    };

    // Function to fetch weather data from wttr.in
    const fetchWeather = async (city) => {
        if (!city) {
            showError('Please enter a city name.');
            return;
        }

        showLoading();
        hideError();

        try {
            // wttr.in provides weather data in various formats, including JSON.
            // Using ?format=j1 for a more structured JSON response.
            const response = await fetch(`${config.apiBaseUrl}/${encodeURIComponent(city)}?format=j1`);

            if (!response.ok) {
                // wttr.in typically returns 200 OK even for invalid cities,
                // but this check is good practice for network issues.
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            // wttr.in returns 200 OK even for invalid cities, but current_condition might be empty
            if (!data.current_condition || data.current_condition.length === 0) {
                showError(`Weather data for "${city}" could not be found. Please check the spelling or try a different city.`);
                return;
            }

            const current = data.current_condition[0];
            const astronomy = data.weather[0].astronomy[0];

            const weatherDescription = current.weatherDesc[0].value;
            const weatherCode = current.weatherCode;

            // Update DOM with fetched data
            updateDateTime(); // Set the current date and time
            config.dom.cityName.textContent = data.nearest_area[0].areaName[0].value; // Use nearest_area for city name
            config.dom.temperature.textContent = `${current.temp_C}°C`;
            config.dom.feelsLike.textContent = `Feels like ${current.FeelsLikeC}°C`;
            config.dom.description.textContent = weatherDescription;
            
            // Safely update humidity and wind speed without using innerHTML
            config.dom.humidity.textContent = ` ${current.humidity}% Humidity`;
            config.dom.windSpeed.textContent = ` ${current.windspeedKmph} km/h Wind`;
            config.dom.sunriseTime.textContent = `${astronomy.sunrise} Sunrise`;
            config.dom.sunsetTime.textContent = `${astronomy.sunset} Sunset`;

            // Update weather icon
            // The classList property is safer and more expressive for manipulating classes
            config.dom.weatherIcon.className = 'fas'; // Reset classes
            config.dom.weatherIcon.classList.add(getIconClass(weatherCode));

            config.dom.weatherCard.classList.remove('hidden'); // Show the weather card
        } catch (error) {
            console.error('Error fetching weather data:', error);
            showError('Failed to retrieve weather data. Please check your network connection and try again.');
        } finally {
            hideLoading(); // Always hide loading indicator
        }
    };

    // Event Listeners
    config.dom.searchButton.addEventListener('click', () => {
        fetchWeather(config.dom.cityInput.value.trim());
    });

    config.dom.cityInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            fetchWeather(config.dom.cityInput.value.trim());
        }
    });

    // Theme Switcher Logic
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
            config.dom.themeToggle.checked = true;
        } else {
            document.body.classList.remove('dark-mode');
            config.dom.themeToggle.checked = false;
        }
    };

    config.dom.themeToggle.addEventListener('change', (event) => {
        const newTheme = event.target.checked ? 'dark' : 'light';
        localStorage.setItem('weatherAppTheme', newTheme);
        applyTheme(newTheme);
    });

    // Apply saved theme on initial load
    const savedTheme = localStorage.getItem('weatherAppTheme') || 'light';
    applyTheme(savedTheme);

    // Initial load for a default city when the page loads
    fetchWeather('London');
});