import styles from "./CityItem.module.css";
import { Link } from "react-router-dom";
import { useCities } from "../contexts/CItiesContext";

function CityItem({ city }) {
  console.log(city);
  const {currentCity}= useCities();
  const { cityName, emoji, date, id, position } = city;

  return (
    <li>
      <Link className={`${styles.cityItem} ${id===currentCity.id?styles['cityItem--active']:''}`} to={`${id}?lat=${position.lat}&lng=${position.lng} `}>
        <span className={styles.emoji}>{emoji}</span>
        <h3 className={styles.name}>{cityName}</h3>
        <time className={styles.date}>{date}</time>
        <button className={styles.deleteBtn}>&times;</button>
      </Link>
    </li>
  );
}

export default CityItem;
