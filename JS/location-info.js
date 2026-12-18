let suggestedCitiesList = document.querySelector(".list-suggested-cities");
export async function getAllLocationsData(lName) {
  try {
    let data = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${lName}&count=7&language=en&format=json`,
    );
    data = await data.json();
    let locationsDataArray = [];
    if (data.results != undefined) {
      data.results.forEach((obj) => {
        let theLocationData = {
          latitude: obj.latitude,
          longitude: obj.longitude,
          cityName: obj.name,
          countryName: obj.country,
          admin1Name: obj.admin1,
        };
        locationsDataArray.push(theLocationData);
      });
      return locationsDataArray;
    } else {
      return "";
    }
  } catch {
    console.log("s");
    suggestedCitiesList.innerHTML = "<span>No internet connection</span>";
    suggestedCitiesList.style.display = "block";
    return "Err";
  }
}
