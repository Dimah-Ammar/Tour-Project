import React, { useState } from "react";
import styles from "../styleComponent/book.module.css";
import Perezimage from "../../assets/perez.jpg";
import hardrockImg from "../../assets/hardrock.jpg";
import mathesonImg from "../../assets/matheson.jpg";
import { useParams, useLocation, useNavigate } from "react-router-dom";

const tourImages = {
  perez: { name: "Perez Art Museum Miami", image: Perezimage },
  hardrock: { name: "Hard Rock Stadium", image: hardrockImg },
  matheson: { name: "Matheson Hammock Park", image: mathesonImg },
};

const AddTour = () => {
  const { tourId, id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Check if user is editing an existing booking
  const isUpdateMode =
    location.state && location.state.tour;                         /*location.state.tour = update mode*/
  const initial = isUpdateMode ? location.state.tour : {};    /*initial contain existing booking data*/

  // Form state (pre-fill if updating)
  const [name, setName] = useState(initial.bookedBy || "");
  const [email, setEmail] = useState(initial.email || "");
  const [phone, setPhone] = useState(initial.phone || "");
  const [adults, setAdults] = useState(initial.adults || 1);
  const [children, setChildren] = useState(initial.children || 0);
  const [payment, setPayment] = useState(initial.payment || "");
  const [tour, setTour] = useState(initial.tourId || tourId || "");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({ name: "", phone: "" });

  // Get the selected tour info
  const currentTour = tourImages[tour] || {};

  // Basic validation
  const validateForm = () => {
    let isValid = true;
    let newErrors = { name: "", phone: "" };

    if (!/^[A-Za-z\s]+$/.test(name)) {
      newErrors.name = "Name can only contain letters and spaces.";
      isValid = false;
    }
    if (!/^\d{11}$/.test(phone)) {
      newErrors.phone = "Phone number must be exactly 11 digits.";
      isValid = false;
    }
    if (adults < 1 || adults > 9) {
        setMessage("Adults must be between 1 and 9.");
        return false;
    }
  if (children < 0 || children > 9) {
        setMessage("Children must be between 0 and 9.");
        return false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Handle booking submit
  const handleOnSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!validateForm()) return;
    if (!tour) {
      setMessage("Please select a tour.");
      return;
    }

    // Prepare booking data
    const tourData = {
      name: currentTour?.name,
      image: currentTour?.image,
      alt: currentTour?.name,
      bookedBy: name,
      email,
      phone,
      adults,
      children,
      payment,
      tourId: tour,
    };

    try {
      if (isUpdateMode) {
        // 🔹 Update existing booking in backend
        const response = await fetch(
          `http://localhost:5000/api/bookings/${location.state.tour._id}`, 
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(tourData),
          }
        );
        const data = await response.json();

        if (response.ok) {
          setMessage("Booking updated successfully!");
          navigate("/mytour");
        } else {
          setMessage(data.message || "Update failed.");
        }
      } else {
        // 🔹 Create a new booking in backend
        const response = await fetch(
  `http://localhost:5000/api/bookings/`, 
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tourData),
  }
);

        const data = await response.json();

        if (response.ok) {
          setMessage("Booking successful!");
          // Reset form
          setName("");
          setEmail("");
          setPhone("");
          setAdults("");
          setChildren("");
          setPayment("");
          setTour("");
          navigate("/mytour");
        } else {
          setMessage(data.message || "Booking failed.");
        }
      }
    } catch (error) {
      console.error("Error booking tour:", error);
      setMessage("Server error. Please try again later.");
    }
  };

  return (
    <section className={styles.BookingForm} id="Booking-form">
      <div className={styles.formSection}>
        <div className={styles.formWrapper}>
          <h2>
            {isUpdateMode ? "Update Your Booking" : "Confirm Your Booking"} for{" "}
            {currentTour.name || "Tour"}
          </h2>
          <form id="bookingForm" className={styles.bookingForm} onSubmit={handleOnSubmit}>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              required
            />
            {errors.name && <p className={styles.error}>{errors.name}</p>}

            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              name="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              required
            />
            {errors.phone && <p className={styles.error}>{errors.phone}</p>}

            <input
              type="number"
              name="adults"
              value={adults}
              onChange={(e) => setAdults(e.target.value)}
              placeholder="Number of adults"
              required
            />

            <input
              type="number"
              name="children"
              value={children}
              onChange={(e) => setChildren(e.target.value)}
              placeholder="Number of children"
            />

            <select
              name="payment"
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
              required
            >
              <option value="">Select Payment Method</option>
              <option value="mastercard">Master Card</option>
              <option value="visa">Visa</option>
            </select>

            <select
              name="tour"
              value={tour}
              onChange={(e) => setTour(e.target.value)}
              required
            >
              <option value="">Select Tour</option>
              <option value="perez">Perez Art Museum</option>
              <option value="hardrock">Hard Rock Stadium</option>
              <option value="matheson">Matheson Hammock Park</option>
            </select>

            <button type="submit" className={styles.btnBook}>
              {isUpdateMode ? "UPDATE BOOKING" : "BOOK NOW"}
            </button>

            {message && (
              <p
                className={
                  message.includes("successfully")
                    ? styles.success
                    : styles.error
                }
              >
                {message}
              </p>
            )}
          </form>
        </div>

        <div className={styles.formImg}>
          <img src={currentTour.image} alt={currentTour.name} />
        </div>
      </div>
    </section>
  );
};

export default AddTour;
