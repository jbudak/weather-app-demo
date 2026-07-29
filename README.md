# Modern Weather Dashboard

## Project Overview

This is a sleek, modern, and responsive weather dashboard application built with vanilla HTML, CSS, and JavaScript. It allows users to get real-time weather information for any city in the world. The application features a clean, glassmorphism-inspired UI, smooth animations, and a dark mode option to provide an excellent user experience across all devices.

## Features

- **City Search**: Get current weather data for any city.
- **Comprehensive Weather Details**: Displays:
    - Temperature (°C)
    - "Feels Like" Temperature
    - Weather Condition (e.g., "Sunny", "Partly Cloudy")
    - Humidity (%)
    - Wind Speed (km/h)
    - Sunrise & Sunset Times
- **Dynamic UI**:
    - Current date and time display.
    - Weather condition icons powered by Font Awesome.
- **Modern Design**:
    - Glassmorphism card design.
    - Smooth animations and hover effects.
    - Fully responsive for desktop, tablet, and mobile devices.
- **Dark Mode**:
    - A toggle to switch between light and dark themes.
    - User's theme preference is saved locally using `localStorage`.
- **User Feedback**:
    - Loading spinner while fetching data.
    - Clear error messages for invalid city names or network issues.

## Architecture

The application is built with a focus on simplicity and performance, using fundamental web technologies without any frameworks.

- **Frontend**: Vanilla HTML, CSS, and JavaScript (ES6).
- **Weather Data API**: Integrates with the free and keyless wttr.in service to fetch weather data in JSON format.
- **Styling**: Modern CSS practices, including Flexbox for layout, CSS variables for easy theming (light/dark modes), and media queries for responsiveness.
- **Icons**: All icons are from Font Awesome, loaded via a CDN.

## Setup Instructions

1.  Clone the repository to your local machine:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate into the project directory:
    ```bash
    cd weather-app-demo
    ```
There are no dependencies to install.

## Running the Application

Since this is a client-side application, you can run it by opening the `index.html` file in your browser. For the best experience and to avoid any potential browser security issues with local file access, it's recommended to use a local development server.

If you are using Visual Studio Code, you can use the Live Server extension:
1.  Open the project folder in VS Code.
2.  Right-click on the `index.html` file.
3.  Select "Open with Live Server".

This will open the application in your default browser.

## Future Enhancements

- **Multi-Day Forecast:** Extend the UI to show a 3-day or 7-day forecast.
- **Air Quality Index (AQI):** Display air quality information along with weather data.
- **Accessibility Improvements:** Enhance the application to meet WCAG 2.1 AA accessibility standards.
- **Internationalization (i18n):** Support for multiple languages.
- **Refactor to Modules:** Organize the JavaScript code into ES6 modules for better maintainability.
