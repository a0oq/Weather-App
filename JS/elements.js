import { getAllLocationsData } from "./location-info.js";
import { locationForecast } from "./forecast.js";
import { day } from "./days-of-week.js";
import { weatherCode } from "./weather-code-icon.js";
import { convertHour } from "./convert-hours.js";
// Search elements:

export let listSuggestedCities = document.querySelector(
  ".list-suggested-cities",
);

// Current day elements:

let cityAndCountry = document.querySelector(".city-name-date h3"),
  theDate = document.querySelector(".city-name-date p"),
  todayIcon = document.querySelector(".temp-and-icon img"),
  todayTemperature = document.querySelector(".temp-and-icon h2");

let feelsLikeTemp = document.querySelector(".feels-like"),
  relativeHumidity = document.querySelector(".humidity"),
  windSpeed = document.querySelector(".wind"),
  precipitation = document.querySelector(".precipitation");

// Daily forecast elements:

let daysNameArray = document.querySelectorAll(".day-card .day-name"),
  iconsArray = document.querySelectorAll(".day-card img"),
  maxTempArray = document.querySelectorAll(".max-min-temp span:first-child"),
  minTempArray = document.querySelectorAll(".max-min-temp span:last-child");

// Hourly forecast elements:

let selectDayBtn = document.querySelector(".select-day-btn"),
  listDays = document.querySelector(".list-days"),
  containerOfHourCardsContainers = document.querySelector(
    ".hour-cards-containers-container",
  );

export function showWeather(forecastData, locationData) {
  let fd = forecastData,
    ld = locationData;
  if (ld.cityName != ld.countryName) {
    cityAndCountry.textContent = `${ld.cityName}, ${ld.countryName}`;
  } else {
    cityAndCountry.textContent = `${ld.cityName}`;
  }

  let todaysDate = new Date(fd.current.time),
    dayName = day(todaysDate.getDay(), 0),
    monthName = todaysDate.toLocaleString("en", { month: "short" }),
    date = todaysDate.getDate(),
    year = todaysDate.getFullYear();

  theDate.textContent = `${dayName}, ${monthName} ${date} ${year}`;

  todayIcon.src = weatherCode(fd.current.weather_code);

  todayTemperature.innerHTML = `${parseInt(fd.current.temperature_2m)}&deg;`;

  // 500 ms for synchronization with the appearance of the remaining information (buttons-and-listeners.js)

  setTimeout(function () {
    feelsLikeTemp.innerHTML = `${parseInt(fd.current.apparent_temperature)}&deg;`;

    relativeHumidity.textContent = `${parseInt(fd.current.relative_humidity_2m)}%`;

    let windSpeedUnit =
      fd.current_units.wind_speed_10m == "mp/h"
        ? "mph"
        : fd.current_units.wind_speed_10m;
    windSpeed.textContent = `${parseInt(fd.current.wind_speed_10m)} ${windSpeedUnit}`;

    let precipitaionUnit =
      fd.current_units.precipitation == "inch"
        ? "in"
        : fd.current_units.precipitation;
    precipitation.textContent = `${parseInt(fd.current.precipitation)} ${precipitaionUnit}`;
  }, 500);

  let indexOfDays = [];
  fd.daily.time.forEach((time) => {
    let date = new Date(time),
      index = date.getDay();

    indexOfDays.push(index);
  });
  daysNameArray.forEach((e, i) => {
    e.textContent = `${day(indexOfDays[i], 1)}`;
  });

  iconsArray.forEach((e, i) => (e.src = weatherCode(fd.daily.weather_code[i])));

  maxTempArray.forEach((e, i) => {
    e.innerHTML = `${parseInt(fd.daily.temperature_2m_max[i])}&deg;`;
  });

  minTempArray.forEach((e, i) => {
    e.innerHTML = `${parseInt(fd.daily.temperature_2m_min[i])}&deg;`;
  });

  selectDayBtn.querySelector("span").textContent = `${day(indexOfDays[0], 0)}`;
  listDays.innerHTML = "";
  indexOfDays.forEach((index) => {
    let theDayOfIndex = document.createElement("button");
    theDayOfIndex.textContent = day(index, 0);
    listDays.appendChild(theDayOfIndex);
  });

  let hourCardsArray = [];
  containerOfHourCardsContainers.innerHTML = "";
  for (let i = 0; i < fd.hourly.time.length; i++) {
    let hourCard = document.createElement("div");
    hourCard.classList.add("hour-card", "is-loading");

    let loadingContent = document.createElement("div");
    loadingContent.classList.add("loading-content");

    let realContent = document.createElement("div");
    realContent.classList.add("real-content");

    let iconAndHour = document.createElement("div");
    iconAndHour.classList.add("icon-and-hour");

    let icon = document.createElement("img");
    icon.src = weatherCode(fd.hourly.weather_code[i]);

    let hour = document.createElement("span");
    hour.textContent = convertHour(fd.hourly.time[i]);

    let temperature = document.createElement("span");
    temperature.classList.add("temp");
    temperature.innerHTML = `${parseInt(fd.hourly.temperature_2m[i])}&deg;`;

    iconAndHour.appendChild(icon);
    iconAndHour.appendChild(hour);
    realContent.appendChild(iconAndHour);
    realContent.appendChild(temperature);
    hourCard.appendChild(loadingContent);
    hourCard.appendChild(realContent);

    if (i < fd.hourly.time.length - 1) {
      if (
        fd.hourly.time[i].slice(8, 10) != fd.hourly.time[i + 1].slice(8, 10)
      ) {
        createHourCardsContainer(fd, hourCardsArray, hourCard, i);
        hourCardsArray = [];
      } else {
        hourCardsArray.push(hourCard);
      }
    } else {
      createHourCardsContainer(fd, hourCardsArray, hourCard, i);
      hourCardsArray = [];
    }
  }
  let hourCardsContainers = document.querySelectorAll(".hour-cards-container");
  hourCardsContainers.forEach((e) =>
    e.getAttribute("data-day-index") == 0 ? (e.style.display = "block") : "",
  );
}

function createHourCardsContainer(
  forecastData,
  hourCardsArray,
  hourCard,
  indexOfLoop,
) {
  hourCardsArray.push(hourCard);
  let daysIndex = forecastData.daily.time.indexOf(
    forecastData.hourly.time[indexOfLoop].slice(0, 10),
  );
  let hourCardsContainer = document.createElement("div");
  hourCardsContainer.classList.add("hour-cards-container");
  hourCardsContainer.setAttribute("data-day-index", daysIndex);
  hourCardsArray.forEach((e) => hourCardsContainer.appendChild(e));
  hourCardsContainer.style.display = "none";
  containerOfHourCardsContainers.appendChild(hourCardsContainer);
}

export async function suggestingLocations() {
  let ld = await getAllLocationsData(
    document.querySelector(".search-input").value,
  );

  ld != "Err" ? (listSuggestedCities.innerHTML = "") : "";

  if (ld != "" && ld != "Err") {
    let span = document.createElement("span");
    let p = document.createElement("p");
    let img = document.createElement("img");

    span.classList.add("search-prog");
    p.textContent = "Search in progress";
    img.src = "/assets/images/icon-loading.svg";
    span.appendChild(img);
    span.appendChild(p);
    listSuggestedCities.appendChild(span);
    listSuggestedCities.style.display = "block";

    setTimeout(() => {
      listSuggestedCities.innerHTML = "";
      ld.forEach((lo) => {
        let city = document.createElement("span");
        city.classList.add("city");
        lo.cityName == lo.countryName
          ? (city.textContent = lo.countryName)
          : (city.textContent = `${lo.cityName}, ${lo.countryName}`);
        listSuggestedCities.appendChild(city);
      });
    }, 500);
  }
}

export function showList(theList) {
  theList.classList.add("show-list");
}

export function hideList(theList) {
  theList.classList.remove("show-list");
}

export function arrowRotate(theArrow, theDeg) {
  theArrow.style.transform = `rotate(${theDeg}deg)`;
}

export function pressedButton(unitsList, theButton) {
  unitsList.forEach((e) => e.classList.remove("active"));
  theButton.classList.add("active");
}

export async function weatherStateRequest(locationsData) {
  let theActivatedUnits = document.querySelectorAll(".units button.active");
  let units = [];
  theActivatedUnits.forEach((e) => units.push(e.getAttribute("data-unit")));

  let locationData = locationsData[0],
    latitude = locationData.latitude,
    longitude = locationData.longitude;

  let forecastData = await locationForecast(
    latitude,
    longitude,
    units[0],
    units[1],
    units[2],
  );

  showWeather(forecastData, locationData);
}

function addIsLoadingClass() {
  let cityTempInfo = document.querySelector(".city-temp-info"),
    dailyCards = document.querySelectorAll(".day-card"),
    hourCards = document.querySelectorAll(".hour-card");

  cityTempInfo.classList.add("is-loading");
  dailyCards.forEach((e) => e.classList.add("is-loading"));
  hourCards.forEach((e) => e.classList.add("is-loading"));
}

function removeIsLoadingClass() {
  let cityTempInfo = document.querySelector(".city-temp-info"),
    dailyCards = document.querySelectorAll(".day-card"),
    hourCards = document.querySelectorAll(".hour-card");

  setTimeout(function () {
    cityTempInfo.classList.remove("is-loading");
    dailyCards.forEach((e) => e.classList.remove("is-loading"));
    hourCards.forEach((e) => e.classList.remove("is-loading"));
  }, 500);
}

export function saveLocal(itemName, item) {
  return window.localStorage.setItem(itemName, JSON.stringify(item));
}

export function getLocal(itemName) {
  return JSON.parse(window.localStorage.getItem(itemName));
}

export async function weatherStatusAfterChangeUnits(
  theListUnits,
  theTargetElement,
) {
  pressedButton(theListUnits, theTargetElement.target);
  search(getLocal("lastLocationNameSearched") || "");
}

export async function search(locationName) {
  let allStatesForecast = document.querySelectorAll(".forecast-state");
  addIsLoadingClass();
  allStatesForecast.forEach((e) => (e.textContent = "_"));
  if (locationName != "") {
    let locationData = await getAllLocationsData(locationName);
    if (locationData != "") {
      document.querySelector(".weather-container").style.display = "flex";
      saveLocal("lastLocationNameSearched", locationName);
      document.querySelector(".search-input").value = "";
      document.querySelector(".list-suggested-cities").style.display = "none";
      document.querySelector(".no-search-result").style.display = "none";
      document.querySelector(".first-login").style.display = "none";
      await weatherStateRequest(locationData);
      removeIsLoadingClass();
    } else {
      document.querySelector(".weather-container").style.display = "none";
      document.querySelector(".no-search-result").style.display = "block";
      document.querySelector(".first-login").style.display = "none";
      document.querySelector(".search-input").value = "";
    }
  }
}
