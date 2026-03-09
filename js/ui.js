class WeatherUI{

constructor(){

this.currentWeatherEl = document.getElementById("currentWeather")
this.forecastEl = document.getElementById("forecast")
this.currentUnit = "celsius"

}

convertTemp(temp){

if(this.currentUnit === "celsius"){
return Math.round(temp)
}else{
return Math.round((temp * 9/5)+32)
}

}

displayCurrentWeather(data){

const temp = this.convertTemp(data.main.temp)
const feels = this.convertTemp(data.main.feels_like)

this.currentWeatherEl.innerHTML =

`<div class="weather-card">

<h2>${data.name}, ${data.sys.country}</h2>

<h1>${temp}°${this.currentUnit === "celsius" ? "C":"F"}</h1>

<p>${data.weather[0].description}</p>

<div class="weather-details">

<div>Feels: ${feels}°</div>

<div>Humidity: ${data.main.humidity}%</div>

<div>Wind: ${data.wind.speed} m/s</div>

<div>Pressure: ${data.main.pressure} hPa</div>

</div>

</div>`

}

displayForecast(data){

let html = `<div class="forecast-container">`

const days = data.list.filter(x => x.dt_txt.includes("12:00:00"))

days.slice(0,5).forEach(day=>{

const date = new Date(day.dt*1000)

const max = this.convertTemp(day.main.temp_max)
const min = this.convertTemp(day.main.temp_min)

html +=

`<div class="forecast-day">

<h4>${date.toDateString().slice(0,3)}</h4>

<p>${max}° / ${min}°</p>

<p>${day.weather[0].description}</p>

</div>`

})

html += "</div>"

this.forecastEl.innerHTML = html

}

toggleUnit(){

this.currentUnit = this.currentUnit === "celsius" ? "fahrenheit":"celsius"

document.getElementById("unitToggle").textContent =
`Switch to °${this.currentUnit === "celsius" ? "F":"C"}`

}

showLoading(){
this.currentWeatherEl.innerHTML="Loading..."
}

showError(msg){
this.currentWeatherEl.innerHTML=msg
}

}