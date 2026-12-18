let sccessContent = document.querySelector(".api-success"),
  failContent = document.querySelector(".api-fail");
export let locationForecast = async function (
  latitude,
  longitude,
  temperatureUnit,
  windSpeedUnit,
  precipitationUnit,
) {
  try {
    let data = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,precipitation,weather_code&timezone=auto&temperature_unit=${temperatureUnit}&wind_speed_unit=${windSpeedUnit}&precipitation_unit=${precipitationUnit}`,
    );
    if (data.ok) {
      sccessContent.style.display = "block";
      failContent.style.display = "none";
      return await data.json();
    } else {
      throw new Error("API error");
    }
  } catch (error) {
    sccessContent.style.display = "none";
    failContent.style.display = "flex";
  }
};
