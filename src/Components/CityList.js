import { useCities } from "../contexts/CItiesContext";

import styles from "./CityList.module.css";
import CityItem from "./CityItem";


function CityList() {
  const { cities } = useCities();

  return (
    <ul className={styles.CityList}>
      {cities.map((city) => (
        <CityItem city={city} key={city.id} />
      ))}
    </ul>
  );
}

export default CityList;
