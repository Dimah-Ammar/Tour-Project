import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/landingPage2/inputField";
import SelectField from "../components/landingPage2/selectField";
import CityChips from "../components/landingPage2/cityChips";
import styles from "./stylePage/landing2.module.css";
import img from '../assets/Rectangle 7 (1).svg';

const cityList = [
  "Istanbul", "Miami", "Ankara", "London", "Islamabad", "Oslo",
  "Delhi", "Seoul", "Tokyo", "Lahore", "NYC", "Switzerland"
];

const priceOptions = [
  { value: "$0-$100", label: "Low $0 - $100" },
  { value: "$100-$500", label: "Medium $100 - $500" },
  { value: "$500+", label: "High $500+" }
];

const Landing2 = () => {
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [priceRange, setPrice] = useState("");
  const navigate = useNavigate();

  const handleChipClick = (city) => setLocation(city);   /* updates the location field while clicking on city*/

  const handleOnSubmit = (e) => {
    e.preventDefault();
    if (!location) return;
    // Pass city, date, and priceRange if want to filter in Tourss page!
    navigate(`/tourss?city=${encodeURIComponent(location)}&date=${encodeURIComponent(date)}&priceRange=${encodeURIComponent(priceRange)}`);
  };
 useEffect(() => {
    document.title = "Explore"; // Tab name
  }, []);
  return (
   
    <section className={styles.exploreSection}>
      <img src={img} className={styles.topImage} alt="Explore" />
      <div className={styles.exploreForm}>
        <form className={styles.searchContainer} onSubmit={handleOnSubmit}>
          <InputField
            label="Location"
            icon="📍"
            id="location"
            name="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <InputField
            label="Date"
            icon="📅"
            type="date"
            id="date"
            name="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <SelectField
            label="Price Range"
            icon="💲"
            id="price-range"
            name="priceRange"
            value={priceRange}
            onChange={(e) => setPrice(e.target.value)}
            options={priceOptions}
          />
          <button type="submit" className={styles.searchBtn}>
            <i className="icon">🔍</i>
          </button>
        </form>
        <CityChips cities={cityList} onClick={handleChipClick} />
      </div>
    </section>
  );
};

export default Landing2;