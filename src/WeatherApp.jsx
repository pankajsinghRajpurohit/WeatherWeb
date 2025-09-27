import { useState } from "react"
import Weather from "./Weather"
import InfoBox from "./infoBox"

export default function WeatherApp (){
   
    const [weatherInfo , setweatherInfo ] = useState({
         city : "delhi",
        temp : 20.2 ,
        tempMax : 25.05 ,
        tempMin : 20.3 ,
        humidity : 41 , 
    })
    let updateInfo = (newInfo)=>{
           setweatherInfo(newInfo);
    }
    return (
        <>
          <h2>Weather App</h2>
          <Weather updateInfo={updateInfo}/>
          <InfoBox info={weatherInfo}/>
        </>
    )
}