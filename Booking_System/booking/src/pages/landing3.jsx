
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import TourCard from "../components/landingPage3/tourCard";
import styles from "./stylePage/landing3.module.css";
import img1 from "../assets/undraw_no_data_re_kwbl 1.svg";

const Tourss = () => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  const city = searchParams.get("city") || "";
  const date = searchParams.get("date") || "";
  const priceRange = searchParams.get("priceRange") || "";

  useEffect(() => {
    const fetchTours = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `http://localhost:5000/api/tours?city=${city}&date=${date}&priceRange=${priceRange}`
        );
        const data = await res.json();
        console.log("Fetched tours:", data);
        setTours(data);
      } catch (err) {
        console.error("Error fetching tours:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, [city, date, priceRange]);
 useEffect(() => {
    document.title = "Tours"; // Tab name
  }, []);
  return (
    <section className={styles.toursSection}>
      <h2>
        {city ? `Top Destinations At "${city}"` : "All Top Destinations"}
      </h2>

      {loading ? (
        <p>Loading tours...</p>
      ) : tours.length > 0 ? (
        <div className={styles.tourCards}>
          {tours.map((tour) => (
            <TourCard
              key={tour._id}
              link={`/tour/${tour._id}`}
              city={tour.city}
              image={tour.image}
              alt={tour.name}
              title={tour.name}
              description={tour.description}
              price={`$${tour.price}`}
              duration={tour.duration}
            />
          ))}
        </div>
      ) : (
        <div className={styles.notFound}>
          <img src={img1} alt="No data" />
          <p>Sorry! No tours found for "{city}"</p>
        </div>
      )}
    </section>
  );
};

export default Tourss;
