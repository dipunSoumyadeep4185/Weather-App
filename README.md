# Weather App

A responsive weather application that fetches real-time weather data for any city using the WeatherAPI, built with vanilla HTML, CSS, and JavaScript.

**Live Demo:** https://srd-weatherapp.netlify.app/

## Features

- Search current weather conditions for any city worldwide
- Displays temperature, "feels like" temperature, humidity, wind speed, pressure, UV index, and general weather condition
- Shows a weather condition icon fetched dynamically from the API
- Input validation — alerts the user if the search field is submitted empty
- Basic error handling for failed API requests
- Fully responsive layout with a card-based UI and glassmorphism styling

## Tech Stack

- **HTML5** — page structure
- **CSS3** — styling, responsive layout, glassmorphism cards, media queries
- **JavaScript (ES6+)** — DOM manipulation, event handling, async/await, Fetch API
- **WeatherAPI** (weatherapi.com) — real-time weather data source

## How It Works

1. User types a city name into the search field and presses **Enter**.
2. `checkCity()` captures the keypress event, trims and validates the input.
3. `fetchWeather()` sends an async request to the WeatherAPI `current.json` endpoint for that city.
4. The returned JSON is parsed and the relevant fields (temperature, humidity, wind speed, pressure, UV index, condition, icon) are injected into the DOM.
5. The weather icon is hidden by default and only revealed once data successfully loads.

## Project Structure

```
Weather App/
├── index.html      # Page structure and layout
├── style.css       # Styling, responsive design, card UI
└── script.js       # Fetch logic, DOM updates, event handling
```

## Running Locally

1. Clone the repository.
2. Get a free API key from [weatherapi.com](https://www.weatherapi.com/).
3. Add your API key in `script.js` (or via a config file — see note below).
4. Open `index.html` directly in your browser, or serve it with a local dev server (e.g. VS Code Live Server).

## Note on API Key

This project calls WeatherAPI directly from client-side JavaScript. For a public repo, avoid committing your real API key — use a `config.js` file (excluded via `.gitignore`) or environment variables if deploying with a build step.

## Possible Improvements

- Add geolocation support to auto-detect the user's current city
- Add a 5-day forecast view
- Cache recent searches using localStorage
- Move the API key to a serverless function to avoid exposing it client-side
