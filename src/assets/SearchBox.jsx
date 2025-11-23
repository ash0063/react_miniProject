import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";


export default function SearchBox({ updateInfo }) {
  let [City, setCity] = useState("");
  let [Error ,setError]= useState(false);
  let API_URL = "http://api.openweathermap.org/data/2.5/weather";
  let API_KEY = import.meta.env.VITE_API_KEY;

  let fetchCity = (event) => {
    setCity(event.target.value);
  };

  let getWeatherChange = async () => {
    try{
    let response = await fetch(`${API_URL}?q=${City}&limit=1&appid=${API_KEY}`);
    let data = await response.json();
    console.log(data);
    let weatherObj = {
      location: data.name,
      temp: (data.main.temp - 273.15).toFixed(1),
      temp_max: (data.main.temp_max - 273.15).toFixed(1),
      temp_min: (data.main.temp_min - 273.15).toFixed(1),
      feelsLike: (data.main.feels_like - 273.15).toFixed(1),
      humidity: data.main.humidity,
      seaLevel: data.main.sea_level,
      weather: data.weather[0].description,
    };
    return weatherObj;

    }catch(err){
        throw err;
    }
  };

  let handleChange = async (event) => {
    try{
    event.preventDefault();
    updateInfo(await getWeatherChange());
    setCity("");
    }catch(err){
        setError(true);
    }
  };

  return (
    <div className="weather">
        <form onSubmit={handleChange}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          onChange={fetchCity}
          value={City}
          required
        />
        <br /><br />

        <Button type="submit" variant="contained">
          Check
        </Button>
        <br />
        { Error && <p style={{color : "red"}}>No such location exits in our API</p> }
      </form>
    </div>
  );
}
