import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export default function WeatherCard({ data }) {
  let temprature =data.temp;
  let RAINY_URL="https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let humidity=data.humidity ;
  return (
    <Card sx={{ width: 345, margin: "20px auto" }}>
      <CardMedia
        component="img"
        height="140"
        image={ data.humidity > 80 ?RAINY_URL : temprature >15 ? "https://images.unsplash.com/photo-1572339152406-cd1dcaa388aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90JTIwc3VufGVufDB8fDB8fHww" :"https://images.unsplash.com/photo-1606008100981-d826102ea4d8"}
        alt="Weather"
      />

      <CardContent>
        <Typography gutterBottom variant="h5">
          {data.location} &nbsp; {humidity >80 ? <i class="fa-regular fa-cloud-rain"></i> : temprature > 25 ? <i class="fa-regular fa-sun"></i>  :<i class="fa-regular fa-wind"></i>}
        
        </Typography>

        <Typography variant="body2" color="text.secondary" component="div">
          <p>Temperature: {data.temp}°C</p>
          <p>Max: {data.temp_max}°C</p>
          <p>Min: {data.temp_min}°C</p>
          <p>Humidity: {data.humidity}%</p>

          <p>
            Description: <i>{data.weather}</i> <br />
            Feels like: {data.feelsLike}°C
          </p>
        </Typography>
      </CardContent>
    </Card>
  );
}
