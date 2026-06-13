async function searchWeather(){
  let city=document.getElementById("search").value;
  
  let api= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},IN&APPID=614f0d47601958392433c668871c7833&units=metric`);
  
  let data= await api.json();
  if(data.cod=== "404"){
    alert("City is not found");
    return;
  }
  document.getElementById("cityname").innerText=data.name;
  document.getElementById("temp").innerText="🌡️"+data.main.temp +"°C";
  document.getElementById("humidity").innerText=data.main.humidity +"%";
  document.getElementById("wind").innerText=data.wind.speed+ "km/h";
  document.getElementById("clear").innerText=data.weather[0].main;
  let img=document.getElementById("img-weather");
  let img2=document.getElementById("img2");

  let condition=data.weather[0].main;
  console.log(condition);
  if(condition=="Rain"){
      img.src="rain.png";
      img2.src="rain2.jpg";
    document.body.className="rain";
    
  }
  else if(condition=="Clouds"){
    img.src="cloud.png";
    img2.src="cloud2.png";
    document.body.className="cloud";
  }
else if(condition =="Clear"){
  img.src="sunny.png";
  img2.src="sun.png";
  document.body.className="clear";
}
}