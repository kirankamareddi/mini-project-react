import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';


export default function InfoBox({info}){
	const INIT_URL = "https://images.unsplash.com/photo-1757782032725-3fc6755d6c4d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
	
	const HOT_URL = "https://images.unsplash.com/photo-1652442808708-6511a4e51e8e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
	const COLD_URL = "https://images.unsplash.com/photo-1431036101494-66a36de47def?q=80&w=1372&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
	const RAIN_URL = "https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
	
	return(
	  <div className="InfoBox">
	   
		<div className="cardContainer">
		<Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image={info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL}
          title="green iguana"
        />
        <CardContent>
        <Typography gutterBottom variant="h5" component="div">
		   {info.city}{info.humidity > 80 ? <ThunderstormIcon/> : info.temp > 15 ? <SunnyIcon/> : <AcUnitIcon/>}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
           <p>Temperature: {info.temp}&deg;C</p>
		   <p>Humidity: {info.humidity}</p>
		   <p>Temperature Max: {info.tempMax}</p>
		   <p>Temperature Min: {info.tempMin}</p>
		   <p>The weather can be described as <i>{info.weather}</i> and feels like: {info.feelsLike}&deg;C</p>
        </Typography>
        </CardContent>
      
        </Card>
		</div>
	  </div>
	);
};