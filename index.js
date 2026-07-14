async function getweather(){
  let city = document.getElementById("city").value;
  let result = document.getElementById("result");
  let api = "582d752087fc0ef2f958f8f877e4f30a";
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api}&units=metric`;

  if (city === "") {
  result.innerHTML = "Please enter your city...";
  return;
  }

  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error("City not Found !!!");
    }
    const data = await response.json();

  // index.js (update only the result.innerHTML part)
  result.innerHTML = `
  <div class="bg-gray-700 p-6 rounded-xl shadow-md mt-4">
    <h2 class="text-2xl font-bold mb-2">${data.name}, ${data.sys.country}</h2>
    <p class="text-lg"> Temperature: <span class="font-semibold">${data.main.temp} °C</span></p>
    <p class="text-lg"> Weather: <span class="font-semibold">${data.weather[0].main}</span></p>
    <p class="text-lg"> Humidity: <span class="font-semibold">${data.main.humidity}%</span></p>
  </div>
  `;

  } catch (error) {
    result.innerHTML = `${error.message}`;
  }

}



