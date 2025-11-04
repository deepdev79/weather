import "./style.css";

const baseUrl: string =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

async function checkWeather(location: string): Promise<string> {
  try {
    const response = await fetch(`${baseUrl}${location}`);
    const data = await response.json();
    console.log(data);
  } catch (error) {
    throw new Error(`Failed to fetch data: ${error}`);
  }
}

// checkWeather("tokyo");
