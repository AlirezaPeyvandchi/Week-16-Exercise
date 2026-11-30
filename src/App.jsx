import { useState } from "react";
import Input from "./main";
import SuggestionsList from "./SuggestionsList";
import cities from "./cities.json";

function App() {
  const [value, setValue] = useState("");

  function changeHandler(event) {
    setValue(event.target.value);
  }

  function selectHandler(city) {
    setValue(city);
  }

  const filteredCities = cities.filter(function (city) {
    return city.startsWith(value);
  });

  const matchedCity = cities.find(function (city) {
    return city.startsWith(value);
  });

  const hint = value && matchedCity ? matchedCity : "";

  return (
    <div>
      <Input value={value} handleChange={changeHandler} hint={hint} />

      <SuggestionsList cities={filteredCities} selectHandler={selectHandler} />
    </div>
  );
}

export default App;
