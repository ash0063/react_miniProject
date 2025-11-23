import { useState } from "react";
import SearchBox from "./SearchBox";
import WeatherCard from "./WeatherCard";

export default function Weather() {
  let [weather, setWeather] = useState({
    location: "delhi",
      temp: 25,
      temp_max: 25,
      temp_min: 25,
      feelsLike: 25,
      humidity: 47,
      seaLevel: 14,
      weather: "sunny",
  });

  let updateInfo = (result) => {
    setWeather(result);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h3>Weather Check!</h3>
      <SearchBox updateInfo={updateInfo} />
      <WeatherCard data={weather} />
    </div>
  );
}
