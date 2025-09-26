import React from 'react'
import { Link } from 'react-router-dom'
import styles from "../styleComponent/itinerary.module.css"
import image from "../../assets/perez.jpg"
const PerezItinerary = () => {
  return (
    <section className={styles.itinerarySection}>
        <h2>Itinerary Schedule</h2>
        <div className={styles.cards}>
          <div className={styles.card}>
            <h3>Day 1 🌤️ 18°C</h3>
            <ul>
              <li>Tours with American Sign Language</li>
              <li>Audio description group tours</li>
              <li>Large-print gallery notes</li>
              <li>Lunch Included.</li>
            </ul>
          </div>
          <div className={styles.card}>
            <h3>Day 2 ☁️ 14°C</h3>
            <ul>
              <li>Tours with American Sign Language</li>
              <li>Audio description group tours</li>
              <li>Large-print gallery notes</li>
              <li>Lunch Included.</li>
            </ul>
          </div>
          <div className={styles.card}>
            <h3>Day 3 🌞 17°C</h3>
            <ul>
              <li>Tours with American Sign Language</li>
              <li>Audio description group tours</li>
              <li>Large-print gallery notes</li>
              <li>Lunch Included.</li>
            </ul>
          </div>
        </div>
        <button className={styles.btnBook}><Link to="/addTour/perez" state={{image: {image}}}style={{ textDecoration: 'none', fontSize: '1rem', position: 'relative', color: 'whitesmoke' }}>BOOK NOW</Link></button>
        </section>
  )
}

export default PerezItinerary
