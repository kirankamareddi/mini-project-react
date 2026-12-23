import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import {useState} from "react";


export default function WeatherApp(){
	let [weatherInfo,setWeatherInfo] = useState({
		city: "Delhi",
		feelsLike: 28.38,
        humidity: 65,
        temp: 26.95,
        tempMax: 26.95,
        tempMin: 26.95,
        weather: "overcast clouds"
	});
	
	let updateInfo = (newInfo) => {
		setWeatherInfo(newInfo);
	};
	
	return(
	   <div style={{textAlign: "center"}}>
	     <h1>Weather App by <u>Kiran</u></h1>
		 <br/>
		 <SearchBox updateInfo={updateInfo}/>
		 <InfoBox info={weatherInfo}/>
	   </div>
	);
}