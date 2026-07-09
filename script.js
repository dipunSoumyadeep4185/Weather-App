let city = document.querySelector('#city');
function checkCity(e){
    if(e.key === 'Enter'){
        const cityName = city.value.trim();
        if(cityName !== ''){
            fetchWeather(cityName);
        }
        else{
            alert('Please enter a city name');
        }
    }
}
let temp = document.querySelector('#temperature');
let feelsLike = document.querySelector('#feels-like');
let humidity = document.querySelector('#humidity');
let windSpeed = document.querySelector('#wind-speed');
let pressure = document.querySelector('#pressure');
let uvIndex = document.querySelector('#uv-index');
let weatherCondition = document.querySelector('#weather-condition');
let weatherIcon = document.querySelector('#weather-icon');
weatherIcon.style.display = 'none';

const apiKey = '5a4d04ecd6814439a6642002260107';
async function fetchWeather(cityName){
    try{
        let url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}`;
    const response = await fetch(url);
    const data = await response.json();
    let extractedData = data.current;
    // let image = document.createElement('img');
    // image.src = extractedData.condition.icon;
    // weatherId.appendChild(image);
    temp.textContent = `${extractedData.temp_c} °C`;
    feelsLike.textContent = `${extractedData.feelslike_c} °C`;
    uvIndex.textContent = `${extractedData.uv}`;
    humidity.textContent = `${extractedData.humidity} %`;
    windSpeed.textContent = `${extractedData.wind_kph} km/h`;
    pressure.textContent = `${extractedData.pressure_mb} mb`;
    weatherCondition.textContent = `${extractedData.condition.text}`;
    weatherIcon.style.display = 'block';
    weatherIcon.style.margin = '0 auto';
    weatherIcon.src = extractedData.condition.icon;
    }
    catch(error){
        console.error('Error fetching weather data:', error);
    }

}