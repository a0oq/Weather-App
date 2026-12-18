import {
  suggestingLocations,
  showList,
  hideList,
  arrowRotate,
  getLocal,
  search,
  weatherStatusAfterChangeUnits,
} from "./elements.js";
if (getLocal("lastLocationNameSearched")) {
  search(getLocal("lastLocationNameSearched"));
} else {
  document.querySelector(".api-success").style.display = "block";
  document.querySelector(".weather-container").style.display = "none";
  document.querySelector(".first-login").style.display = "block";
}
let searchBtn = document.querySelector(".search-btn");

let unitsBtn = document.querySelector(".the-btn"),
  listUnits = document.querySelector(".list-units"),
  allUnits = document.querySelectorAll(".list-units button"),
  listTempUnits = Array.from(document.querySelectorAll(".temp-units button")),
  listWindSpeedUnits = Array.from(
    document.querySelectorAll(".wind-speed-units button"),
  ),
  listPrecipitationUnits = Array.from(
    document.querySelectorAll(".precipitation-units button"),
  );

let btnDays = document.querySelector(".select-day-btn"),
  listDays = document.querySelector(".list-days");

window.addEventListener("click", async function (e) {
  if (e.target == searchBtn) {
    if (document.querySelector(".search-input").value != "") {
      await search(document.querySelector(".search-input").value);
    } else {
      document
        .querySelector(".search-input")
        .style.setProperty("--no-city", "no-city");
      this.setTimeout((_) => {
        document
          .querySelector(".search-input")
          .style.setProperty("--no-city", "");
      }, 1000);
    }
  }
  if (e.target.closest(".the-btn")) {
    showList(listUnits);
    arrowRotate(unitsBtn.querySelector("img:last-child"), 180);
  } else if (
    !e.target.closest(".the-btn") &&
    !e.target.closest(".list-units")
  ) {
    hideList(listUnits);
    arrowRotate(unitsBtn.querySelector("img:last-child"), 0);
  }
  if (e.target.closest(".select-day-btn")) {
    showList(listDays);
    arrowRotate(btnDays.querySelector("img"), 180);
  } else if (!e.target.closest(".select-day-btn")) {
    hideList(listDays);
    arrowRotate(btnDays.querySelector("img"), 0);
  }

  if (e.target.closest(".quick-switch")) {
    if (e.target.textContent == "Switch To Imperial") {
      e.target.textContent = "Switch To Metric";

      allUnits.forEach((btn) =>
        btn.getAttribute("data-system") == "metric"
          ? btn.classList.remove("active")
          : btn.classList.add("active"),
      );

      search(getLocal("lastLocationNameSearched") || "");
    } else if (e.target.textContent == "Switch To Metric") {
      e.target.textContent = "Switch To Imperial";

      allUnits.forEach((btn) =>
        btn.getAttribute("data-system") == "imperial"
          ? btn.classList.remove("active")
          : btn.classList.add("active"),
      );

      search(getLocal("lastLocationNameSearched") || "");
    }
  }
  let daysOfDaysList = Array.from(
    document.querySelectorAll(".list-days button"),
  );

  let hourCardsContainers = document.querySelectorAll(".hour-cards-container");
  let hourCards = document.querySelectorAll(".hour-card");
  let daysBtn = document.querySelector(".select-day-btn");
  if (daysOfDaysList.includes(e.target)) {
    hourCards.forEach((e) => e.classList.add("is-loading"));
    setTimeout((_) => {
      daysBtn.querySelector("span").textContent = e.target.textContent;
      hourCardsContainers.forEach((con) =>
        parseInt(con.getAttribute("data-day-index")) ==
        daysOfDaysList.indexOf(e.target)
          ? (con.style.display = "block")
          : (con.style.display = "none"),
      );
      setTimeout(
        (_) => hourCards.forEach((e) => e.classList.remove("is-loading")),
        500,
      );
    }, 500);
  }

  listTempUnits.includes(e.target)
    ? weatherStatusAfterChangeUnits(listTempUnits, e)
    : listWindSpeedUnits.includes(e.target)
      ? weatherStatusAfterChangeUnits(listWindSpeedUnits, e)
      : listPrecipitationUnits.includes(e.target)
        ? weatherStatusAfterChangeUnits(listPrecipitationUnits, e)
        : "";

  let suggestedCities = Array.from(
    document.querySelectorAll(".list-suggested-cities span"),
  );
  if (suggestedCities.includes(e.target)) {
    await search(e.target.textContent);
    document.querySelector(".list-suggested-cities").style.display = "none";
    document.querySelector(".search-input").value = "";

    document.querySelector(".weather-container").style.display = "flex";
    document.querySelector(".no-search-result").style.display = "none";
  }

  if (e.target.closest(".retry-btn")) {
    document.querySelector(".retry-btn").style.setProperty("--retry", "retry");
    setTimeout(function () {
      document.querySelector(".retry-btn").style.setProperty("--retry", "");
    }, 5000);
    await search(getLocal("lastLocationNameSearched"));
  }
});

let time;
window.addEventListener("input", async function (e) {
  let suggestedCitiesList = document.querySelector(".list-suggested-cities");
  if (e.target.closest(".search-input")) {
    this.clearTimeout(time);
    time = this.setTimeout(async () => {
      await suggestingLocations();
    }, 400);
    setTimeout(() => {
      let suggestedCities = document.querySelectorAll(
        ".list-suggested-cities span",
      );
      if (suggestedCities.length != 0) {
        suggestedCitiesList.style.display = "block";
      } else if (suggestedCities.length == 0) {
        suggestedCitiesList.style.display = "none";
      }
    }, 500);
  }
});

document
  .querySelector(".search-input")
  .addEventListener("keydown", function (e) {
    if (e.key == "Enter") {
      if (document.querySelector(".search-input").value != 0) {
        search(document.querySelector(".search-input").value);
      } else {
        document
          .querySelector(".search-input")
          .style.setProperty("--no-city", "no-city");
        setTimeout((_) => {
          document
            .querySelector(".search-input")
            .style.setProperty("--no-city", "");
        }, 1000);
      }
    }
  });
