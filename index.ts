import axios from "axios";

const API_KEY = "78f9e514e55c4189b9b164738261603";
const city = process.argv[2];

if (!city) {
  console.log("Usage: npm start <city>");
  process.exit(1);
}

const url = `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`;

async function getWeather() {
  try {
    const response = await axios.get(url);
    const data = response.data;

    console.log("\nWeather Report");
    console.log("------------------------");

    console.log("City:", data.location.name);
    console.log("Region:", data.location.region);
    console.log("Country:", data.location.country);
    console.log("Local Time:", data.location.localtime);

    console.log("\nCurrent Weather");
    console.log("------------------------");

    console.log("Temperature:", data.current.temp_c + "°C");
    console.log("Condition:", data.current.condition.text);
    console.log("Feels Like:", data.current.feelslike_c + "°C");
    console.log("Humidity:", data.current.humidity + "%");
    console.log("Wind Speed:", data.current.wind_kph + " km/h");
    console.log("Cloud Cover:", data.current.cloud + "%");

    console.log("\nAir Quality");
    console.log("------------------------");

    console.log("PM2.5:", data.current.air_quality.pm2_5);
    console.log("PM10:", data.current.air_quality.pm10);
    console.log("CO:", data.current.air_quality.co);
    console.log("NO2:", data.current.air_quality.no2);
    console.log("O3:", data.current.air_quality.o3);

  } catch (error) {
    console.error("Error fetching weather data.");
  }
}

getWeather();