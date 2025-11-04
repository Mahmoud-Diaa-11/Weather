let searchInput = document.getElementById("searchInput");
let searchBtn = document.getElementById("searchBtn");
let rowData = document.getElementById("rowData");
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
async function getWeather(country = "cairo") {
  try {
    let response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=a169857e6c344e5890b01252253010&q=${country}&days=3`
    );
    if (response.ok) {
      let data = await response.json();
      let locationData = data.location;
      let currentData = data.current;
      let weatherList = data.forecast.forecastday;
      let tommorow = weatherList[1].day;
      let afterTomorrow = weatherList[2].day;
      let day1 = weatherList[0].date;
      let day2 = weatherList[1].date;
      let day3 = weatherList[2].date;
      let allDate = {
        dayName1: days[new Date(day1).getDay()],
        dayName2: days[new Date(day2).getDay()],
        dayName3: days[new Date(day3).getDay()],
        monthsName1: months[new Date(day1).getMonth()],
        dateNumber: new Date(day1).getDate(),
      };

      displayDays(locationData, currentData, tommorow, afterTomorrow, allDate);
    } else {
      alert("wrong country");
    }
  } catch (error) {
    alert("error");
  }
}

function displayDays(location, current, tommorow, afterTomorrow, allDate) {
  let box = `  <div class="col-lg-12 rounded-2">
                <div class="card-group flex-column flex-lg-row">
                  <div class="card border-0 m-0">
                    <div
                      class="card-header second-color header-weather date d-flex justify-content-between"
                    >
                      <span>${allDate.dayName1}</span>
                      <span>${allDate.dateNumber}${allDate.monthsName1}</span>
                    </div>
                    <div class="card-body py-2 body-weather">
                      <h5 class="card-title second-color py-3">${location.name}</h5>
                      <p
                        class="card-text degree text-white display-1 fw-bold py-2"
                      >
                        ${current.temp_c}&deg;C
                      </p>
                      <img src="https:${current.condition.icon}" alt="" />
                      <span class="d-block text-primary"> ${current.condition.text} </span>
                    </div>
                    <div class="card-footer py-4 body-weather border-0 d-flex">
                      <div class="icon mx-2">
                        <img src="images/icon-umberella.png" alt="" />
                        <span class="second-color">20%</span>
                      </div>
                      <div class="icon mx-2">
                        <img src="images/icon-wind.png" alt="" />
                        <span class="second-color">${current.wind_kph}km/h</span>
                      </div>
                      <div class="icon mx-2">
                        <img src="images/icon-compass.png" alt="" />
                        <span class="second-color">${current.wind_dir}</span>
                      </div>
                    </div>
                  </div>
                  <div class="card border-0 m-0">
                    <div
                      class="card-header second-color main-bg date text-center"
                    >
                      <span>${allDate.dayName2}</span>
                    </div>
                    <div
                      class="card-body py-2 second-bg d-flex flex-column align-items-center"
                    >
                      <img class="my-3" src="https:${tommorow.condition.icon}" alt="" />
                      <p class="card-text degree text-white fs-3">${tommorow.maxtemp_c}&deg;C</p>
                      <p class="card-text degree second-color fs-6">
                        ${tommorow.mintemp_c}o &deg;C
                      </p>

                      <span class="d-block text-primary mt-3">${tommorow.condition.text} </span>
                    </div>
                  </div>
                  <div class="card border-0 m-0">
                    <div
                      class="card-header second-color header-weather date text-center"
                    >
                      <span>${allDate.dayName3}</span>
                    </div>
                    <div
                      class="card-body py-2 body-weather d-flex flex-column align-items-center"
                    >
                      <img class="my-3" src="https:${afterTomorrow.condition.icon}" alt="" />
                      <p class="card-text degree text-white fs-3">${afterTomorrow.maxtemp_c}&deg;C</p>
                      <p class="card-text degree second-color fs-6">
                        ${afterTomorrow.mintemp_c}o &deg;C
                      </p>
                      <span class="d-block text-primary mt-3"
                        >${afterTomorrow.condition.text}
                      </span>
                    </div>
                  </div>
                </div>
              </div>`;

  rowData.innerHTML = box;
}

searchInput.addEventListener("input", () => {
  if (searchInput.value == "") {
    getWeather();
  } else {
    getWeather(searchInput.value);
  }
});

function getUserLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        let lat = pos.coords.latitude;
        let lon = pos.coords.longitude;
        getWeather(`${lat},${lon}`);
      },
      () => {
        getWeather();
      }
    );
  } else {
    getWeather();
  }
}

getUserLocation();
