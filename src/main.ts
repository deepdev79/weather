import "./style.css";

const todayDiv = document.querySelector(".box1") as HTMLDivElement;
const tomDiv = document.querySelector(".box2") as HTMLDivElement;
const form = document.getElementById("form1") as HTMLFormElement;

const apiKey: string = "VCVV2EHBLNKSTUEF3284DZH3X";
const baseUrl: string =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

function renderWeather(today: Todaychecks, tom: TomChecks): void {
  todayDiv.classList.add("box");
  tomDiv.classList.add("box");
  let h3 = document.createElement("h3") as HTMLHeadElement;
  h3.textContent = `Current Weather`;
  todayDiv.appendChild(h3);
  let p = document.createElement("p") as HTMLParagraphElement;
  p.textContent = `Weather: ${today.conditions}`;
  todayDiv.insertAdjacentElement("beforeend", p);
  p = document.createElement("p") as HTMLParagraphElement;
  p.textContent = `Temp: ${today.temp} F`;
  todayDiv.insertAdjacentElement("beforeend", p);
  p = document.createElement("p") as HTMLParagraphElement;
  p.textContent = `Feels like: ${today.feelslike} F`;
  todayDiv.insertAdjacentElement("beforeend", p);
  p = document.createElement("p") as HTMLParagraphElement;
  p.textContent = `Humidity: ${today.humidity}`;
  todayDiv.insertAdjacentElement("beforeend", p);

  // Next day weather
  h3 = document.createElement("h3") as HTMLHeadElement;
  h3.textContent = `Tomorrow Forecast`;
  tomDiv.appendChild(h3);
  p = document.createElement("p") as HTMLParagraphElement;
  p.textContent = `Weather:${tom.conditions}`;
  tomDiv.insertAdjacentElement("beforeend", p);
  p = document.createElement("p") as HTMLParagraphElement;
  p.textContent = `Min Temp:${tom.tempmin} F`;
  tomDiv.insertAdjacentElement("beforeend", p);
  p = document.createElement("p") as HTMLParagraphElement;
  p.textContent = `Max Temp:${tom.tempmax} F`;
  tomDiv.insertAdjacentElement("beforeend", p);
}

interface Todaychecks {
  conditions: string;
  temp: number;
  feelslike: number;
  humidity: number;
}
interface TomChecks {
  conditions: string;
  tempmin: number;
  tempmax: number;
}
async function checkWeather(location: string): Promise<void> {
  try {
    const response = await fetch(`${baseUrl}${location}?key=${apiKey}`);
    const data = await response.json();
    let {
      currentConditions,
      days: [, forecast],
    }: { currentConditions: Todaychecks; days: TomChecks[] } = data;
    renderWeather(currentConditions, forecast);
  } catch (error) {
    todayDiv.classList.remove("box");
    tomDiv.classList.remove("box");
    let p = document.createElement("p") as HTMLParagraphElement;
    p.textContent =
      "Check spelling of city or unfortunately it doesn't exsist in our database";
    todayDiv.appendChild(p);
    throw new Error(`Failed to fetch data: ${error}`);
  }
}

function popOldData() {
  while (todayDiv?.firstChild) {
    todayDiv.removeChild(todayDiv.firstChild);
  }
  while (tomDiv?.firstChild) {
    tomDiv.removeChild(tomDiv.firstChild);
  }
}

form.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();
  popOldData();
  const city = document.getElementById("city") as HTMLInputElement;
  if (!city.value) city.setCustomValidity("Not valid entry");
  checkWeather(city.value);
});
