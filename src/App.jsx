import "./App.css";
import Button from "./components/Buttons/Button";
import Dropdown from "./components/Dropdowns/Dropdown";

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const metricUnits = [
  { label: "Temperature", options: ["Celsius (°C)", "Fahrenheit (°F)"] },
  { label: "Wind Speed", options: ["km/h", "mph"] },
  { label: "Precipitation", options: ["Millimeters (mm)", "Inches (in)"] },
];

function App() {
  const oldText = `Units Switch to Imperial/Metric Temperature Celsius (°C) Fahrenheit (°F)
        Wind Speed km/h mph Precipitation Millimeters (mm) Inches (in) How's the
        sky looking today? Search for a city, e.g., New York Search Feels like
        {/* <!-- Insert temperature here --> */}
        Humidity
        {/* <!-- Insert humidity here --> */}
        Wind
        {/* <!-- Insert wind here --> */}
        Precipitation
        {/* <!-- Insert precipitation here --> */}
        Daily forecast
        {/* <!-- Insert daily forecast for the next 7 days here --> */}
        Hourly forecast
        {/* <!-- Insert hourly forecast for the selected day here --> */}`;
  return (
    <>
      <div>
        <Dropdown items={days} />
      </div>
    </>
  );
}

export default App;
