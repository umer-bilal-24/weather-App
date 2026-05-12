async function getweather() {

  const city = document.querySelector("#cityname").value.trim();
  const result = document.querySelector("#result");

  if (!city) {
    result.innerHTML = "Enter city name";
    return;
  }

  result.innerHTML = "Loading...";

  try {

    const res = await axios.get(
      `https://p2pclouds.up.railway.app/v1/learn/weather?city=${city}`
    );

    const data = res.data;

    const temp = data.current.temp_c;

    // 🌙 DAY / NIGHT CHECK (API gives is_day 1/0 in many weather APIs)
    const isDay = data.current.is_day;

    document.body.className = isDay ? "day" : "night";

    result.innerHTML = `

      <div class="city">📍 ${data.location.region}</div>

      <div class="temp">${temp}°C</div>

      <div class="info">

        💨 Wind: ${data.current.wind_kph} kph <br>
        💧 Humidity: ${data.current.humidity}% <br>
        ☀ UV: ${data.current.uv}

      </div>

    `;

  } catch (err) {
    result.innerHTML = "City not found ❌";
  }

}