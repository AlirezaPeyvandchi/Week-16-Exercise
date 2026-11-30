/* eslint-disable react/prop-types */
function SuggestionsList({ cities, selectHandler }) {
  return (
    <ul className="suggestions">
      {cities.map(function (city) {
        return (
          <li key={city} onClick={() => selectHandler(city)}>
            {city}
          </li>
        );
      })}
    </ul>
  );
}

export default SuggestionsList;
