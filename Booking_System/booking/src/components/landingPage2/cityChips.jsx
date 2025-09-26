import styles from "../styleComponent/Field.module.css"
const CityChips = ({ cities, onClick }) => (
  <div className={styles.cityChips}>
    {cities.map((city) => (
      <span key={city} className={styles.chip} onClick={() => onClick(city)}>
        {city}
      </span>
    ))}
  </div>
);

export default CityChips;
