import React, { useEffect, useState } from "react";
import TourCard from "../components/landingPage3/tourCard";
import styles from "./stylePage/landing6.module.css";
import img1 from "../assets/undraw_no_data_re_kwbl 1.svg";
import { useNavigate } from "react-router-dom";

const MyTour = () => {
  const [bookedTours, setBookedTours] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
  const fetchBookings = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/bookings"); 
      const data = await response.json();
      setBookedTours(data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  fetchBookings();
}, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;

  try {
    const response = await fetch(`http://localhost:5000/api/bookings/${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      setBookedTours(bookedTours.filter(tour => tour._id !== id));   /*setBookedTours is used to update the state after deleting without reload*/
    } else {
      console.error("Failed to delete booking");
    }
  } catch (error) {
    console.error("Error deleting booking:", error);
  }
};


  const handleUpdate = (tour) => {
  navigate("/addTour/update", { state: { tour } });
};

 useEffect(() => {
    document.title = "My Tours"; // Tab name
  }, []);
  return (
    <section className={styles.toursSection}>
      <h2>My Booked Tours</h2>
      <div className={styles.tourCards}>
        {bookedTours.length > 0 ? (
          bookedTours.map((tour) => (
            <TourCard
              key={tour._id}
              link="#"
              image={tour.image}
              alt={tour.alt}
              title={tour.name}
              description={`Booked by: ${tour.bookedBy}`}
              price={`Payment: ${tour.payment}`}
              duration={`Adults: ${tour.adults}, Children: ${tour.children}`}
              onUpdate={() => handleUpdate(tour)}
              onDelete={() => handleDelete(tour._id)}
            />
          ))
        ) : (
          <div className={styles.notFound}>
            <img src={img1} alt="No booked tours found" />
            <p>Sorry! No Booked tours Found</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyTour;