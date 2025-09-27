
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useState } from 'react';

export default function Weather({updateInfo}) {
    let [city, setCity] = useState("");
   const URL = "https://api.openweathermap.org/data/2.5/weather"
   const API_KEY = "b05aab5df63845bd203639a69895248e"


   let gatWeatherInfo = async ()=>{
      let response = await fetch(`${URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonResponse = await response.json();
      console.log(jsonResponse);
      let result= {
        city : city,
        temp : jsonResponse.main.temp,
        tempMin : jsonResponse.main.temp_min,
        tempMax : jsonResponse.main.temp_max,
        humidity : jsonResponse.main.humidity,
        
      }
      console.log(result);
      return result;
   }

    let changeUpdate = (event) => {
        setCity(event.target.value);
    }
    let onSubmit = async (event)=>{
           event.preventDefault();
           console.log(city);
          setCity("");
       let newInfo =  await  gatWeatherInfo();
       updateInfo(newInfo);
    }
    return (
        <>
            <form action="" onSubmit={onSubmit}>
                <TextField id="city"
                 onChange={changeUpdate}
                  value={city}
          
                  
                   variant="filled" /><br /><br />
                <Button variant="contained"  type='submit' color="success">
                    Search
                </Button>
            </form>
        </>
    )
}