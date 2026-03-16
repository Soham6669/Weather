# Weather CLI App (TypeScript)

## Overview

This project is a **command-line weather application** built using **TypeScript and Node.js**.
The application fetches real-time weather data from the WeatherAPI service and displays important weather information such as temperature, humidity, wind speed, and air quality.

The project demonstrates API integration, asynchronous programming, and command-line application development using TypeScript.

---

## Features

* Get real-time weather information for any city
* Display temperature and weather conditions
* Show humidity and wind speed
* Display air quality information
* Simple command-line interface

---

## Technologies Used

* TypeScript
* Node.js
* Axios (for API requests)
* WeatherAPI (weather data provider)

---

## Project Structure

```
weather-app
│
├── src
│   └── index.ts
│
├── package.json
├── tsconfig.json
└── README.md
```

---

## Installation

1. Clone the repository

```
git clone https://github.com/yourusername/weather-app.git
```

2. Navigate to the project folder

```
cd weather-app
```

3. Install dependencies

```
npm install
```

---

## API Setup

1. Create a free account on WeatherAPI.
2. Generate an API key.
3. Replace `YOUR_API_KEY` in the code with your API key.

Example:

```
const API_KEY = "YOUR_API_KEY";
```

---

## Running the Application

Run the weather app with a city name:

```
npm start London
```

Example output:

```
Weather Report
------------------------
City: London
Country: United Kingdom

Temperature: 11°C
Condition: Partly Cloudy
Humidity: 82%
Wind Speed: 6.1 km/h
Air Quality Index: Good
```

---

## Learning Objectives

This project helps in understanding:

* TypeScript basics
* API integration
* Asynchronous programming
* Command-line application development
* Working with JSON data

---

## Future Improvements

* Add 7-day weather forecast
* Add weather charts and visualization
* Build a web interface using React
* Add location auto-detection

---

## Author

Soham Vedpathak

---

## License

This project is open source and available under the MIT License.
