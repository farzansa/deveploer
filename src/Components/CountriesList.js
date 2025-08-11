import { useCities } from "../contexts/CItiesContext";
import styles from "./CountriesList.module.css";
import CountryItem from "./CountryItem";

function CountriesList() {

  const{cities}= useCities();
  
  const countries = cities.reduce(
    (arr, city) => {
      if (!arr.map((el) => el.country).includes(city.country))
        return [...arr, { country: city.country, emoji: city.emoji }];
      else return arr;
    },

    []
  );

  return (
    <ul className={styles.countriesList}>
      {countries.map((country) => (
        <CountryItem country={country} key={country.id} />
      ))}
    </ul>
  );
}

export default CountriesList;
