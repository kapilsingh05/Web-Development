const temperatureField = document.querySelector(".temperature");
const locationField = document.querySelector(".location-time h2");
const dataandTimeField = document.querySelector(".location-time p");
const conditionField = document.querySelector(".condition p");
const searchField = document.querySelector(".search-area");
const form = document.querySelector("form");

let target = "mumbai";
form.addEventListener("submit", searchForLoction);

const fetchResults = async (targetLocation) => {
  const url = `https://api.weatherapi.com/v1/current.json?key=3067c905b441456b95113819261906&q=${targetLocation}&aqi=no`;
  const res = await fetch(url);
  const data = await res.json();
  console.log(data);
  let locationName = data.location.name;
  console.log(locationName);
  let time = data.location.localtime;
  let temp = data.current.temp_c;
  let condition = data.current.condition.text;
  updateDetails(temp, locationName, time, condition);
};

function updateDetails(temp, locationName, time, condition) {

  let splitDate = time.split(" ") [0];
  let splitTime = time.split(" ") [1];
  let currentDay = getDayName(new Date(splitDate).getDay());


  temperatureField.innerText = `${temp}°C`;
  locationField.innerText = locationName;
  dataandTimeField.innerText = `${splitDate} ${currentDay} ${splitTime}`;
  conditionField.innerText = condition;
}

function searchForLoction(e) {
  e.preventDefault();
  target = searchField.value;
  fetchResults(target);
}

fetchResults(target);


function getDayName(dayIndex) {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[dayIndex];
}