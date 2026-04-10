const key = "4abdf50cb3604dc5b4f52834253007";
const para = document.querySelector("#para");
const btn = document.querySelector("#btn");
const textData = document.querySelector("#input");

async function getWeather() {
let weatherCountry = textData.value;
try {
const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${key}&q=${weatherCountry.toLowerCase()}`);
const data = await response.json();

if (data.error) {
    para.innerHTML = `<h2>Error: ${data.error.message}</h2>`;
} 
else {
    console.log(data);
    
    para.innerHTML = `
    <h2 style="margin-bottom : 10px">🌤️ Weather Information for <strong>${data.location.name}</strong></h2>
    <p><strong>Temperature:</strong> ${data.current.temp_c}°C</p>
    <p><strong>Humidity:</strong> ${data.current.humidity}</p>
    <p><strong>Country:</strong> ${data.location.country}</p>
    <p><strong>Region:</strong> ${data.location.region}</p>
    <p><strong>Latitude:</strong> ${data.location.lat}</p>
    <p><strong>Heat Index:</strong> ${data.current.heatindex_c ?? "N/A"}</p>
    <p><strong>Condition:</strong> ${data.current.condition.text}</p>
    <img style="align-self: flex-start;" height="150px width="150px src="${data.current.condition.icon}" alt="icon"/>
    `;
}
} catch (err) {
console.error("Fetch error:", err);
para.innerHTML = `<h2>Error fetching data. Please try again.</h2>`;
}
}

btn.addEventListener("click",getWeather);
textData.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    getWeather(); // Call the same function used for button
  }
});

