import React, { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import LocationCityIcon from '@mui/icons-material/LocationCity';
import LanguageIcon from '@mui/icons-material/Language';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import CompressIcon from '@mui/icons-material/Compress';
import CloudIcon from '@mui/icons-material/Cloud';




function Home(){
    const [input, setInput] = useState("Karachi");
    const [data, setData] = useState();
    const [loader, setLoader] = useState(true);

    async function getWeatherData(){
        try{
            setLoader(true);
            const weatherData = await fetch(`https://api.weatherapi.com/v1/current.json?key=ec807520cd824063bc484635261403&q=Karachi&aqi=no`);
            const response = await weatherData.json();
            setData(response);

            setLoader(false);
        }
        catch(e){
            console.log(e);
        }
    };

    useEffect(()=>{
        getWeatherData();
    },{input});



    
    return(
        <>
        <div style={{border : "2px solid red", width : "80vw" , height : "250px"}}>
            {
                loader
                ?
                <> 
                <div style={{display : "flex", justifyContent : "center", alignItems : "center"}}>
                    
                    <Box sx={{ display: 'flex' }}>
                    <CircularProgress />
                    </Box>
                </div>
                </>
                :
                <>
                <div>
                    <h3><LocationCityIcon /> City : {data?.location?.name}</h3>
                    <h3><PublicIcon /> Country : {data?.location?.country}</h3>

                    <div>
                        <p><ThermostatIcon /> Temperature : {data?.current?.temp_c} C</p>
                        <p><CompressIcon /> Pressure : {data?.current?.pressure_in}In</p>
                        <p><CloudIcon /> Wind : {data?.current?.wind_kph} Kph</p>
                    </div>
                </div>
                </>
            }
        </div>

        <div style={{marginTop : "20px"}}>
            <label>Select city : </label>
            <select value={input} onChange={(e)=>{setInput(e.target.value)}}>
                <option value={"Karachi"}>Karachi</option>
                <option value={"Lahore"}>Lahore</option>
                <option value={"Islamabad"}>Islamabad</option>
                <option value={"Peshawar"}>Peshawar</option>
                <option value={"Multan"}>Multan</option>
                <option value={"Sialkot"}>Sialkot</option>
                <option value={"Rawalpindi"}>Rawalpindi</option>
            </select>
        </div>
        </>
    )
};





export default Home;    
