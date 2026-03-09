const weatherService = new WeatherService(CONFIG.API_KEY)

const ui = new WeatherUI()

const searchBtn = document.getElementById("searchBtn")
const searchInput = document.getElementById("searchInput")
const unitBtn = document.getElementById("unitToggle")

async function getWeather(city){

try{

ui.showLoading()

const current = await weatherService.getCurrentWeather(city)

const forecast = await weatherService.getForecast(city)

ui.displayCurrentWeather(current)

ui.displayForecast(forecast)

Storage.saveCity(city)

}catch(error){

ui.showError("City not found")

}

}

searchBtn.addEventListener("click",()=>{

const city = searchInput.value

if(city){
getWeather(city)
}

})

unitBtn.addEventListener("click",()=>{

ui.toggleUnit()

const city = searchInput.value || Storage.getCity() || "London"

getWeather(city)

})

window.addEventListener("load",()=>{

const city = Storage.getCity() || "London"

getWeather(city)

})